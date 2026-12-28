'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const { user, html, scoped, groupLabel, category, byId, store, event } = TKBI;
  const data = readState();
  const latestBatchByCif = new Map();
  for (const row of data.records) {
    if (!row.assessmentBatch || latestBatchByCif.has(row.customerCif)) continue;
    latestBatchByCif.set(row.customerCif, row);
  }
  const currentSubmission = row => {
    const latest = latestBatchByCif.get(row.customerCif ?? row.debtorId);
    return !latest || row.assessmentBatch === latest.assessmentBatch || row.createdAt > latest.createdAt;
  };
  const status = yes => yes ? 'MEMENUHI' : 'TIDAK MEMENUHI';
  const socialKeys = ['socialGreen', 'socialTransition'];
  const isSocial = key => socialKeys.includes(key);
  const savedSocialKey = answers => socialKeys.find(key => typeof answers[key]?.yes === 'boolean');
  function sections(row, includeSavedSocial = false) {
    const result = { TSC: [], DNSH: [], RMT: [], SOCIAL: [] };
    const path = [...row.path];
    if (includeSavedSocial && !path.some(step => isSocial(step.key))) {
      const key = savedSocialKey(row.answers || {});
      if (key) path.push({ key, question: stepDefinitions(row)[key].question, ...row.answers[key] });
    }
    path.forEach(step => {
      const section = step.key.startsWith('dnsh') ? 'DNSH' : step.key.startsWith('rmt') ? 'RMT' :
        step.key.startsWith('social') ? 'SOCIAL' : 'TSC';
      result[section].push({ id: step.key, num: result[section].length + 1, text: html(step.question + (step.documentNote ? ' · Keterangan dokumen: ' + step.documentNote : '') + (step.plan ? ' Rencana: ' + step.plan + ' (' + step.duration + ' tahun).' : '')),
        status: status(step.yes), stepKey: step.key });
      (step.items || []).forEach((item, index) => result[section].push({
        id: step.key + '-' + index, parentStep: step.key, itemIndex: index, num: result[section].length + 1, text: html((item.anyGroup?'Salah satu dari kelompok '+item.anyGroup+' — ':'')+item.text + (item.documentReference?.name?' · '+[item.documentReference.name,item.documentReference.terms].filter(Boolean).join(' — '):'')+(item.documentNote ? ' · Keterangan dokumen: ' + item.documentNote : '')), status: status(item.yes) }));
    });
    return result;
  }
  function emission(row) {
    const e = row.emission;
    return { ...e, totalDebtor: e.total, financedEmission: e.financed, verifier: e.verified.toUpperCase(),
      hasDebtorData: e.mode === 'Estimasi demo' ? 'TIDAK' : 'YA', sourceLabel: e.mode, reviewStatus: 'SESUAI',
      crrStatus: 'TERVALIDASI ' + riskFor(row.group), note: html(row.riskNote) };
  }
  function queueSubsectors(row) {
    return batchRows(readState().records, { batchKey: assessmentBatchKey(row) }).map(entry => {
      const result = consistentEvaluation(entry).result;
      return { kbli: html(entry.kbli), loans: html(assessmentLoans(entry).map(ld => ld.loan).join(', ')),
        result: result ? category(result) : 'Menunggu jawaban lanjutan', previous: category(entry.previous) };
    });
  }
  function riskModel(row) {
    return { recordId: row.id, batchKey: assessmentBatchKey(row), subsectors: () => queueSubsectors(row), cif: row.customerCif ?? row.debtorId, namaDebitur: html(row.name), noRekening: html(assessmentLoans(row).map(ld => ld.loan).join(", ")),
      group: groupLabel(row.group), sektor: html(row.sector), kbli: html(row.kbli), eoUtama: html([row.eo,row.variant].filter(Boolean).join(' · ')), metode: row.method,
      region: row.region, area: row.area, branch: row.branch,
      pic: html(row.assessor), tanggalPenilaian: row.assessmentDate, initialCategory: row.tkbiApplicable === false ? outsideTkbi : category(row.previous), currentCategory: row.result ? category(row.result) : 'Menunggu jawaban lanjutan',
      reviewedStatus: row.riskReady ? 'DONE' : 'PENDING', selected: false, criteria: sections(row, true), emission: emission(row),
      auditTrail: row.events.slice().reverse().map(item => ({ timestamp: item.at, actor: html(item.actor),
        criterionLabel: html(item.title), changeText: html(item.title), note: html(item.note) })) };
  }
  function esgModel(row) {
    const groups = sections(row);
    return { recordId: row.id, batchKey: assessmentBatchKey(row), subsectors: () => queueSubsectors(row), noCif: row.customerCif ?? row.debtorId, namaDebitur: html(row.name), grup: groupLabel(row.group),
      lbut: html(row.lbut), kbli: html(row.kbli), sektorTkbi: html(row.sector), sektorLbut: html(row.sectorLbut),
      sektorFull: html(row.sector), noLoan: html(assessmentLoans(row).map(ld => ld.loan).join(", ")), eoUtama: html([row.eo,row.variant].filter(Boolean).join(' · ')), metode: row.method,
      emisiTier: row.emission.tier, picName: html(row.assessor), crrReviewer: html(row.verifier), tanggalPenilaian: row.assessmentDate,
      kategoriTkbi: row.result ? category(row.result) : 'Menunggu jawaban lanjutan', kategoriTerakhir: row.tkbiApplicable === false ? outsideTkbi : category(row.previous), osPembiayaan: row.outstanding,
      checked: false, approved: false, returnedToRisk: row.status === 'returned', emission: emission(row),
      criteriaSections: Object.entries(groups).filter(([, items]) => items.length).map(([key, items]) => ({
        key, title: key, name: key, bannerTitle: key, groups: [{ title: key, header: key, items }] })),
      historyLogs: row.events.slice().reverse().map(item => ({ pic: html(item.actor), aktivitas: html(item.title),
        keterangan: html(item.note), waktu: item.at })) };
  }
  function consistentEvaluation(row) {
    const answers = Object.fromEntries(Object.entries(row.answers || {}).map(([key, answer]) =>
      [key, { ...answer, yes: answer.yes && criteriaSatisfied(answer.items || []) }]));
    const socialKey = savedSocialKey(answers);
    if (socialKey) {
      for (const key of socialKeys) {
        if (typeof answers[key]?.yes !== 'boolean') answers[key] = structuredClone(answers[socialKey]);
      }
    }
    return { answers, ...walk(row, answers) };
  }
  function syncDecision(row) {
    const { answers, path, result } = consistentEvaluation(row);
    row.answers = answers;
    row.path = path;
    row.result = result || '';
  }
  const queueRows = rows => [...new Map(rows.slice().reverse().map(row =>
    [row.assessmentBatch ? row.id : row.debtorId, row])).values()].reverse();
  const uniqueBatches = rows => [...new Map(rows.map(row => [row.batchKey, row])).values()];
  const batchRows = (records, item) => records.filter(row => assessmentBatchKey(row) === item.batchKey);
  function showSubsectors(anchor, item, rows, open) {
    const identity = anchor?.querySelector('[data-review-identity]');
    if (!identity) return;
    anchor.querySelector('[data-review-subsectors]')?.remove();
    if (!rows.some(row => row.assessmentBatch && row.tkbiApplicable !== false)) return;
    const panel = document.createElement('section');
    panel.dataset.reviewSubsectors = '';
    panel.className = 'bg-white border border-teal-200 rounded-xl p-4 mb-4 space-y-2';
    const title = document.createElement('h3');
    title.className = 'font-bold';
    title.textContent = 'Penilaian per subsektor';
    panel.append(title);
    for (const row of rows) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'block text-left w-full rounded-lg border border-slate-200 px-3 py-2';
      button.setAttribute('aria-pressed', String(row.id === item.recordId));
      if (row.id === item.recordId) button.classList.add('bg-teal-50', 'font-bold');
      button.textContent = row.kbli + ' — ' + (consistentEvaluation(row).result || 'Menunggu jawaban lanjutan') +
        ' · LD ' + assessmentLoans(row).map(ld => ld.loan).join(', ');
      button.addEventListener('click', () => open(row.id));
      panel.append(button);
    }
    identity.after(panel);
  }
  const wasReturnedByEsg = row => row.status === 'returned' || Boolean(row.esgReturnedAt) ||
    (row.events || []).some(entry => entry.title === 'Dikembalikan ke ' + riskFor(row.group));
  function approveFinal(row, route, note) {
    syncDecision(row);
    row.status = 'approved';
    row.approvedAt = timestamp();
    row.approver = user.name;
    row.approvalRoute = route;
    delete row.publishedBeforeRevision;
    const title = route === 'RISK_SETELAH_REVISI' ? 'Tinjauan revisi Financing Risk selesai' : 'Tinjauan Financing Risk selesai';
    event(row, title + ' dan masuk Rekapitulasi', note);
  }
  function revisionOptions(path) {
    const keys = path.map(step => step.key);
    const options = ['Perhitungan Emisi GRK'];
    if (keys.includes('green') || keys.some(key => key.startsWith('product'))) options.push('Penilaian EO Utama');
    if (keys.includes('transition') || keys.includes('productTransition')) options.push('Penilaian EO Transisi');
    if (keys.includes('dnshTransition')) options.push('Penilaian DNSH Transisi (Do No Significant Harm)');
    else if (keys.includes('dnshGreen')) options.push('Penilaian DNSH (Do No Significant Harm)');
    if (keys.some(key => key.startsWith('rmt'))) options.push('Penilaian RMT (Remedial Measures to Transition)');
    if (keys.some(isSocial)) options.push('Penilaian Aspek Sosial');
    return options;
  }
  if (user.role === 'risk') {
    const queue = scoped(data.records).filter(row => currentSubmission(row) && ['risk','returned'].includes(row.status));
    queue.forEach(syncDecision);
    const pendingLabel = 'Menunggu jawaban lanjutan';
    reviewQueueList = queueRows(queue).map(riskModel);
    const renderKpis = updateQueueKpis;
    updateQueueKpis = function () {
      renderKpis();
      const published = scoped(readState().records).filter(row =>
        row.status === 'approved' || (row.status === 'returned' && row.publishedBeforeRevision));
      byId('kpiQueueReviewed').textContent = new Set(published.map(row => row.customerCif ?? row.debtorId).filter(Boolean))
        .size.toLocaleString('id-ID');
    };
    const groupFilter = byId('queueGroupFilter');
    if (groupFilter) {
      groupFilter.replaceChildren(new Option('Semua Grup', 'ALL'),
        ...scopeFor(user).map(code => new Option(groupLabel(code), groupLabel(code))));
    }
    const territoryKeys = territory.slice(0, segments[user.code]?.depth || 0);
    const territoryControls = territoryKeys.map(key => {
      const select = document.createElement('select');
      select.className = 'px-3.5 py-2 rounded-full bg-[#0D9488] text-white font-bold text-xs sm:text-sm';
      select.setAttribute('aria-label', territoryLabels[key]);
      byId('riskTerritoryFilters').append(select);
      return select;
    });
    const matchesTerritory = (row, depth = territoryKeys.length) => territoryKeys.slice(0, depth)
      .every((key, index) => !territoryControls[index].value || row[key] === territoryControls[index].value);
    function refreshTerritory() {
      const source = reviewQueueList.filter(row => groupFilter.value === 'ALL' || row.group === groupFilter.value);
      territoryControls.forEach((select, index) => {
        const key = territoryKeys[index];
        const previous = select.value;
        const values = [...new Set(source.filter(row => matchesTerritory(row, index)).map(row => row[key]).filter(Boolean))].sort();
        select.replaceChildren(new Option('Semua ' + territoryLabels[key], ''), ...values.map(value => new Option(value, value)));
        select.value = values.includes(previous) ? previous : '';
      });
    }
    territoryControls.forEach(select => select.addEventListener('change', () => {
      refreshTerritory();
      handleQueueFilterChange();
    }));
    if (territoryControls.length) {
      const originalFilterQueue = getFilteredQueue;
      getFilteredQueue = () => {
        refreshTerritory();
        return originalFilterQueue().filter(row => matchesTerritory(row));
      };
      const originalResetQueue = resetQueueFilters;
      resetQueueFilters = () => {
        territoryControls.forEach(select => { select.value = ''; });
        originalResetQueue();
      };
      refreshTerritory();
    }
    document.querySelectorAll('button[onclick*="RETURN_UB"],button[onclick*="RETURN_TO_BUSINESS"]').forEach(button => button.remove());
    recalculateDebtorClassification = function (item) {
      if (!item) return;
      const saved = readState().records.find(row => row.id === item.recordId);
      if (!saved) return;
      const result = consistentEvaluation(saved).result;
      item.currentCategory = result ? category(result) : pendingLabel;
    };
    getReadyToSendEsgDebtors = () => [];
    function refreshRiskBatch(item, state = readState()) {
      const rows = batchRows(state.records, item);
      for (const entry of reviewQueueList) {
        const row = rows.find(candidate => candidate.id === entry.recordId);
        if (row) Object.assign(entry, riskModel(row), { selected: entry.selected });
      }
    }
    const openDecision = openWorkflowDecisionModal;
    openWorkflowDecisionModal = function (type) {
      const item = getActiveDebtor();
      if (type !== 'MARK_REVIEW_DONE' || !item) return openDecision(type);
      const rows = batchRows(readState().records, item);
      if (!rows.length) return;
      const returned = rows.every(row => row.status === 'returned');
      pendingDecisionType = returned ? 'APPROVE_RISK_REVISION' : 'FINALIZE_RISK';
      byId('decisionTargetListBox').classList.add('is-hidden');
      byId('decisionModalHeader').className = 'px-6 py-4 bg-emerald-600 text-white flex items-center justify-between';
      byId('decisionModalTitle').textContent = returned ? 'Setujui Penilaian Setelah Revisi' : 'Selesaikan Verifikasi Penilaian';
      byId('decisionModalDesc').textContent = rows[0].tkbiApplicable === false ?
        'Selesaikan verifikasi emisi GRK untuk ' + rows[0].name + '. Hasil akan langsung masuk ke Rekapitulasi.' : 'Selesaikan tinjauan ' + rows[0].name + ' untuk ' + rows.length +
        ' subsektor. Hasil akan langsung masuk ke Rekapitulasi per LD.';
      openModal('decisionModal');
    };
    const originalRenderDetail = renderDebtorDetail;
    renderDebtorDetail = function () {
      originalRenderDetail();
      const item = getActiveDebtor();
      if (!item) return;
      const row = readState().records.find(entry => entry.id === item.recordId);
      if (!row) return;
      const evaluation = consistentEvaluation(row);
      const detail = byId('debtorDetailView');
      showSubsectors(detail, item, batchRows(readState().records, item), openDebtorDetail);
      const returned = row.status === 'returned';
      byId('riskFinishLabel').textContent = returned ? 'Setujui Setelah Revisi' : 'Selesai';
      const revision = byId('riskRevisionNotice');
      revision.hidden = !returned;
      const request = row.esgRevisionNote ||
        [...row.events].reverse().find(entry => entry.title === 'Dikembalikan ke ' + riskFor(row.group))?.note;
      const [legacyScope, ...legacyBody] = (request || '').split('. ');
      const scope = row.esgRevisionScope || (legacyBody.length ? legacyScope : '');
      byId('riskRevisionHeading').textContent = 'Revisi ESG' + (scope ? ' — ' + scope : '');
      byId('riskRevisionBody').textContent = row.esgRevisionBody || (legacyBody.length ? legacyBody.join('. ') : request || '');
      const badge = byId('hasilKlasifikasiBadge');
      detail.querySelectorAll('[data-risk-followup]').forEach(form => form.remove());
      if (row.tkbiApplicable === false && badge) {
        badge.textContent = outsideTkbi;
        badge.className = 'text-sm font-bold text-slate-700';
      }
      if (!evaluation.step) return;
      if (badge) {
        badge.textContent = pendingLabel;
        badge.className = 'text-sm font-bold text-amber-800';
      }
      const key = evaluation.next;
      const section = key.startsWith('rmt') ? 'RMT' : isSocial(key) ? 'SOCIAL' : key.startsWith('dnsh') ? 'DNSH' : 'TSC';
      const parent = byId('criteriaList_' + section);
      if (!parent) return;
      const form = document.createElement('form');
      form.dataset.riskFollowup = '';
      form.className = 'mt-4 p-4 rounded-xl border border-teal-200 bg-white space-y-3';
      const socialItems = evaluation.step.technical?.length ? stepCriterionItems(evaluation.step) : evaluation.next.startsWith('social') ?
        criterionItems(evaluation.step.help || originalDemo.criteria.SOCIAL.groups.flatMap(group => group.items).join('\n')) : [];
      form.innerHTML = '<h3 class="font-bold text-[#006072]">' + html(evaluation.step.title) + '</h3>' +
        '<p class="text-sm">' + html(evaluation.step.question) + '</p>' +
        (socialItems.length ? socialItems.map((text,index) => '<fieldset class="flex flex-wrap gap-4 border-b border-slate-200 py-2">' +
          '<legend class="text-sm font-semibold">' + html(text) + (evaluation.step.technical?.[index]?.documentReference?.name?'<br><small>'+html([evaluation.step.technical[index].documentReference.name,evaluation.step.technical[index].documentReference.terms].filter(Boolean).join(' — '))+'</small>':'') + '</legend>' +
          '<label><input type="radio" name="social-' + index + '" value="yes" required> Ya</label>' +
          '<label><input type="radio" name="social-' + index + '" value="no" required> Tidak</label></fieldset>').join('') :
        '<fieldset class="flex gap-4"><legend class="sr-only">Jawaban kriteria</legend>' +
        '<label><input type="radio" name="answer" value="yes" required> Ya</label>' +
        '<label><input type="radio" name="answer" value="no" required> Tidak</label></fieldset>') +
        '<button class="btn-teal-primary px-3 py-2" type="submit">Simpan jawaban</button>';
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const values = new FormData(form);
        const items = socialItems.map((text,index) => ({ ...evaluation.step.technical?.[index],text, yes: values.get('social-' + index) === 'yes' }));
        const yes = items.length ? criteriaSatisfied(items) : values.get('answer') === 'yes';
        const answer = { yes, items };
        const db = store(state => {
          const current = state.records.find(entry => entry.id === item.recordId);
          if (!current || !['risk','returned'].includes(current.status)) return;
          const latest = consistentEvaluation(current);
          if (latest.next !== evaluation.next) return;
          current.answers[latest.next] = answer;
          syncDecision(current);
          batchRows(state.records, item).forEach(row => { row.riskReady = false; });
          event(current, 'Jawaban lanjutan Financing Risk', evaluation.step.title + ': ' + (yes ? 'Ya' : 'Tidak'));
        });
        refreshRiskBatch(item, db);
        renderDebtorDetail();
        renderQueueTable();
      });
      parent.append(form);
    };
    function persistItems(items, operation, note = '') {
      return store(db => items.forEach(item => {
        const rows = batchRows(db.records, item);
        const allowed = rows.length && rows.every(row => scopeFor(user).includes(row.group) && ['risk','returned'].includes(row.status));
        if (!allowed) throw Error('Status pengajuan sudah berubah. Muat ulang daftar tinjauan.');
        if (operation === 'approveRevision' && !rows.every(row => row.status === 'returned' && wasReturnedByEsg(row))) {
          throw Error('Persetujuan ini hanya berlaku untuk pengajuan yang dikembalikan ESG.');
        }
        if (operation === 'finalize' && !rows.every(row => row.status === 'risk' && !wasReturnedByEsg(row))) {
          throw Error('Pengajuan revisi perlu disetujui langsung di Financing Risk.');
        }
        const active = rows.find(row => row.id === item.recordId);
        if (operation === 'edit') {
          const e = item.emission;
          const updatedEmission = calculateEmission({ ...active.emission, mode: e.hasDebtorData === 'TIDAK' ? 'Estimasi demo' : 'Data debitur',
            scope1: e.scope1, scope2: e.scope2, scope3: e.scope3, reduction: e.reduction,
            tier: e.tier, verified: e.verifier === 'YA' ? 'Ya' : 'Tidak' });
          if (active.sharedDebtorEmission) {
            const allocations = allocateAssessmentEmission(updatedEmission, rows);
            rows.forEach((row, index) => { row.emission = allocations[index]; });
          } else active.emission = updatedEmission;
          item.emission = emission(active);
          for (const row of rows) row.riskReady = false;
          item.reviewedStatus = 'PENDING';
          event(active, 'Perubahan emisi verifikasi disimpan', note);
          return;
        }
        if (rows.some(row => !consistentEvaluation(row).result)) {
          throw Error('Lengkapi semua subsektor sebelum menyelesaikan verifikasi.');
        }
        const route = operation === 'approveRevision' ? 'RISK_SETELAH_REVISI' : 'RISK';
        for (const row of rows) {
          row.riskReady = true;
          row.verifiedAt = timestamp();
          row.verifier = user.name + ' · ' + user.code;
          row.riskNote = note;
          approveFinal(row, route, note);
        }
        notify(db, rows[0].group, 'Financing Risk', 'Verifikasi Penilaian selesai',
          rows[0].name + ' sudah masuk ke Rekapitulasi.', undefined, rows[0]);
      }));
    }
    const persist = (item, operation, note) => persistItems([item], operation, note);
    executeWorkflowDecision = function () {
      const item = getActiveDebtor();
      if (!item || !['FINALIZE_RISK', 'APPROVE_RISK_REVISION'].includes(pendingDecisionType)) return;
      const note = '';
      try {
        persist(item, pendingDecisionType === 'APPROVE_RISK_REVISION' ? 'approveRevision' : 'finalize', note);
        reviewQueueList = reviewQueueList.filter(entry => entry.batchKey !== item.batchKey);
        closeModal('decisionModal');
        showQueueView();
        showToast('Tinjauan selesai. Hasil sudah masuk ke Rekapitulasi.', 'success');
      } catch (error) { showToast(error.message, 'info'); }
    };
    const oldEmission = saveEmissionEdit;
    saveEmissionEdit = function () { oldEmission(); const item = getActiveDebtor(); if (item && !isEditingEmission) { persist(item, 'edit'); refreshRiskBatch(item); renderDebtorDetail(); } };
    saveFocusedEdit = function () {
      const item = getActiveDebtor();
      if (!item || !focusedEditState) return;
      const { section, itemId, selectedChoice, note } = focusedEditState;
      const selected = item.criteria[section].find(part => part.id === itemId);
      if (!selected) return;
      const yes = selectedChoice === 'YA';
      const db = store(state => {
        const row = state.records.find(entry => entry.id === item.recordId);
        if (!row || !['risk','returned'].includes(row.status)) return;
        const key = selected.stepKey || selected.parentStep;
        const answer = row.answers[key];
        if (!answer) return;
        const previous = consistentEvaluation(row);
        const originalYes = previous.answers[key]?.yes;
        if (selected.stepKey) {
          answer.yes = yes;
          if (yes) for (const part of answer.items || []) part.yes = true;
        } else if (answer.items?.[selected.itemIndex]) {
          answer.items[selected.itemIndex].yes = yes;
          answer.yes = criteriaSatisfied(answer.items);
        }
        if (isSocial(key)) {
          socialKeys.forEach(branch => { row.answers[branch] = structuredClone(answer); });
        } else if (originalYes !== answer.yes) {
          const rules = stepDefinitions(row);
          const earlier = new Set(previous.path.slice(0, previous.path.findIndex(step => step.key === key) + 1).map(step => step.key));
          for (const branch of Object.keys(rules)) if (!earlier.has(branch) && branch !== key && !isSocial(branch)) delete row.answers[branch];
        }
        syncDecision(row);
        batchRows(state.records, item).forEach(member => { member.riskReady = false; });
        event(row, 'Koreksi kriteria Financing Risk', note || selected.text);
      });
      refreshRiskBatch(item, db);
      focusedEditState = null;
      renderDebtorDetail();
      renderQueueTable();
      showToast(item.currentCategory === pendingLabel ? 'Lengkapi pertanyaan lanjutan di panel kriteria terkait.' :
        'Jawaban disimpan. Klasifikasi: ' + item.currentCategory, 'success');
    };
  } else {
    const queue = data.records.filter(row => currentSubmission(row) && ['approved','returned'].includes(row.status));
    queue.forEach(syncDecision);
    reviewDebtors = queueRows(queue).map(esgModel);
    rekapApprovedTotalCount = data.records.filter(row => row.status === 'approved').flatMap(expandAssessmentFacilities).length;
    const originalEsgDetail = renderDebtorDetail;
    renderDebtorDetail = function () {
      originalEsgDetail();
      const item = reviewDebtors[selectedDebtorIndex];
      if (item) showSubsectors(byId('reviewDetailView'), item, batchRows(readState().records, item), openDebtorDetailByCif);
    };
    getApproveTargetDebtors = () => [];
    confirmApproveToRekap = openApproveToRekapModal = openFinalApproveModal = () => {};
    byId('groupFilter').replaceChildren(new Option('Semua Grup Bisnis Pengelola', 'ALL'),
      ...groups.map(code => new Option(groupLabel(code), groupLabel(code))));
    const openReturn = openReturnToRiskModal;
    openReturnToRiskModal = (focusArea) => {
      const item = reviewDebtors[selectedDebtorIndex];
      const row = readState().records.find(entry => entry.id === item?.recordId && entry.status === 'approved');
      if (!row) return;
      if (batchRows(readState().records, item).some(wasReturnedByEsg)) {
        showToast('Pengajuan ini sudah pernah dikembalikan ke Financing Risk.', 'info');
        return;
      }
      const options = revisionOptions(consistentEvaluation(row).path);
      const select = byId('riskRevisionScope');
      select.replaceChildren(...options.map(label => new Option(label, label)));
      openReturn(focusArea);
      select.selectedIndex = 0;
      byId('returnToRiskDebtorSubtitle').textContent = row.name + ' (CIF ' +
        (row.customerCif || row.debtorId) + ') · ' + row.kbli;
    };
    const originalReturn = submitReturnToRisk;
    submitReturnToRisk = function () {
      const item = reviewDebtors[selectedDebtorIndex];
      if (!item) return;
      const selected = readState().records.find(row => row.id === item.recordId && row.status === 'approved');
      if (!selected) return;
      const scope = byId('riskRevisionScope').value;
      if (!revisionOptions(consistentEvaluation(selected).path).includes(scope)) return;
      const userNote = byId('riskNoteInput').value.trim() || 'Mohon verifikasi ulang bagian ini.';
      const note = scope + (scope === 'Perhitungan Emisi GRK' ? '' : ' · ' + selected.kbli) + '. ' + userNote;
      let returned = false;
      store(db => {
        const rows = batchRows(db.records, item);
        if (!rows.length || rows.some(row => row.status !== 'approved' || wasReturnedByEsg(row))) return;
        const returnedAt = timestamp();
        for (const row of rows) {
          row.publishedBeforeRevision = { ...row };
          row.status = 'returned';
          row.esgReturnedAt = returnedAt;
          row.esgRevisionNote = note;
          row.esgRevisionScope = scope;
          row.esgRevisionBody = userNote;
          row.riskReady = false;
          event(row, 'Dikembalikan ke ' + riskFor(row.group), note);
        }
        const row = rows[0];
        db.pending = db.pending.filter(entry => !rows.some(assessment => assessment.id === entry.recordId));
        notify(db, riskFor(row.group), 'Unit ESG', 'Revisi penilaian · ' + row.name, note, undefined, row);
        returned = true;
      });
      if (!returned) {
        showToast('Pengajuan sudah pernah dikembalikan atau statusnya sudah berubah.', 'info');
        return;
      }
      // The legacy renderer interpolates the note into the original log markup.
      byId('riskNoteInput').value = html(note);
      for (const member of reviewDebtors) {
        if (member.batchKey !== item.batchKey || member === item) continue;
        member.returnedToRisk = true;
        member.checked = false;
        member.approved = false;
      }
      originalReturn();
    };
  }
})();
