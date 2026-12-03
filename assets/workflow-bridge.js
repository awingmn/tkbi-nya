'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const { user, html, scoped, groupLabel, category, byId, store, event } = TKBI;
  const data = readState();
  const status = yes => yes ? 'MEMENUHI' : 'TIDAK MEMENUHI';
  function sections(row) {
    const result = { TSC: [], DNSH: [], RMT: [], SOCIAL: [] };
    row.path.forEach(step => {
      const section = step.key.startsWith('dnsh') ? 'DNSH' : step.key.startsWith('rmt') ? 'RMT' :
        step.key.startsWith('social') ? 'SOCIAL' : 'TSC';
      result[section].push({ id: step.key, num: result[section].length + 1, text: html(step.question + (step.plan ? ' Rencana: ' + step.plan + ' (' + step.duration + ' tahun).' : '')),
        status: status(step.yes), stepKey: step.key });
      (step.items || []).forEach((item, index) => result[section].push({
        id: step.key + '-' + index, parentStep: step.key, itemIndex: index, num: result[section].length + 1, text: html(item.text), status: status(item.yes) }));
    });
    return result;
  }
  function emission(row) {
    const e = row.emission;
    return { ...e, totalDebtor: e.total, financedEmission: e.financed, verifier: e.verified.toUpperCase(),
      hasDebtorData: e.mode === 'Estimasi demo' ? 'TIDAK' : 'YA', sourceLabel: e.mode, reviewStatus: 'SESUAI',
      crrStatus: 'TERVALIDASI ' + riskFor(row.group), note: html(row.riskNote) };
  }
  function riskModel(row) {
    return { recordId: row.id, cif: row.debtorId, namaDebitur: html(row.name), noRekening: html(row.loan),
      group: groupLabel(row.group), sektor: html(row.sector), kbli: html(row.kbli), eoUtama: html(row.eo), metode: row.method,
      pic: html(row.assessor), tanggalPenilaian: row.assessmentDate, initialCategory: category(row.previous), currentCategory: row.result ? category(row.result) : 'Menunggu jawaban lanjutan',
      reviewedStatus: row.riskReady ? 'DONE' : 'PENDING', selected: false, criteria: sections(row), emission: emission(row),
      auditTrail: row.events.slice().reverse().map(item => ({ timestamp: item.at, actor: html(item.actor),
        criterionLabel: html(item.title), changeText: html(item.title), note: html(item.note) })) };
  }
  function esgModel(row) {
    const groups = sections(row);
    return { recordId: row.id, noCif: row.debtorId, namaDebitur: html(row.name), grup: groupLabel(row.group),
      lbut: html(row.lbut), kbli: html(row.kbli), sektorTkbi: html(row.sector), sektorLbut: html(row.sectorLbut),
      sektorFull: html(row.sector), noLoan: html(row.loan), eoUtama: html(row.eo), metode: row.method,
      emisiTier: row.emission.tier, picName: html(row.assessor), crrReviewer: html(row.verifier), tanggalPenilaian: row.assessmentDate,
      kategoriTkbi: row.result ? category(row.result) : 'Menunggu jawaban lanjutan', kategoriTerakhir: category(row.previous), osPembiayaan: row.outstanding,
      checked: false, approved: false, returnedToRisk: false, emission: emission(row),
      criteriaSections: Object.entries(groups).filter(([, items]) => items.length).map(([key, items]) => ({
        key, title: key, name: key, bannerTitle: key, groups: [{ title: key, header: key, items }] })),
      historyLogs: row.events.slice().reverse().map(item => ({ pic: html(item.actor), aktivitas: html(item.title),
        keterangan: html(item.note), waktu: item.at })) };
  }
  function consistentEvaluation(row) {
    const answers = Object.fromEntries(Object.entries(row.answers || {}).map(([key, answer]) =>
      [key, { ...answer, yes: answer.yes && criteriaSatisfied(answer.items || []) }]));
    return { answers, ...walk(row, answers) };
  }
  function syncDecision(row) {
    const { answers, path, result } = consistentEvaluation(row);
    row.answers = answers;
    row.path = path;
    row.result = result || '';
  }
  const dedup = rows => [...new Map(rows.slice().reverse().map(row => [row.debtorId, row])).values()];
  if (user.role === 'risk') {
    const queue = scoped(data.records).filter(row => ['risk','returned'].includes(row.status));
    queue.forEach(syncDecision);
    const pendingLabel = 'Menunggu jawaban lanjutan';
    reviewQueueList = dedup(queue).map(riskModel);
    const groupFilter = byId('queueGroupFilter');
    if (groupFilter) {
      groupFilter.replaceChildren(new Option('Semua Grup', 'ALL'),
        ...scopeFor(user).map(code => new Option(groupLabel(code), groupLabel(code))));
    }
    document.querySelectorAll('button[onclick*="RETURN_UB"],button[onclick*="RETURN_TO_BUSINESS"]').forEach(button => button.remove());
    recalculateDebtorClassification = function (item) {
      if (!item) return;
      const saved = readState().records.find(row => row.id === item.recordId);
      if (!saved) return;
      const result = consistentEvaluation(saved).result;
      item.currentCategory = result ? category(result) : pendingLabel;
    };
    getReadyToSendEsgDebtors = () => reviewQueueList.filter(row => row.reviewedStatus === 'DONE' && row.currentCategory !== pendingLabel);
    const originalRenderDetail = renderDebtorDetail;
    renderDebtorDetail = function () {
      originalRenderDetail();
      const item = getActiveDebtor();
      if (!item) return;
      const row = readState().records.find(entry => entry.id === item.recordId);
      if (!row) return;
      const evaluation = consistentEvaluation(row);
      const badge = byId('hasilKlasifikasiBadge');
      const parent = badge?.closest('section') || badge?.parentElement?.parentElement;
      if (!parent) return;
      parent.querySelector('[data-risk-followup]')?.remove();
      if (!evaluation.step) return;
      badge.textContent = pendingLabel;
      badge.className = 'text-sm font-bold text-amber-800';
      const form = document.createElement('form');
      form.dataset.riskFollowup = '';
      form.className = 'mt-4 p-4 rounded-xl border border-teal-200 bg-white space-y-3';
      const socialItems = evaluation.next.startsWith('social') ?
        criterionItems(evaluation.step.help || originalDemo.criteria.SOCIAL.groups.flatMap(group => group.items).join('\n')) : [];
      form.innerHTML = '<h3 class="font-bold text-[#006072]">' + html(evaluation.step.title) + '</h3>' +
        '<p class="text-sm">' + html(evaluation.step.question) + '</p>' +
        (socialItems.length ? socialItems.map((text,index) => '<fieldset class="flex flex-wrap gap-4 border-b border-slate-200 py-2">' +
          '<legend class="text-sm font-semibold">' + html(text) + '</legend>' +
          '<label><input type="radio" name="social-' + index + '" value="yes" required> Ya</label>' +
          '<label><input type="radio" name="social-' + index + '" value="no" required> Tidak</label></fieldset>').join('') :
        '<fieldset class="flex gap-4"><legend class="sr-only">Jawaban kriteria</legend>' +
        '<label><input type="radio" name="answer" value="yes" required> Ya</label>' +
        '<label><input type="radio" name="answer" value="no" required> Tidak</label></fieldset>') +
        (evaluation.step.plan ? '<div data-rmt-plan hidden class="grid gap-2">' +
          '<label>Uraian rencana<textarea name="plan" class="block w-full rounded border border-slate-300 p-2"></textarea></label>' +
          '<label>Jangka waktu (tahun, maksimal 5)<input name="duration" type="number" min="0.01" max="5" step="0.01" class="ml-2 border border-slate-300 rounded p-1"></label></div>' : '') +
        '<button class="btn-teal-primary px-3 py-2" type="submit">Simpan jawaban</button>';
      const planFields = form.querySelector('[data-rmt-plan]');
      form.addEventListener('change', () => {
        if (!planFields) return;
        const show = form.elements.answer.value === 'yes';
        planFields.hidden = !show;
        for (const field of planFields.querySelectorAll('textarea,input')) field.required = show;
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const values = new FormData(form);
        const items = socialItems.map((text,index) => ({ text, yes: values.get('social-' + index) === 'yes' }));
        const yes = items.length ? items.every(item => item.yes) : values.get('answer') === 'yes';
        const answer = { yes, items };
        if (evaluation.step.plan && yes) {
          answer.plan = String(values.get('plan') || '').trim();
          answer.duration = Number(values.get('duration'));
          if (!answer.plan || !(answer.duration > 0 && answer.duration <= 5)) {
            showToast('Isi uraian dan jangka waktu maksimal 5 tahun.', 'info');
            return;
          }
        }
        const db = store(state => {
          const current = state.records.find(entry => entry.id === item.recordId);
          if (!current || !['risk','returned'].includes(current.status)) return;
          const latest = consistentEvaluation(current);
          if (latest.next !== evaluation.next) return;
          current.answers[latest.next] = answer;
          syncDecision(current);
          current.riskReady = false;
          event(current, 'Jawaban lanjutan Financing Risk', evaluation.step.title + ': ' + (yes ? 'Ya' : 'Tidak'));
        });
        const updated = db.records.find(entry => entry.id === item.recordId);
        if (updated) Object.assign(item, riskModel(updated));
        renderDebtorDetail();
        renderQueueTable();
      });
      parent.append(form);
    };
    const originalDecision = executeWorkflowDecision;
    function persistItems(items, operation, note = '') {
      return store(db => items.forEach(item => {
        const row = db.records.find(record => record.id === item.recordId);
        if (!row || !scopeFor(user).includes(row.group) || !['risk','returned'].includes(row.status)) return;
        const e = item.emission;
        row.emission = calculateEmission({ ...row.emission, mode: e.hasDebtorData === 'TIDAK' ? 'Estimasi demo' : 'Data debitur', scope1: e.scope1,
          scope2: e.scope2, scope3: e.scope3, reduction: e.reduction, tier: e.tier, verified: e.verifier === 'YA' ? 'Ya' : 'Tidak' });
        syncDecision(row);
        if (!row.result && operation !== 'edit') throw Error('Lengkapi pertanyaan lanjutan sebelum menyelesaikan verifikasi.');
        row.riskReady = operation !== 'edit' || item.reviewedStatus === 'DONE';
        if (operation === 'send') {
          row.status = 'esg';
          row.verifiedAt = timestamp();
          row.verifier = user.name + ' · ' + user.code;
          row.riskNote = note;
          event(row, 'Diverifikasi dan diteruskan ke ESG', note);
          enqueueBatch(db, user.code, row);
        } else event(row, operation === 'mark' ? 'Selesai diverifikasi' : 'Perubahan verifikasi disimpan', note);
      }));
    }
    const persist = (item, operation, note) => persistItems([item], operation, note);
    executeWorkflowDecision = function () {
      const note = byId('decisionModalNote')?.value.trim() || '';
      try {
        if (pendingDecisionType === 'SEND_ALL_TO_ESG') {
          const targets = getReadyToSendEsgDebtors();
          const db = readState();
          for (const item of targets) {
            const row = db.records.find(record => record.id === item.recordId);
            if (row && !walk(row,row.answers).result) throw Error('Lengkapi jalur kriteria sebelum pengiriman.');
          }
          persistItems(targets, 'send', note);
        } else if (pendingDecisionType === 'MARK_REVIEW_DONE') persist(getActiveDebtor(), 'mark', note);
        else {
          closeModal('decisionModal');
          showToast('Penilaian tetap dalam antrean Financing Risk.', 'info');
          return;
        }
        originalDecision();
      } catch (error) { showToast(error.message, 'info'); }
    };
    const oldEmission = saveEmissionEdit;
    saveEmissionEdit = function () { oldEmission(); const item = getActiveDebtor(); if (item && !isEditingEmission) persist(item, 'edit'); };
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
        if (originalYes !== answer.yes) {
          const rules = stepDefinitions(row);
          const earlier = new Set(previous.path.slice(0, previous.path.findIndex(step => step.key === key) + 1).map(step => step.key));
          for (const branch of Object.keys(rules)) if (!earlier.has(branch) && branch !== key) delete row.answers[branch];
        }
        syncDecision(row);
        row.riskReady = false;
        event(row, 'Koreksi kriteria Financing Risk', note || selected.text);
      });
      const updated = db.records.find(entry => entry.id === item.recordId);
      if (updated) Object.assign(item, riskModel(updated));
      focusedEditState = null;
      renderDebtorDetail();
      renderQueueTable();
      showToast(item.currentCategory === pendingLabel ? 'Lengkapi pertanyaan lanjutan di bagian hasil klasifikasi.' :
        'Jawaban disimpan. Klasifikasi: ' + item.currentCategory, 'success');
    };
  } else {
    const queue = data.records.filter(row => row.status === 'esg');
    queue.forEach(syncDecision);
    reviewDebtors = dedup(queue).map(esgModel);
    rekapApprovedTotalCount = data.records.filter(row => row.status === 'approved').length;
    const originalApprove = confirmApproveToRekap;
    confirmApproveToRekap = function (redirect) {
      const ids = new Set(getApproveTargetDebtors().map(row => row.recordId));
      const note = byId('approveToRekapNote').value.trim();
      if (readState().records.some(row => ids.has(row.id) && !consistentEvaluation(row).result)) {
        showToast('Ada penilaian belum lengkap. Kembalikan penilaian tersebut ke Financing Risk.', 'info');
        return;
      }
      store(db => db.records.filter(row => ids.has(row.id) && row.status === 'esg').forEach(row => {
        syncDecision(row);
        row.status = 'approved';
        row.approvedAt = timestamp();
        row.approver = user.name;
        event(row, 'Disetujui final dan masuk Rekapitulasi', note);
      }));
      originalApprove(redirect);
    };
    const originalReturn = submitReturnToRisk;
    submitReturnToRisk = function () {
      const item = reviewDebtors[selectedDebtorIndex];
      if (!item) return;
      const note = byId('riskNoteInput').value.trim() || 'Mohon verifikasi ulang penilaian nasabah.';
      store(db => {
        const row = db.records.find(record => record.id === item.recordId && record.status === 'esg');
        if (!row) return;
        row.status = 'returned';
        row.riskReady = false;
        event(row, 'Dikembalikan ke ' + riskFor(row.group), note);
        db.pending = db.pending.filter(item => item.recordId !== row.id);
        notify(db, riskFor(row.group), 'Unit ESG', 'Revisi penilaian · ' + row.name, note, undefined, row);
      });
      // The legacy renderer interpolates the note into the original log markup.
      byId('riskNoteInput').value = html(note);
      originalReturn();
    };
  }
})();
