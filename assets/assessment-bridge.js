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
    if (DEBTORS_DB.some(item => item.cif === row.id)) continue;
    DEBTORS_DB.push({ cif: row.id, name: row.name, group: user.code, status: 'EMPTY', sektor: row.sector,
      kbliCode: row.kbli, eoUtama: row.eo, kbliLevels: row.kbliLevels || [], definisi: row.definition || '',
      kategoriUsaha: user.code === 'SMG' ? 'UMKM' : depth === 3 ? 'Konsumtif' : 'Non UMKM',
      analisis: depth === 3 ? 'Analisis Konsumtif' : user.code === 'SMG' ? 'Analisis SDT' : 'Analisis TSC',
      konsumtifCat: { housing: '2a', vehicle: '2b', equipment: '2c' }[row.product] });
  }
  const originalRender = renderDebtorOptions;
  const originalSelect = selectDebtor;
  const originalUpdate = launchUpdateAssessmentMode;
  const pool = DEBTORS_DB.slice();
  const matches = (row, limit = depth) => fields.slice(0, limit).every((field, i) =>
    appState[stateKeys[i]] && row[field] === appState[stateKeys[i]]);
  const permitted = cif => known.has(cif) && matches(known.get(cif));
  renderDebtorOptions = function () {
    DEBTORS_DB = pool.filter(row => permitted(row.cif));
    try { originalRender(); } finally { DEBTORS_DB = pool; }
  };
  selectDebtor = function (cif) { if (permitted(cif)) originalSelect(cif); };
  launchUpdateAssessmentMode = function (cif) { if (permitted(cif)) originalUpdate(cif); };
  renderHierarchyOptions = function(level) {
    const i = levels.indexOf(level);
    const list = byId((i === 2 ? 'cabang' : levels[i].toLowerCase()) + 'OptionsList');
    const search = byId((i === 2 ? 'cabang' : levels[i].toLowerCase()) + 'SearchInput').value.toLowerCase();
    const options = [...new Set([...known.values()].filter(row => matches(row, i)).map(row => row[fields[i]]))]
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
    names.forEach((name, index) => { byId('selected' + name + 'Label').textContent = appState[stateKeys[index]] || 'Pilih ' + name; });
    resetGroup(user.code);
  };
  selectGroup = function (_group, keep) { return resetGroup(user.code, keep); };
  const groupButton = byId('selectedGroupLabel').closest('button');
  if (groupButton) groupButton.disabled = true;
  const commercial = ['CM1', 'CM2'].includes(user.code);
  const oldFlow = getFlowType;
  const method = document.createElement('select');
  method.className = 'tkbi-autofill-box w-full';
  method.setAttribute('aria-label', 'Metode analisis nasabah Komersial');
  for (const [value, label] of [['TSC','Analisis TSC · Non-UMKM'],['SDT','Analisis SDT · UMKM']]) {
    method.add(new Option(label, value));
  }
  function syncMethod() {
    if (!commercial) return;
    const label = byId('autoAnalisisSelanjutnya');
    label.replaceChildren(method);
    byId('autoKategoriUsaha').textContent = method.value === 'SDT' ? 'UMKM' : 'Non UMKM';
    byId('eoUtamaFieldLabel').textContent = 'EO Utama dari ' + method.value;
  }
  method.addEventListener('change', syncMethod);
  getFlowType = () => commercial ? method.value : oldFlow();
  const oldApply = applyDebtorDataToState;
  applyDebtorDataToState = function(...args) { oldApply(...args); syncMethod(); };
  const originalInit = initPenilaianApp;
  const initBridge = () => {
    stateKeys.forEach((key, i) => { appState[key] = ''; byId('selected' + names[i] + 'Label').textContent = 'Pilih ' + names[i]; });
    originalInit();
    syncMethod();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBridge);
  else initBridge();
  window.onload = null;

  let assessment;
  let decisions = {};
  const originalSet = setCriterionAnswer;
  const productKeys = { '2a':'housing', '2b':'vehicle', '2c':'equipment' };
  const showSummary = goToSummaryStage;
  const oldClassification = computeFinalClassificationAndPositions;
  let finalResult;
  computeFinalClassificationAndPositions = function () {
    if (!finalResult) return oldClassification();
    appState.finalClassification = finalResult.toUpperCase();
    appState.evaluatedPositions = walk(assessment, decisions).path.map(item => ({
      kategori: html(item.title), kriteria: html(item.question), detail: html(item.plan || ''),
      status: item.yes ? 'Terpenuhi' : 'Tidak Terpenuhi',
    }));
  };
  function configureProduct() {
    const product = productKeys[appState.konsumtifCategory] || 'housing';
    assessment.product = product;
    assessment.lbut = Object.keys(productData[product].codes)[0];
    assessment.kbli = assessment.lbut;
    assessment.sector = productData[product].sector;
    assessment.eo = objectives[0];
    assessment.sectorLbut = productData[product].name;
  }
  startCriteriaFlow = function () {
    const original = getSelectedDebtorObj();
    const inputs = appState.hasEmission === 'YA' ?
      ['emScope1Input','emScope2Input','emScope3Input','emReductionInput'] : ['projRevenueInput','projAssetInput'];
    if (appState.hasEmission && inputs.some(id => {
      const field = byId(id);
      return field && (field.value === '' || !field.checkValidity() || Number(field.value) < 0);
    })) { showToast('Isi data emisi dengan angka yang valid sebelum melanjutkan.', 'info'); return; }
    if (!original || !permitted(original.cif) || !appState.hasEmission) {
      showToast('Pilih debitur dan lengkapi data emisi terlebih dahulu.', 'info');
      return;
    }
    const flow = getFlowType();
    const row = known.get(original.cif);
    const prior = scoped(readState().records).filter(item => item.debtorId === row.id && item.status === 'approved')
      .sort((a,b) => b.createdAt.localeCompare(a.createdAt))[0];
    assessment = { ...row, id: uid(), debtorId: row.id, previous: prior?.result || row.previous,
      method: flow === 'KONSUMTIF' ? 'Konsumtif' : flow, assessor: user.name,
      assessmentDate: localDate().dayKey, events: [] };
    if (assessment.method === 'Konsumtif') configureProduct();
    assessment.criteriaDetail = criterionSnapshot(readState(), assessment);
    decisions = {};
    finalResult = undefined;
    showStep();
  };
  function showStep() {
    const flow = walk(assessment, decisions);
    if (flow.result) {
      finalResult = flow.result;
      showSummary();
      return;
    }
    const stepIndex = flow.path.length + 1;
    finalResult = undefined;
    hideAllMainStages();
    populateSharedDebtorSummary();
    byId('sharedDebtorSummaryCard').classList.remove('is-hidden');
    byId('stage3CriteriaSection').classList.remove('is-hidden');
    byId('currentStageStepBadge').textContent = 'Tahap 3 • ' + assessment.method;
    byId('criteriaFlowBadge').textContent = 'ALUR ' + assessment.method.toUpperCase() + ' • LANGKAH ' + stepIndex;
    byId('criteriaFlowSubtext').textContent = flow.step.title;
    const product = assessment.method === 'Konsumtif';
    byId('konsumtifCategorySwitcher').classList.toggle('is-hidden', !product || flow.path.length > 0);
    const content = byId('criteriaDynamicContainer');
    const items = [flow.step.question, ...criterionItems(flow.step.help)];
    appState.answers.TKBI_STEP = items.map(() => null);
    const paint = () => {
      const existing = content.querySelector('textarea')?.value || '';
      const years = content.querySelector('input[type=number]')?.value || '';
      const previousCode = content.querySelector('select')?.value || assessment.lbut;
      content.innerHTML = renderSingleGroupCriteriaHTML('TKBI_STEP', html(flow.step.title), '', items.map(html));
      if (product && flow.path.length === 0) {
        const picker = document.createElement('select');
        picker.className = 'tkbi-autofill-box';
        picker.setAttribute('aria-label', 'Kode KBLI / LBUT produk');
        Object.entries(productData[assessment.product].codes).forEach(([code, label]) => picker.add(new Option(code + ' · ' + label, code)));
        picker.value = previousCode;
        picker.addEventListener('change', () => {
          assessment.kbli = assessment.lbut = picker.value;
          showStep();
        });
        content.prepend(picker);
      }
      if (flow.step.plan && appState.answers.TKBI_STEP.every(value => value === 'YA')) {
        const box = document.createElement('div');
        box.className = 'space-y-2 mt-3';
        box.innerHTML = '<label class="block text-xs">Uraian rencana<textarea class="tkbi-autofill-box w-full"></textarea></label>' +
          '<label class="block text-xs">Jangka waktu (tahun, maksimal 5)<input class="tkbi-autofill-box" type="number" min="0.01" max="5" step="0.01"></label>';
        content.append(box);
        box.querySelector('textarea').value = existing;
        box.querySelector('input').value = years;
      }
      const updateStatus = () => {
        const complete = appState.answers.TKBI_STEP.every(Boolean);
        const fulfilled = complete && appState.answers.TKBI_STEP[0] === 'YA' && criteriaSatisfied(assessmentItems(flow.step, appState.answers.TKBI_STEP));
        const planIncomplete = fulfilled && flow.step.plan && (!content.querySelector('textarea')?.value.trim() ||
          !(Number(content.querySelector('input[type=number]')?.value) > 0 &&
            Number(content.querySelector('input[type=number]')?.value) <= 5));
        const status = byId('interimStatusText');
        status.textContent = !complete || planIncomplete ? 'Belum Lengkap' : fulfilled ? 'Terpenuhi' : 'Tidak Terpenuhi';
        status.className = 'ml-1.5 ' + (!complete || planIncomplete ? 'text-slate-700' : fulfilled ? 'text-emerald-700' : 'text-rose-700');
        byId('interimNextBranchHint').textContent = !complete ? 'Jawab semua butir.' : planIncomplete ?
          'Isi uraian dan jangka waktu rencana.' : 'Klik Selanjutnya untuk mengikuti alur penilaian.';
      };
      content.querySelectorAll('textarea, input[type=number]').forEach(field => field.addEventListener('input', updateStatus));
      updateStatus();
    };
    paint();
    setCriterionAnswer = function (key, index, value) {
      if (key !== 'TKBI_STEP') return originalSet(key, index, value);
      appState.answers.TKBI_STEP[index] = value;
      paint();
    };
    simulateCriteriaStep = function (mode) {
      const value = String(mode).toUpperCase().includes('TIDAK') ? 'TIDAK' : 'YA';
      appState.answers.TKBI_STEP.fill(value);
      paint();
    };
  }
  switchKonsumtifCategory = function(code) {
    if (!assessment || !productKeys[code] || Object.keys(decisions).length) return;
    appState.konsumtifCategory = code;
    configureProduct();
    const original = getSelectedDebtorObj();
    original.kbliCode = assessment.lbut;
    original.sektor = assessment.sector;
    original.eoUtama = assessment.eo;
    showStep();
  };
  renderCriteriaStepView = function () { if (assessment) showStep(); };
  handleCriteriaNextStep = function () {
    const flow = walk(assessment, decisions);
    const answers = appState.answers.TKBI_STEP;
    if (answers.some(value => !value)) return showToast('Isi seluruh jawaban Ya atau Tidak.', 'info');
    const items = assessmentItems(flow.step, answers);
    const yes = answers[0] === 'YA' && criteriaSatisfied(items);
    const detail = { yes, items };
    if (flow.step.plan && yes) {
      const content = byId('criteriaDynamicContainer');
      detail.plan = content.querySelector('textarea').value.trim();
      detail.duration = Number(content.querySelector('input[type=number]').value);
      if (!detail.plan || !(detail.duration > 0 && detail.duration <= 5)) return showToast('Isi rencana dan jangka waktu maksimal 5 tahun.', 'info');
    }
    decisions[flow.next] = detail;
    showStep();
  };
  handleCriteriaPrevStep = function () {
    if (!assessment) return;
    const step = walk(assessment, decisions).path.at(-1);
    if (!step) { goToStage(2); return; }
    delete decisions[step.key];
    showStep();
  };
  goToSummaryStage = function () { if (assessment && walk(assessment, decisions).result) showSummary(); };
  const originalFinalize = finalizeAndSaveDebtorAssessment;
  finalizeAndSaveDebtorAssessment = function () {
    if (!assessment || !finalResult) return;
    const { result, path } = walk(assessment, decisions);
    const e = appState.emission;
    const emission = calculateEmission({ ...blankEmission(), mode: appState.hasEmission === 'YA' ? 'Data debitur' : 'Estimasi demo',
      scope1: +e.scope1 || 0, scope2: +e.scope2 || 0, scope3: +e.scope3 || 0, reduction: +e.reduction || 0,
      revenue: +e.revenue || 0, asset: +e.asset || 0, tier: e.tier || 'Tier 1',
      verified: String(e.verifier).toUpperCase() === 'YA' ? 'Ya' : 'Tidak' });
    const row = { ...assessment, result, path, answers: decisions, emission, status: 'risk', createdAt: timestamp() };
    event(row, 'Dikirim ke ' + riskFor(row.group));
    store(state => {
      if (state.records.some(existing => existing.id === row.id)) return;
      state.records.unshift(row);
      notify(state, user.code, 'Sistem TKBI', 'Penilaian masuk antrean verifikasi', row.name + ' diteruskan ke ' + riskFor(row.group), undefined, row);
      notify(state, riskFor(row.group), 'Sistem TKBI', 'Penilaian baru siap diverifikasi', row.name, undefined, row);
    });
    originalFinalize();
    syncMethod();
    assessment = null;
  };
})();
