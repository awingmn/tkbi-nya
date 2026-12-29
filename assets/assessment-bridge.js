'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const { user, byId, html, scoped, store, event } = TKBI;
  const fields = ['region', 'area', 'branch'];
  const levels = ['REGION', 'AREA', 'CABANG'];
  const stateKeys = ['selectedRegion', 'selectedArea', 'selectedCabang'];
  const names = ['Region', 'Area', 'Cabang'];
  const depth = depthFor(user.code);
  const known = new Map(scoped(debtors).map(row => [row.id, row]));
  for (const row of known.values()) {
    const existing = DEBTORS_DB.find(item => item.cif === row.id);
    const method = riskFor(row.group) === 'CMR' ? commercialMethod(row.kategoriUsaha) : null;
    if (existing) {
      Object.assign(existing, { loan: row.loan, customerCif: row.customerCif });
      if (method) existing.analisis = 'Analisis ' + method;
      continue;
    }
    DEBTORS_DB.push({ cif: row.id, loan: row.loan, customerCif: row.customerCif, name: row.name, group: user.code, status: 'EMPTY', sektor: row.sector,
      kbliCode: row.kbli, eoUtama: row.eo, kbliLevels: row.kbliLevels || [], definisi: row.definition || '',
      kategoriUsaha: row.kategoriUsaha,
      analisis: method ? 'Analisis ' + method : depth === 3 ? 'Analisis Konsumtif' : ['SMG', 'MBG'].includes(user.code) ? 'Analisis SDT' : 'Analisis TSC',
      konsumtifCat: { housing: '2a', vehicle: '2b', equipment: '2c' }[row.product] });
  }
  const matches = (row, limit = depth) => fields.slice(0, limit).every((field, i) =>
    appState[stateKeys[i]] && row[field] === appState[stateKeys[i]]);
  const cifSelect = byId('assessmentCif');
  const facilityButton = byId('assessmentFacility');
  const eoSelect = byId('assessmentEo');
  const methodForSelection = () => getFlowType() === 'KONSUMTIF' ? 'Konsumtif' : getFlowType();
  function eoOptions() {
    const row = known.get(facilityButton.value);
    if (!row || !permitted(row.id) || row.tkbiApplicable === false || LbutKbli.blocked(row)) return [];
    const configured = assessmentCriteria({ ...row, method: methodForSelection() });
    if(!configured.length && unavailableSector({...row,method:methodForSelection()}))return [];
    return configured.length ? objectives.filter(eo => configured.some(item => item.eo === eo)) :
      row.mappingStatus === 'mapped' ? [] : [row.eo || objectives[0]];
  }
  const variantSelect=byId('caseChoice');
  function selectedMaster(){
    const r=known.get(facilityButton.value);
    if(!r||!eoSelect.value||r.tkbiApplicable===false)return;
    return assessmentCriteria({...r,method:methodForSelection()}).find(m=>m.eo===eoSelect.value);
  }
  function validVariant(){
    const cases=selectedMaster()?.branches;
    return !cases?.length||cases.some(b=>!b.na&&b.name===variantSelect.value);
  }
  function updateVariant(){
    const master=selectedMaster(),cases=master?.branches||[];
    const na=cases.find(b=>b.name===variantSelect.value)?.na;
    byId('caseHint').textContent=na?'Kriteria ini tidak berlaku (N/A). Hubungi ESG untuk memastikan jalur penilaian.':'';
    const row=known.get(facilityButton.value);
    byId('btnStage1Next').disabled=Boolean(row&&LbutKbli.blocked(row))||row?.tkbiApplicable!==false&&(!eoSelect.value||!validVariant());
  }
  function loadVariants(selected=''){
    const master=selectedMaster(),cases=master?.branches||[];
    byId('casePick').hidden=!cases.length;
    byId('caseQuestion').textContent=master?.branchPrompt||'Jenis aktivitas';
    variantSelect.replaceChildren(new Option('Pilih sesuai aktivitas nasabah',''),...cases.map(b=>new Option(b.name+(b.na?' (N/A)':''),b.name)));
    variantSelect.value=cases.some(b=>b.name===selected)?selected:'';
    variantSelect.disabled=!cases.length;
    updateVariant();
  }
  variantSelect.onchange=()=>{assessment=null;decisions={};updateVariant();checkpointDraft()};
  function refreshEos(selected = '') {
    const options = eoOptions();
    eoSelect.replaceChildren(new Option('Pilih EO Utama', ''), ...options.map(eo => new Option(eo, eo)));
    eoSelect.value = options.includes(selected) ? selected : '';
    eoSelect.disabled = !options.length;
    const row = known.get(facilityButton.value);
    const emissionsOnly = row?.tkbiApplicable === false;
    byId('selectedActivity').textContent = row ? sectorLabel(row) : 'Pilih Sub Sektor (KBLI)';
    byId('btnStage1Next').disabled = !eoSelect.value && !emissionsOnly;
    byId('autoAnalisisSelanjutnya').textContent = emissionsOnly ? 'Perhitungan Emisi GRK' :
      getSelectedDebtorObj()?.analisis || getSelectedGroupObj().analisisDefault;
    byId('btnStage2Next').firstElementChild.textContent = emissionsOnly ? 'Lihat Ringkasan Emisi' : 'Selanjutnya';
    const hasConfiguredCriteria = row && assessmentCriteria({ ...row, method: methodForSelection() }).length;
    byId('assessmentEoHint').textContent = emissionsOnly ? outsideTkbi + ' · hanya perhitungan emisi GRK.' :
      row && LbutKbli.blocked(row) ? 'Konversi LBUT belum ditetapkan. Hubungi ESG untuk menetapkan KBLI rekening ini.' :
      row?.mappingStatus === 'mapped' && !hasConfiguredCriteria ? 'Kriteria untuk KBLI ini belum aktif. Hubungi ESG untuk melengkapi Master Kriteria.' :
      row && !options.length ? 'Tidak ada kriteria aktif untuk subsektor ini. Hubungi ESG.' :
      options.length && !hasConfiguredCriteria
      ? 'EO contoh untuk prototipe.' : '';
    loadVariants();
  }
  const selectFacility = selectDebtor;
  function originalSelect(id, eo) {
    selectFacility(id);
    refreshEos(eo);
  }
  const renderDebtorSummary = populateSharedDebtorSummary;
  populateSharedDebtorSummary = function () {
    renderDebtorSummary();
    const row = known.get(facilityButton.value);
    if (row && row.tkbiApplicable !== false) {
      const match = assessmentCriteria({ ...row, method: methodForSelection() })
        .find(item => item.eo === (assessment?.eo || eoSelect.value));
      if (match?.definition) byId('sumDefinisi').textContent = match.definition;
    }
    if (row) byId('sumKodeKbli').textContent = sectorLabel(row);
    byId('sumEoUtama').textContent = assessment?.eo || eoSelect.value || '—';
  };
  const draftKey = cif => 'tkbi.assessment-draft.' + user.code + '.' + cif;
  const loadDraft = cif => {
    try {
      const draft = JSON.parse(localStorage.getItem(draftKey(cif)));
      return draft?.id && Array.isArray(draft.rows) && draft.rows.every(r=>known.has(r.debtorId)) ? draft : null;
    } catch { return null; }
  };
  let warnedAboutStorage = false;
  function saveDraft(draft) {
    try {
      localStorage.setItem(draftKey(cifSelect.value), JSON.stringify(draft));
    } catch {
      if (!warnedAboutStorage) showToast('Penyimpanan draf di browser gagal. Selesaikan penilaian sebelum menutup aplikasi.', 'info');
      warnedAboutStorage = true;
    }
  }
  let draft;
  let updateMode = false;
  let assessment;
  let decisions = {};
  let finalResult;
  const currentDraft = () => draft;
  const groupsForCif = () => {
    const groups = new Map();
    for (const row of known.values()) {
      if (row.customerCif !== cifSelect.value || !matches(row)) continue;
      const key = subsectorKey(row);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    }
    return [...groups.values()];
  };
  const permitted = id => groupsForCif().some(group => group[0].id === id);
  const availableCifs = () => new Map([...known.values()].filter(row => matches(row)).map(row => [row.customerCif, row.name]));
  function refreshCifs() {
    cifSelect.value = '';
    draft = null;
    updateMode = false;
    byId('assessmentDebtorLabel').textContent = 'Pilih Debitur / CIF';
    byId('assessmentDebtorButton').disabled = !availableCifs().size;
    byId('debtorSearchInput').value = '';
    refreshSubsectors();
  }
  function chooseCif(cif, name, update) {
    LbutKbli.refresh();
    const currentFacilities = new Map(debtors.map(row => [row.id, row]));
    for (const row of known.values()) {
      const current = currentFacilities.get(row.id);
      for (const field of ['kbli','kbliVersion','sector','sectorLbut','definition','kbliLevels','mappingStatus']) row[field] = current[field];
      const legacy = DEBTORS_DB.find(item => item.cif === row.id);
      if (legacy && row.mappingStatus === 'mapped') Object.assign(legacy, { kbliCode: row.kbli, sektor: row.sector, definisi: row.definition, kbliLevels: row.kbliLevels });
    }
    closeAllDropdowns();
    assessment = null;
    finalResult = undefined;
    cifSelect.value = cif;
    draft = loadDraft(cif);
    if (draft && !draftMappingCurrent(draft)) {
      draft = null;
      try { localStorage.removeItem(draftKey(cif)); } catch { /* A new draft can still be started. */ }
      showToast('Mapping LBUT berubah. Mulai kembali penilaian CIF ini menggunakan mapping terbaru.', 'info');
    }
    if (draft && readState().records.some(row => row.assessmentBatch === draft.id)) draft = null;
    if (draft && !draft.emission && draft.rows.length) {
      draft.emission = draft.rows[0].emission;
      saveDraft(draft);
    }
    updateMode = Boolean(draft?.update || update);
    if (update && !draft) {
      draft = { id: uid(), rows: [], update: true };
      saveDraft(draft);
    }
    resetGroup(user.code);
    byId('assessmentDebtorLabel').textContent = name + ' (' + cif + ')';
    refreshSubsectors();
    const checkpoint = draft?.checkpoint;
    if (!checkpoint || !permitted(checkpoint.facility)) return;
    facilityButton.value = checkpoint.facility;
    originalSelect(checkpoint.facility, checkpoint.eo || checkpoint.assessment?.eo);
    loadVariants(checkpoint.variant||checkpoint.assessment?.variant);
    if(!validVariant()&&!checkpoint.assessment)return;
    appState.hasEmission = checkpoint.hasEmission;
    appState.emission = { ...checkpoint.emission };
    if (checkpoint.assessment) {
      assessment = checkpoint.assessment;
      decisions = checkpoint.decisions || {};
      if (assessment.tkbiApplicable !== false && assessment.method !== 'Konsumtif' &&
          !assessment.criteriaDetail?.dnshScope) {
        const previousStep = walk(assessment, decisions).next;
        const current = criterionSnapshot(readState(), assessment);
        assessment.criteriaDetail = { ...assessment.criteriaDetail,
          dnshGreen: current.dnshGreen, dnshTransition: current.dnshTransition, dnshScope: current.dnshScope };
        decisions = Object.fromEntries(Object.entries(decisions).filter(([key]) =>
          key === 'green' || key === 'transition' && !decisions.dnshGreen));
        showStep(['green', 'transition'].includes(previousStep) ? checkpoint : undefined);
        checkpointDraft();
      } else showStep(checkpoint);
    } else if (eoSelect.value || known.get(checkpoint.facility)?.tkbiApplicable === false) goToStage(2);
  }
  function sectorLabel(row){
    if(row.tkbiApplicable===false)return outsideTkbi;
    if(LbutKbli.blocked(row))return 'LBUT ' + row.lbut + ' — Perlu penetapan ESG';
    const analysis=DEBTORS_DB.find(d=>d.cif===row.id)?.analisis||'';
    const method=analysis.includes('Konsumtif')?'Konsumtif':analysis.includes('SDT')?'SDT':'TSC';
    const choices=assessmentCriteria({...row,method});
    const selected=facilityButton.value===row.id&&choices.find(m=>m.eo===eoSelect.value);
    const sector=(selected||choices[0])?.sector||(method==='TSC'?sourceSector(row.sector):'');
    return [row.kbli,sector].filter(Boolean).join(' - ')||'—';
  }
  function refreshSubsectors() {
    const completed = currentDraft()?.rows || [];
    const remaining = groupsForCif().filter(group => !completed.some(row => row.debtorId === group[0].id));
    facilityButton.replaceChildren(new Option('Pilih Sub Sektor (KBLI)', ''), ...remaining.map(group => {
      const option = new Option(sectorLabel(group[0]), group[0].id);
      option.disabled = LbutKbli.blocked(group[0]);
      return option;
    }));
    facilityButton.disabled = remaining.length === 0;
    refreshEos();
    const progress = byId('assessmentSubsectorProgress');
    progress.textContent = cifSelect.value ? (updateMode ? 'Pembaruan · ' : '') + completed.length + ' dari ' + (remaining.length + completed.length) + ' subsektor selesai' : '';
    const selectedRows = [...known.values()].filter(row => row.customerCif === cifSelect.value && matches(row));
    const pendingMapping = selectedRows.filter(row => LbutKbli.blocked(row));
    byId('assessmentMappingHint').textContent = pendingMapping.length ? pendingMapping.length +
      ' rekening menunggu penetapan KBLI oleh ESG. Rekening yang sudah terpetakan dapat dinilai terlebih dahulu.' :
      selectedRows.some(row => row.mappingStatus === 'mapped') ? 'KBLI terisi dari Master LBUT → KBLI. Pengelompokan mengikuti LBUT dan KBLI hasil konversi.' : '';
    if (cifSelect.value && completed.length && !remaining.length) {
      finalResult = completed.at(-1).result;
      showResults('stage4SummarySection');
    }
    if (remaining.length === 1 && !LbutKbli.blocked(remaining[0][0])) {
      facilityButton.value = remaining[0][0].id;
      originalSelect(facilityButton.value);
      if (remaining[0][0].tkbiApplicable === false) {
        facilityButton.disabled = true;
        progress.textContent = '';
      }
    }
  }
  renderDebtorOptions = function () {
    const list = byId('debtorOptionsList');
    const query = byId('debtorSearchInput').value.trim().toLowerCase();
    const records = scoped(readState().records);
    const submitted = new Set(records.filter(row => row.assessmentBatch).map(row => row.assessmentBatch));
    const completedCifs = new Set(records.filter(row => row.assessmentBatch).map(row => row.customerCif));
    list.replaceChildren();
    const rowsByStatus = [[], [], []];
    for (const [cif, name] of availableCifs()) {
      if (!(name + ' ' + cif).toLowerCase().includes(query)) continue;
      const saved = loadDraft(cif);
      const legacy = DEBTORS_DB.find(row => row.cif === cif);
      const done = completedCifs.has(cif) || legacy?.status === 'DONE';
      const editing = (saved && !submitted.has(saved.id)) || (!done && legacy?.status === 'DRAFT');
      const row = document.createElement('div');
      row.className = 'flex items-center gap-2 px-3 py-2 ' +
        (editing ? 'debtor-row-draft' : done ? 'debtor-row-done' : 'debtor-row-empty');
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'flex flex-1 justify-between items-center text-left gap-2 font-bold';
      choice.append(document.createTextNode(name + ' (' + cif + ')'));
      const badge = document.createElement('span');
      badge.className = 'rounded-full bg-white/60 px-2 py-1 text-xs shrink-0';
      badge.textContent = editing ? 'Draf' : done ? 'Selesai' : 'Belum diisi';
      choice.append(badge);
      choice.addEventListener('click', () => chooseCif(cif, name, false));
      row.append(choice);
      if (done && !editing) {
        const pencil = document.createElement('button');
        pencil.type = 'button';
        pencil.className = 'rounded-lg px-2 py-1 bg-emerald-800/30 text-white';
        pencil.textContent = '✎';
        pencil.title = 'Perbarui penilaian ' + name;
        pencil.setAttribute('aria-label', pencil.title);
        pencil.addEventListener('click', () => chooseCif(cif, name, true));
        row.append(pencil);
      }
      rowsByStatus[editing ? 1 : done ? 2 : 0].push(row);
    }
    list.append(...rowsByStatus.flat());
    if (!list.children.length) list.textContent = 'Debitur tidak ditemukan.';
  };
  const assigned=WorkAreas.assignment(user,TKBI.session);
  const places=[...known.values()];
  function fillArea(start){
    for(let i=start;i<depth;i++){
      const options=[...new Set(places.filter(b=>matches(b,i)).map(b=>b[fields[i]]))];
      appState[stateKeys[i]]=options.length===1?options[0]:'';
      byId('selected'+names[i]+'Label').textContent=appState[stateKeys[i]]||'Pilih '+names[i];
    }
  }
  if(depth && !known.size){
    const msg=document.createElement('p');
    msg.style.cssText='padding:12px;background:#fff7df;color:#854d0e;border-radius:10px';
    msg.textContent=assigned?.region?'Belum ada nasabah di wilayah tugas Anda.':'Wilayah tugas belum ditentukan. Hubungi Unit ESG.';
    byId('regionFieldRow').before(msg);
  }
  renderHierarchyOptions = function(level) {
    const i = levels.indexOf(level);
    const list = byId((i === 2 ? 'cabang' : levels[i].toLowerCase()) + 'OptionsList');
    const search = byId((i === 2 ? 'cabang' : levels[i].toLowerCase()) + 'SearchInput').value.toLowerCase();
    const options = [...new Set(places.filter(row => matches(row, i)).map(row => row[fields[i]]))]
      .filter(value => value && value.toLowerCase().includes(search));
    list.replaceChildren();
    for (const value of options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'w-full text-left px-3 py-2 hover:bg-teal-50 text-sm';
      button.textContent = value;
      button.addEventListener('click', () => selectHierarchyValue(level, value));
      list.append(button);
    }
  };
  const resetGroup = selectGroup;
  selectHierarchyValue = function(level, value) {
    const i = levels.indexOf(level);
    appState[stateKeys[i]] = value;
    stateKeys.slice(i + 1).forEach(key => { appState[key] = ''; });
    fillArea(i+1);
    names.forEach((name, index) => { byId('selected' + name + 'Label').textContent = appState[stateKeys[index]] || 'Pilih ' + name; });
    selectGroup(user.code);
  };
  selectGroup = function (_group, keep) {
    resetGroup(user.code, keep);
    if (!keep) {
      assessment = null;
      finalResult = undefined;
      refreshCifs();
    }
  };
  facilityButton.addEventListener('change', () => {
    assessment = null;
    resetGroup(user.code);
    if (permitted(facilityButton.value)) originalSelect(facilityButton.value);
    else refreshEos();
  });
  eoSelect.addEventListener('change', () => {
    assessment=null;decisions={};loadVariants();
    if (eoSelect.value) checkpointDraft();
  });
  const groupButton = byId('selectedGroupLabel').closest('button');
  if (groupButton) groupButton.disabled = true;
  const originalInit = initPenilaianApp;
  const initBridge = () => {
    stateKeys.forEach((key, i) => { appState[key] = ''; byId('selected' + names[i] + 'Label').textContent = 'Pilih ' + names[i]; });
    originalInit();
    fillArea(0);
    refreshCifs();
  };
  const originalSet = setCriterionAnswer;
  const productKeys = { '2a':'housing', '2b':'vehicle', '2c':'equipment' };
  function resultCards() {
    const profile = (label, value) => '<div class="grid grid-cols-12 py-2 border-b border-slate-100">' +
      '<dt class="col-span-5 font-bold text-slate-700">' + label + '</dt><dd class="col-span-7">' + value + '</dd></div>';
    const emissionFields = [
      ['Emisi Cakupan 1', 'scope1'], ['Emisi Cakupan 2', 'scope2'], ['Emisi Cakupan 3', 'scope3'],
      ['Pengurangan Emisi', 'reduction'], ['Total Emisi Debitur', 'total'], ['Total Emisi Pembiayaan Nasabah', 'financed'],
    ];
    const { rows, emission } = currentDraft();
    const debtor = rows[0];
    const header = '<article class="max-w-4xl mx-auto border border-slate-300 rounded-xl overflow-hidden bg-white shadow-sm">' +
      '<header class="bg-[#065F46] text-white px-6 py-5 text-center">' +
      '<h2 class="text-base sm:text-lg font-extrabold uppercase">' + (debtor.tkbiApplicable === false ? 'Laporan Perhitungan Emisi GRK' : 'Laporan Hasil Penilaian TKBI') + '</h2>' +
      '</header><div class="px-4 py-5 sm:p-6 space-y-5">' +
      '<h3 class="font-extrabold text-[#065F46] border-b border-slate-200 pb-2">Ringkasan Aktivitas &amp; Profil Emisi GRK</h3>' +
      '<dl class="text-sm">' + profile('Nama Grup', html(debtor.group)) +
      profile('Nama Debitur / CIF', html(debtor.name + ' (' + debtor.customerCif + ')')) +
      profile('Skala Usaha', html(debtor.kategoriUsaha)) +
      emissionFields.map(([label, key]) => profile(label, html(emission[key]) + ' tCO₂e')).join('') +
      profile('Kualitas Data / Verifikator', html(emission.tier + ' / ' + emission.verified)) + '</dl></div></article>';
    if (debtor.tkbiApplicable === false) return header +
      '<p class="max-w-4xl mx-auto rounded-xl border border-slate-200 bg-white p-4"><strong>' + outsideTkbi +
      '</strong> · Kirim hasil perhitungan emisi GRK untuk diverifikasi Financing Risk.</p>';
    return header + rows.map((row, index) => {
      const result = html(row.result.toUpperCase());
      const banner = row.result === 'Hijau' ? 'bg-[#167832]' : row.result === 'Transisi' ? 'bg-amber-500' : 'bg-slate-700';
      const loans = '<ul class="space-y-1">' + assessmentLoans(row).map(ld =>
        '<li>' + html(ld.loan) + ' — ' + html(row.result) + '</li>').join('') + '</ul>';
      const details = row.path.map(step => '<tr class="border-b border-slate-200">' +
        '<td class="px-3.5 py-2.5 font-bold">' + html(step.title) + '</td>' +
        '<td class="px-3.5 py-2.5">' + html(step.question) + documentNotes(step).map(text => '<div class="evidence-summary">' + html(text) + '</div>').join('') + '</td>'  +
        (step.yes ? '<td class="bg-emerald-100 text-emerald-900">Terpenuhi' : '<td class="bg-rose-50 text-rose-800">Tidak terpenuhi') +
        '</td></tr>').join('');
      return '<article class="max-w-4xl mx-auto border border-slate-300 rounded-xl overflow-hidden bg-white shadow-sm">' +
        '<div class="px-4 py-5 sm:p-6 space-y-5">' +
        '<h2 class="font-bold text-[#065F46]">Subsektor ' + (index + 1) + ' · ' + html(row.method) + '</h2>' +
        '<dl class="text-sm">' + ((row.method==='TSC'||row.sectorId)?profile('Sektor', html(row.sector || '—')):'') + (row.variant?profile('Cabang kriteria',html(row.variant)):'')+profile('Subsektor (KBLI)', '<strong>' + html(row.kbli) + '</strong>') +
        profile('Tujuan EO Utama / Kategori', html(row.eo)) + profile('LD dalam subsektor ini', loans) +
        '</dl><div class="p-4 rounded-xl text-white text-center space-y-1 ' + banner + '">' +
        '<p class="text-lg font-black underline tracking-wider">' + result + '</p></div>' +
        '<section class="space-y-2.5"><h3 class="font-extrabold text-[#065F46]">Hasil Per-Posisi Penilaian</h3>' +
        '<div class="overflow-x-auto border border-slate-200 rounded-xl"><table class="w-full text-left border-collapse text-sm">' +
        '<thead><tr class="bg-slate-100 text-[#065F46]">' +
        ['Kategori', 'Kriteria Penilaian', 'Status'].map(label => '<th scope="col" class="px-3.5 py-2.5">' + label + '</th>').join('') +
        '</tr></thead><tbody class="[&>tr>td:last-child]:text-center [&>tr>td:last-child]:font-bold [&>tr>td:last-child]:px-3">' +
        details + '</tbody></table></div></section></div></article>';
    }).join('');
  }
  function showResults(id) {
    hideAllMainStages();
    byId('sharedDebtorSummaryCard').classList.add('is-hidden');
    const section = byId(id);
    section.classList.remove('is-hidden');
    let cards = section.querySelector('[data-subsector-results]');
    if (!cards) {
      const actions = id === 'stage4SummarySection'
        ? byId('btnFinishAssessment').parentElement : section.lastElementChild;
      for (const child of [...section.children]) {
        if (child === actions) continue;
        if (child.contains(actions)) {
          for (const item of [...child.children]) if (!item.contains(actions) && item !== actions) item.hidden = true;
        } else child.hidden = true;
      }
      cards = document.createElement('div');
      cards.dataset.subsectorResults = '';
      cards.className = 'space-y-4';
      section.prepend(cards);
    }
    cards.innerHTML = resultCards() + '<p class="max-w-4xl mx-auto rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm">' +
      'Klik <strong>Selesai</strong>, lalu pilih <strong>Ya, Simpan &amp; Kirim ke Review</strong>. ' +
      'Hasil penilaian akan tersimpan dan muncul di <strong>Verifikasi Penilaian</strong> Unit Financing Risk.</p>';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  openDetailedReportView = () => { if (finalResult) showResults('stage4ReportDetailSection'); };
  downloadAssessmentReport = () => {
    const rows = currentDraft()?.rows || [];
    if (!rows.length || !finalResult) return;
    const e = currentDraft().emission;
    const content = [rows[0].name + ' (' + rows[0].customerCif + ')',
      'Emisi debitur ' + e.total + ' tCO₂e',
      ...rows.map(row => row.tkbiApplicable === false ? 'Kategori TKBI: ' + outsideTkbi : [...((row.method==='TSC'||row.sectorId)?['Sektor '+(row.sector||'—')]:[]), 'KBLI ' + row.kbli,...(row.variant?['Cabang kriteria '+row.variant]:[]), 'Tujuan EO Utama ' + row.eo,
        ...assessmentLoans(row).map(ld => ld.loan + ' — ' + row.result),
        ...row.path.flatMap(step => [step.question + ' — ' + (step.yes ? 'Terpenuhi' : 'Tidak terpenuhi'), ...documentNotes(step)])].join('\n'))].join('\n\n');
    const watermark = exportWatermark(user);
    const body = [...watermark.map(row => row.join(' · ')), '', content].join('\n');
    downloadFile(new Blob(['\uFEFF', body], { type: 'text/plain;charset=utf-8' }),
      'Penilaian_TKBI_' + rows[0].customerCif + '.txt');
  };
  const oldClassification = computeFinalClassificationAndPositions;
  computeFinalClassificationAndPositions = function () {
    if (!finalResult) return oldClassification();
    appState.finalClassification = finalResult.toUpperCase();
    appState.evaluatedPositions = walk(assessment, decisions).path.map(item => ({
      kategori: html(item.title), kriteria: html(item.question), detail: html(item.plan || ''),
      status: item.yes ? 'Terpenuhi' : 'Tidak Terpenuhi',
    }));
  };
  function configureProduct() {
    const product = assessment.product || productKeys[appState.konsumtifCategory] || 'housing';
    assessment.product = product;
    const code = assessment.lbut;
    assessment.lbut = Object.hasOwn(productData[product].codes, code) ? code : Object.keys(productData[product].codes)[0];
    assessment.kbli = assessment.sourceKbli || assessment.kbli;
    assessment.sectorLbut = productData[product].name;
  }
  const showEmissionStage = goToStage;
  goToStage = function (stage) {
    if (stage === 2 && known.get(facilityButton.value)?.tkbiApplicable !== false && !eoOptions().includes(eoSelect.value)) {
      refreshEos();
      showToast('Pilih EO Utama yang aktif untuk subsektor ini.', 'info');
      return;
    }
    if(stage===2&&!validVariant()){showToast('Pilih cabang aktivitas yang berlaku.', 'info');return}
    if (stage === 2 && draft?.emission) {
      startCriteriaFlow();
      return;
    }
    showEmissionStage(stage);
  };
  startCriteriaFlow = function () {
    if(!validVariant()){showToast('Pilih cabang aktivitas yang berlaku.', 'info');return}
    const original = getSelectedDebtorObj();
    if (original && known.has(original.cif) && LbutKbli.blocked(known.get(original.cif))) {
      showToast('Tunggu penetapan konversi LBUT oleh ESG sebelum melanjutkan.', 'info'); return;
    }
    const inputs = appState.hasEmission === 'YA' ?
      ['emScope1Input','emScope2Input','emScope3Input','emReductionInput'] : ['projRevenueInput','projAssetInput'];
    if (!draft?.emission && appState.hasEmission && inputs.some(id => {
      const field = byId(id);
      return field && (field.value === '' || !field.checkValidity() || Number(field.value) < 0);
    })) { showToast('Isi data emisi dengan angka yang valid sebelum melanjutkan.', 'info'); return; }
    if (!original || !permitted(original.cif) || (!draft?.emission && !appState.hasEmission)) {
      showToast('Pilih debitur dan lengkapi data emisi terlebih dahulu.', 'info');
      return;
    }
    if (known.get(original.cif)?.tkbiApplicable !== false && !eoOptions().includes(eoSelect.value)) {
      showToast('Pilih EO Utama yang aktif untuk subsektor ini.', 'info');
      return;
    }
    const members = groupsForCif().find(group => group[0].id === original.cif);
    const row = members[0];
    if (!draft) draft = { id: uid(), rows: [], update: updateMode };
    if (currentDraft().rows.some(entry => entry.debtorId === row.id)) return;
    if (!draft.emission) {
      const e = appState.emission;
      draft.emission = calculateEmission({ ...blankEmission(), mode: appState.hasEmission === 'YA' ? 'Data debitur' : 'Estimasi demo',
        scope1: +e.scope1 || 0, scope2: +e.scope2 || 0, scope3: +e.scope3 || 0, reduction: +e.reduction || 0,
        revenue: +e.revenue || 0, asset: +e.asset || 0, tier: e.tier || 'Tier 1',
        verified: String(e.verifier).toUpperCase() === 'YA' ? 'Ya' : 'Tidak' });
    }
    const prior = scoped(readState().records).filter(item => item.debtorId === row.id && item.status === 'approved')
      .sort((a,b) => b.createdAt.localeCompare(a.createdAt))[0];
    assessment = { ...row, id: uid(), debtorId: row.id, previous: prior?.result || row.previous,
      sectorId:selectedMaster()?.sectorId||'',sector:selectedMaster()?.sector||(methodForSelection()==='TSC'?sourceSector(row.sector):row.sector),
      assessmentBatch: currentDraft().id,variant:variantSelect.value,sourceKbli:row.kbli,
      mappingSnapshot: LbutKbli.snapshot(row),
      facilities: members.map(member => ({ debtorId: member.id, loan: member.loan, outstanding: member.outstanding,
        lbut: member.lbut, ...(member.product ? {} : { kbli: member.kbli }), mappingSnapshot: LbutKbli.snapshot(member) })),
      outstanding: members.reduce((sum, member) => sum + member.outstanding, 0),
      method: row.tkbiApplicable === false ? 'Emisi GRK' : methodForSelection(), eo: eoSelect.value, assessor: user.name,
      assessmentDate: localDate().dayKey, events: [] };
    if (assessment.tkbiApplicable === false) {
      decisions = {};
      finishSubsector(walk(assessment, decisions));
      return;
    }
    if (assessment.method === 'Konsumtif') configureProduct();
    assessment.criteriaDetail = criterionSnapshot(readState(), assessment);
    decisions = {};
    finalResult = undefined;
    showStep();
    checkpointDraft();
  };
  function documentNotes(step) {
    return [step,...(step.items || [])].flatMap((item,i) => item.documentReference?.name ?
      ['Acuan butir '+(i+1)+' · '+[item.documentReference.name,item.documentReference.terms].filter(Boolean).join(' — ')] : item.documentNote ?
      ['Keterangan butir ' + (i+1) + ' · ' + (item.text || step.question) + ' — ' + item.documentNote] : []);
  }
  // Legacy examples apply only when the editor has not specified a reference.
  const referenceRules = [
    [/rencana aksi IFMP/i, 'Rencana Aksi IFMP', 'Dokumen memuat rencana kerja, praktik yang akan diterapkan, dan tenggat pelaksanaan sesuai butir ini.'],
    [/\bIFMP\b/i, 'Rencana Pengelolaan Usaha Tani Terpadu (IFMP)', 'Dokumen menjelaskan penerapan praktik inti yang relevan dengan standar sertifikasi yang dijadikan acuan.'],
    [/sertifikasi di tingkat nasional atau internasional/i, 'Sertifikat pertanian atau kehutanan berkelanjutan', 'Sertifikasi nasional atau internasional harus selaras dengan standar yang diakui secara internasional dan sesuai dengan aktivitas yang dinilai.', 'Contoh untuk pertanian jagung adalah sertifikat GLOBALG.A.P. yang mencakup komoditas terkait.'],
    [/sertifi.*(?:bangunan|BGH|Greenship|EDGE)/i, 'Sertifikat bangunan hijau', 'Gunakan salah satu skema yang disebut pada butir ini, misalnya Greenship, EDGE, atau BGH. Ikuti ketentuan peringkat bila dicantumkan.'],
    [/\bSUT\b|\bSRUT\b/i, 'Sertifikat Uji Tipe (SUT) dan Sertifikat Registrasi Uji Tipe (SRUT)', 'Kedua sertifikat diterbitkan oleh Kementerian Perhubungan dan berlaku untuk kendaraan yang dinilai.'],
    [/\bPBG\b/i, 'Persetujuan Bangunan Gedung (PBG)', 'Acuan berlaku untuk bangunan yang dibiayai.'],
    [/\bSLF\b/i, 'Sertifikat Laik Fungsi (SLF)', 'Acuan berlaku untuk bangunan yang dinilai.'],
    [/studi kelayakan teknis dan rencana pemantauan/i, 'Studi kelayakan teknis dan rencana pemantauan emisi GRK tahunan', 'Rencana pemantauan emisi tahunan harus terverifikasi.'],
    [/perizinan usaha.*NIB/i, 'NIB, SPPL, atau dokumen pengelolaan lingkungan', 'Jenis dokumen mengikuti skala usaha dan harus masih berlaku.'],
    [/AMDAL.*UKL.*SPPL/i, 'AMDAL, UKL-UPL, atau SPPL', 'Gunakan jenis dokumen lingkungan yang berlaku untuk kegiatan yang dinilai.'],
    [/rencana aksi adaptasi/i, 'Rencana aksi adaptasi perubahan iklim', 'Rujuk tindakan adaptasi dan pemantauan pelaksanaannya sesuai kriteria.'],
    [/pengumpulan data terkait kejadian iklim/i, 'Kajian risiko iklim', 'Cakup kejadian iklim historis, proyeksi perubahan iklim, serta kondisi kerentanan.'],
    [/penilaian mandiri terhadap sumber dan penyerapan/i, 'Hasil penilaian mandiri sumber dan penyerapan GRK', 'Gunakan standar akuntansi karbon nasional atau internasional sesuai butir.'],
    [/kajian penghematan emisi/i, 'Kajian penghematan emisi siklus hidup', 'Hasil harus terukur dan dapat diverifikasi secara independen.'],
    [/peta jalan dekarbonisasi/i, 'Peta jalan dekarbonisasi', 'Rujuk sasaran terukur dan jadwal pelaksanaannya.'],
    [/rencana untuk mengelola dan meminimalisasi emisi/i, 'Rencana pengelolaan dan pengurangan emisi', 'Cakupan minimal meliputi Scope 1 dan Scope 2 aktivitas terkait.'],
    [/rencana mitigasi lain/i, 'Rencana mitigasi', 'Rencana memuat langkah yang mencegah dampak negatif terhadap EO 1.'],
    [/rencana penggunaan air/i, 'Rencana penggunaan air dan pengelolaan konservasi', 'Berlaku bila aktivitas berpotensi memengaruhi kualitas atau kuantitas air.'],
    [/rencana pengelolaan risiko penurunan kualitas (udara|tanah)/i, 'Rencana pengelolaan risiko lingkungan', 'Rencana mencakup pengendalian dampak terhadap media lingkungan yang disebut dalam pertanyaan.'],
    [/prosedur pengelolaan limbah peralatan/i, 'Prosedur pengelolaan limbah elektronik', 'Prosedur mencakup penanganan limbah melalui pengolah berizin.'],
    [/rencana transisi menuju energi/i, 'Rencana transisi energi rendah karbon', 'Rujuk langkah efisiensi energi dan indikator PUE sesuai butir.'],
    [/Kriteria Aspek Sosial.*Hak Asasi Manusia/i, 'Kebijakan atau pedoman penghormatan HAM', 'Pedoman menjelaskan perlindungan hak pekerja di lingkungan kerja.'],
    [/penerapan sistem manajemen keselamatan/i, 'Dokumen K3 atau SMK3', 'Sesuaikan dengan ketentuan K3 yang berlaku bagi kegiatan tersebut.', 'Contoh dokumen berupa pedoman K3 atau laporan audit penerapan SMK3.'],
    [/dokumen verifikasi lingkungan/i, 'Hasil pemantauan independen atau dokumen verifikasi lingkungan', 'Rujuk hasil pemantauan mengenai pemulihan dampak lingkungan.']
  ];
  function referenceFor(text, configured) {
    if(configured===null)return null;
    if (configured?.name) return {name: configured.name, terms: configured.terms || ''};
    const rule = referenceRules.find(([pattern]) => pattern.test(text));
    if (rule) {
      const example = rule[3]?.includes('jagung') && !/01111|jagung/i.test(assessment?.kbli || '') ? undefined : rule[3];
      return {name:rule[1],terms:rule[2],example};
    }
    if (/sertifika|dokumen|perizinan|\b(?:AMDAL|SPPL|NIB|UKL-UPL|FSC|ISPO|RSPO|ISO)\b/i.test(text))
      return {name:'Acuan belum dirinci oleh ESG',terms:'Ikuti ketentuan yang tercantum pada butir di atas.'};
    return null;
  }
  function referenceBox(ref) {
    if (!ref) return '';
    return '<aside class="doc-reference"><div>Ketentuan sertifikat atau dokumen</div><strong>'+html(ref.name)+'</strong>'+
      (ref.terms ? '<p>'+html(ref.terms)+'</p>' : '')+
      (ref.example ? '<p class="doc-example">'+html(ref.example)+'</p>' : '')+'</aside>';
  }
  const check = byId('accuracyCheck');
  const declaration = byId('accuracyPanel');
  const warning = byId('accuracyError');
  function clearConfirmation() {
    check.checked = false;
    warning.hidden = true;
  }
  check.addEventListener('change', () => { warning.hidden = true; });
  function stepDetail(flow) {
    const answers = appState.answers.TKBI_STEP;
    const items = assessmentItems(flow.step, answers);
    items.forEach((item,i) => {
      const ref = referenceFor(item.text, flow.step.technical?.[i]?.documentReference);
      if (ref) item.documentReference = ref;
    });
    const ref = referenceFor(flow.step.question, flow.step.documentReference);
    return {yes: items[0]?.sdtGroup?sdtOutcome(items):answers[0] === 'YA' && criteriaSatisfied(items), items,
      ...(ref ? {documentReference:ref} : {})};
  }
  const isLastSubsector = () => currentDraft().rows.length + 1 === groupsForCif().length;
  function checkpointDraft() {
    const facility = facilityButton.value;
    if (!permitted(facility)) return;
    if (!draft) draft = { id: uid(), rows: [], update: updateMode };
    draft.checkpoint = { facility, variant:variantSelect.value, eo: eoSelect.value, hasEmission: appState.hasEmission, emission: appState.emission,
      assessment, decisions, choices: assessment ? appState.answers.TKBI_STEP : null };
    saveDraft(draft);
  }
  function showStep(saved) {
    const flow = walk(assessment, decisions);
    if (flow.result) {
      finishSubsector(flow);

      return;
    }
    clearConfirmation();
    finalResult = undefined;
    hideAllMainStages();
    populateSharedDebtorSummary();
    byId('sharedDebtorSummaryCard').classList.remove('is-hidden');
    byId('stage3CriteriaSection').classList.remove('is-hidden');
    byId('currentStageStepBadge').textContent = 'Tahap 3 • ' + assessment.method;
    byId('criteriaFlowSubtext').textContent = assessment.kbli + (assessment.variant?' · '+assessment.variant:'') + ' · ' + (currentDraft().rows.length + 1) +
      '/' + groupsForCif().length + ' subsektor';
    byId('konsumtifCategorySwitcher').classList.toggle('is-hidden', true);
    const content = byId('criteriaDynamicContainer');
    const grouped=!!flow.step.technical?.[0]?.sdtGroup;
    const criteria = stepCriterionItems(flow.step);
    const items = [flow.step.question, ...criteria.map((item, index) => {
      const rule = flow.step.technical?.[index];
      if(rule?.anyGroup)return 'Salah satu dari kelompok “'+rule.anyGroup+'” — '+item;
      return rule && index < criteria.length - 1 ? item + ' · ' + (rule.operator || 'DAN') : item;
    })];
    const title = flow.next === 'green' || /^product[123]$/.test(flow.next) ? 'Tahap 1 · EO Utama' : flow.step.title;
    assessment.formSteps ||= {};
    const state = assessment.formSteps[flow.next] ||= {};
    appState.answers.TKBI_STEP = items.map((_, i) => saved?.choices?.[i] ?? state.choices?.[i] ?? null);
    const paint = () => {
      state.choices = [...appState.answers.TKBI_STEP];
      const rendered = items.map((text,i) => {
        const rule = i ? flow.step.technical?.[i-1] : flow.step;
        const ref = referenceFor(i ? criteria[i-1] : flow.step.question, rule?.documentReference);
        return html(text) + referenceBox(ref);
      });
      if(grouped){
        const answers=appState.answers.TKBI_STEP;
        const blocks=sdtBlocks(flow.step.technical);
        const groupMarkup=blocks.map(b=>{
          const rows=b.items.map((q,j)=>{
            const idx=b.start+j+1;
            const radio=(v,n)=>'<label><input type="radio" name="sg'+idx+'" data-index="'+idx+'" value="'+v+'" '+(answers[idx]===v?'checked':'')+'>'+n+'</label>';
            return '<div class="sgItem sgPick" role="group" aria-label="Pertanyaan '+b.id+'.'+q.letter+'"><div><b>'+q.letter+'. </b>'+html(q.question)+(q.note?'<small>'+html(q.note)+'</small>':'')+referenceBox(referenceFor(q.question,q.documentReference))+'</div>'+radio('YA','Ya')+radio('TIDAK','Tidak')+'</div>'+(j+1<b.items.length?'<span class="sgOr">'+logicOp(q.operator??q.join)+'</span>':'');
          }).join('');
          const passed=sdtOutcome(assessmentItems(flow.step,answers).slice(b.start,b.start+b.items.length));
          return '<section class="sgCard"><div class="sgHead"><b>'+b.id+'. '+html(b.name)+'</b>'+(passed===true?'<span class="sgPass">Terpenuhi</span>':passed===false?'<small>Tidak terpenuhi</small>':'')+'</div>'+
           rows+'</section>'+(b.id<blocks.length?'<span class="sgOr">'+b.groupOp+'</span>':'');
        }).join('');
        content.innerHTML='<div class="sg"><h3 style="font-size:18px;color:#006072;font-weight:800">'+html(title)+'</h3><p>Setiap kelompok dinilai dahulu. Pada tiap tingkat, DAN dihitung sebelum ATAU. Jawaban yang belum diisi tidak dihitung sebagai Tidak.</p>'+groupMarkup+'</div>';
        content.querySelectorAll('input[data-index]').forEach(r=>r.onchange=()=>{
          if(!r.checked)return;
          clearConfirmation();answers[+r.dataset.index]=r.value;paint();checkpointDraft();
          content.querySelector('input[name="'+r.name+'"]:checked')?.focus({preventScroll:true});
        });
      }else content.innerHTML = renderSingleGroupCriteriaHTML('TKBI_STEP', html(title), '', rendered);

      const updateStatus = () => {
        const outcome=grouped?sdtOutcome(assessmentItems(flow.step,appState.answers.TKBI_STEP)):null;
        const complete = grouped?outcome!==null:appState.answers.TKBI_STEP.every(Boolean);
        const fulfilled = grouped?outcome:complete && appState.answers.TKBI_STEP[0] === 'YA' && criteriaSatisfied(assessmentItems(flow.step, appState.answers.TKBI_STEP));
        const terminal = complete && walk(assessment, {...decisions,[flow.next]:stepDetail(flow)}).result;
        declaration.hidden = !(isLastSubsector() && (flow.next.startsWith('social') || terminal));
        check.disabled = declaration.hidden;
        const status = byId('interimStatusText');
        status.textContent = !complete ? 'Belum Lengkap' : fulfilled ? 'Terpenuhi' : 'Tidak Terpenuhi';
        status.className = 'ml-1.5 ' + (!complete ? 'text-slate-700' : fulfilled ? 'text-emerald-700' : 'text-rose-700');
        byId('interimNextBranchHint').textContent = !complete ? (grouped?'Lanjutkan hingga hasil kelompok dapat ditentukan.':'Jawab semua butir.') : !declaration.hidden ? 'Centang pernyataan sebelum melihat hasil.' : 'Klik Selanjutnya untuk melanjutkan penilaian.';
      };
      updateStatus();
    };
    paint();
    saved = null;
    setCriterionAnswer = function (key, index, value) {
      if (key !== 'TKBI_STEP') return originalSet(key, index, value);
      clearConfirmation();
      appState.answers.TKBI_STEP[index] = value;
      paint();
      checkpointDraft();
    };
    simulateCriteriaStep = function (mode) {
      const value = String(mode).toUpperCase().includes('TIDAK') ? 'TIDAK' : 'YA';
      clearConfirmation();
      appState.answers.TKBI_STEP.fill(value);
      paint();
      checkpointDraft();
    };
  }
  switchKonsumtifCategory = function () {};
  renderCriteriaStepView = function () { if (assessment) showStep(); };
  handleCriteriaNextStep = function () {
    const flow = walk(assessment, decisions);
    const answers = appState.answers.TKBI_STEP;
    if(flow.step.technical?.[0]?.sdtGroup){
      if(sdtOutcome(assessmentItems(flow.step,answers))===null)return showToast('Lengkapi jawaban sampai hasil kelompok dapat ditentukan.','info');
    }else if (answers.some(value => !value)) return showToast('Isi seluruh jawaban Ya atau Tidak.', 'info');
    const detail = stepDetail(flow);
    if (isLastSubsector() && walk(assessment, {...decisions,[flow.next]:detail}).result) {
      if (!check.checked || declaration.hidden) {
        declaration.hidden = false;
        check.disabled = false;
        warning.hidden = false;
        check.focus();
        return;
      }
      draft.confirmation = {at: timestamp(), by: user.name, statement: check.labels[0].textContent.trim()};
    }
    decisions[flow.next] = detail;
    showStep();
    if (assessment && !finalResult) checkpointDraft();
  };
  handleCriteriaPrevStep = function () {
    if (!assessment) return;
    const step = walk(assessment, decisions).path.at(-1);
    if (!step) { resetToStage1(); return; }
    delete decisions[step.key];
    showStep();
    checkpointDraft();
  };
  goToSummaryStage = () => { if (finalResult) showResults('stage4SummarySection'); };
  function finishSubsector({ result, path }) {
    const draft = currentDraft();
    const row = { ...assessment, result, path, answers: decisions, emission: draft.emission };
    delete row.formSteps;
    draft.rows.push(row);
    delete draft.checkpoint;
    saveDraft(draft);
    if (draft.rows.length < groupsForCif().length) {
      assessment = null;
      resetGroup(user.code);
      refreshSubsectors();
      resetToStage1();
      showToast(draft.rows.length + ' dari ' + groupsForCif().length +
        ' subsektor selesai. Lanjutkan penilaian subsektor yang tersisa.', 'info');
      return;
    }
    finalResult = result;
    computeFinalClassificationAndPositions();
    showResults('stage4SummarySection');
  }
  openConfirmFinishModal = () => {
    const draft = currentDraft();
    if (!draft || !finalResult || draft.rows.length !== groupsForCif().length) return;
    byId('confirmModalTitle').textContent = 'Konfirmasi Penyelesaian Penilaian TKBI';
    byId('confirmModalBody').textContent = draft.rows[0].tkbiApplicable === false ?
      'Kirim hasil perhitungan emisi GRK untuk ' + draft.rows[0].name + ' ke Financing Risk?' : 'Kirim ' + draft.rows.length + ' subsektor untuk ' +
      draft.rows[0].name + ' ke Financing Risk?';
    openModal('confirmFinishModal');
  };
  finalizeAndSaveDebtorAssessment = function () {
    const cif = cifSelect.value;
    const draft = currentDraft();
    if (!finalResult || !draft || draft.rows.length !== groupsForCif().length) return;
    if (!draftMappingCurrent(draft)) {
      showToast('Mapping berubah selama penilaian. Pilih kembali CIF untuk menggunakan mapping terbaru.', 'info'); return;
    }
    const allocations = allocateAssessmentEmission(draft.emission, draft.rows);
    const rows = draft.rows.map((item, index) => ({ ...item, emission: allocations[index],
      ...(draft.confirmation ? {confirmation:draft.confirmation} : {}),
      sharedDebtorEmission: true, status: 'risk', createdAt: timestamp() }));
    const first = rows[0];
    rows.forEach(row => event(row, (draft.update ? 'Pembaruan dikirim ke ' : 'Dikirim ke ') + riskFor(row.group)));
    store(state => {
      if (state.records.some(existing => existing.assessmentBatch === draft.id)) return;
      state.records.unshift(...rows);
      notify(state, user.code, 'Sistem TKBI', 'Penilaian masuk antrean verifikasi', first.name + ' diteruskan ke ' + riskFor(first.group), undefined, first);
      notify(state, riskFor(first.group), 'Sistem TKBI', 'Penilaian baru siap diverifikasi', first.name, undefined, first);
    });
    closeModal('confirmFinishModal');
    resetToStage1();
    showToast(first.tkbiApplicable === false ? 'Perhitungan emisi GRK dikirim ke Financing Risk.' :
      'Seluruh subsektor berhasil dikirim ke Financing Risk.', 'success');
    try { localStorage.removeItem(draftKey(cif)); } catch { /* Submission already persisted. */ }
    assessment = null;
    finalResult = undefined;
    resetGroup(user.code);
    refreshCifs();
  };
  function draftMappingCurrent(value) {
    const state = LbutKbli.read();
    return [...value.rows, value.checkpoint?.assessment].filter(Boolean).every(row =>
      (row.facilities?.length ? row.facilities : [{ debtorId: row.debtorId, mappingSnapshot: row.mappingSnapshot }]).every(facility => {
        const current = known.get(facility.debtorId);
        return current && LbutKbli.isCurrent(current, facility.mappingSnapshot, state);
      }));
  }
  for (const type of ['input','change']) {
    byId('stage2EmissionSection').addEventListener(type, () => {
      assessment = null;
      checkpointDraft();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBridge);
  else initBridge();
  window.onload = null;


})();
