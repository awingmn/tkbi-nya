'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const accountMenu = document.getElementById('accountMenuWrapper');
  const accountButton = document.getElementById('accountMenuBtn');
  const accountDropdown = document.getElementById('accountDropdown');
  const accountChevron = document.getElementById('accountChevronIcon');
  const showAccount = (open, restoreFocus = false) => {
    accountDropdown.classList.toggle('hidden', !open);
    accountChevron.classList.toggle('rotate-180', open);
    accountButton.setAttribute('aria-expanded', String(open));
    if (restoreFocus) accountButton.focus();
  };
  window.toggleAccountMenu = () => showAccount(accountDropdown.classList.contains('hidden'));
  document.addEventListener('click', event => {
    if (!accountMenu.contains(event.target)) showAccount(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !accountDropdown.classList.contains('hidden')) showAccount(false, true);
  });
  window.handleLogout = () => {
    const keys = ['tkbi_auth_session','tkbi_sso_role','tkbi_sso_user','tkbi_sso_name','tkbi_sso_email','tkbi_sso_nip',
      'tkbi_access_token','tkbi_refresh_token','tkbi_auth_token','tkbi_session'];
    for (const storage of [sessionStorage, localStorage]) keys.forEach(key => storage.removeItem(key));
    window.location.href = '../index.html';
  };
  const key = 'tkbi_master_original_ui';
  const persisted = parse(key, null);
  if (Array.isArray(persisted)) sectorCriteriaList = persisted;
  const catalog = readState().dnshCatalog;
  if (Array.isArray(catalog)) masterDnshList = catalog;
  const publishCatalog = () => TKBI.store(state => { state.dnshCatalog = masterDnshList; });
  const oldOpen = openSectorForm;
  let activeRecord;
  openSectorForm = function (mode, id) {
    activeRecord = sectorCriteriaList.find(row => row.id === id);
    return oldOpen(mode, id);
  };
  let initializedForm;
  const oldRender = renderSectorForm;
  renderSectorForm = function () {
    if (initializedForm !== sectorFormState) {
      initializedForm = sectorFormState;
      sectorFormState.transitionItems = structuredClone(activeRecord?.transitionItems ??
        (activeRecord?.transitionText || '').split('\n').filter(Boolean).map(text => ({ text, operator: 'DAN' })));
      sectorFormState.dnshLinks = { ...activeRecord?.dnshLinks };
    }
    oldRender();
    const transition = document.getElementById('formTransitionBuilder');
    const tsc = sectorFormState.method === 'TSC';
    transition.hidden = !tsc;
    if (tsc) renderTscBuilder(document.getElementById('formTransitionBody'), document.getElementById('formTransitionFooter'),
      'TSC untuk EO Transisi · ' + TKBI.html(sectorFormState.eoShort), 'transitionItems');
    if (sectorFormState.method === 'Konsumtif') return;
    const links = document.createElement('div');
    links.className = 'tkbi-dnsh-links';
    const options = [['AUTO', 'Pemetaan otomatis'], ['UMUM', 'Master DNSH Umum'],
      ...masterDnshList.map(rule => [rule.id, rule.topicTitle + ' · ' + rule.scopeLabel])];
    for (const [branch, title] of [['green','EO Utama → DNSH'], ...(tsc ? [['transition','EO Transisi → DNSH']] : [])]) {
      const label = document.createElement('label');
      label.className = 'block text-xs font-bold';
      label.append(title);
      const select = document.createElement('select');
      select.className = 'block mt-1 w-full bg-white border border-slate-300 rounded-lg px-3 py-2';
      options.forEach(([id,text]) => select.add(new Option(text,id)));
      select.value = sectorFormState.dnshLinks[branch] || 'AUTO';
      if (!select.value) select.value = 'AUTO';
      select.addEventListener('change', () => { sectorFormState.dnshLinks[branch] = select.value; });
      label.append(select);
      links.append(label);
    }
    document.getElementById('smartAutoLinkBox').append(links);
  };
  const save = saveSectorForm;
  saveSectorForm = function (status) {
    const rowId = sectorFormState.editingId;
    const tsc = sectorFormState.method === 'TSC';
    const transitionItems = tsc ? structuredClone(sectorFormState.transitionItems) : [];
    const dnshLinks = sectorFormState.method === 'Konsumtif' ? {} : {
      green: sectorFormState.dnshLinks.green || 'AUTO',
      ...(tsc ? { transition: sectorFormState.dnshLinks.transition || 'AUTO' } : {})
    };
    if (status === 'Aktif' && tsc && !transitionItems.length) {
      showToast('Tambahkan kriteria EO Transisi sebelum mengaktifkan kriteria TSC.', 'info');
      return;
    }
    save(status);
    const raw = sectorCriteriaList.find(row => row.id === rowId) || sectorCriteriaList[0];
    delete raw.transitionText;
    Object.assign(raw, { transitionItems, dnshLinks });
    localStorage.setItem(key, JSON.stringify(sectorCriteriaList));
    TKBI.store(state => {
      state.dnshCatalog = masterDnshList;
      const eo = objectives[raw.eoShort === 'Mitigasi Iklim' ? 0 : raw.eoShort === 'Adaptasi Iklim' ? 1 :
        raw.eoShort === 'Perlindungan Ekosistem' ? 2 : 3];
      const id = 'original-ui-' + raw.id;
      state.criteria = state.criteria.filter(row => row.id !== id &&
        !(row.kbli === raw.kbli && row.sector === raw.sektor && row.eo === eo && (row.method || 'TSC') === raw.metode));
      state.criteria.unshift({ id, sector: raw.sektor, kbli: raw.kbli, method: raw.metode, status: raw.status,
        eo, transitionEo: eo, dnshLinks, technicalSdt: raw.sdtItems, technicalGreen: raw.tscItems, technicalTransition: transitionItems,
        green: [...raw.tscItems, ...raw.sdtItems].map(row => row.text || row.question).filter(Boolean).join('\n'),
        transition: transitionItems.map(item => item.text).join('\n') });
    });
  };
  const oldDelete = executeDelete;
  executeDelete = function () {
    oldDelete();
    publishCatalog();
  };
  const oldSubmit = submitRuleEditor;
  submitRuleEditor = function () {
    const dnshEdit = String(editorModalCtx.type).includes('DNSH');
    oldSubmit();
    if (dnshEdit) publishCatalog();
  };
})();
