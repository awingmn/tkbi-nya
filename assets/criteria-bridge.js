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

  const catalog = readState().dnshCatalog;
  if (Array.isArray(catalog)) masterDnshList = catalog;
  const publishCatalog = () => TKBI.store(state => { state.dnshCatalog = masterDnshList; });
  const scopeButtons = document.getElementById('dnshScopeFilters');
  const scopeList = document.getElementById('customDnshScopes');
  const scopeEditor = document.getElementById('editorDnshScopeSelect');
  const scopeForm = document.getElementById('addDnshScopeForm');
  const scopeInput = document.getElementById('dnshScopeName');
  function renderScopeControls() {
    const choices = dnshScopeChoices(masterDnshList);
    scopeForm.querySelector('button').disabled = isReadOnlyRole();
    if (dnshScopeFilter !== 'ALL' && !choices.has(dnshScopeFilter)) dnshScopeFilter = 'ALL';
    scopeButtons.replaceChildren();
    for (const [code, name] of [['ALL', 'Semua Cakupan'], ...choices]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'rounded-full px-3.5 py-2 text-xs font-bold ' +
        (code === dnshScopeFilter ? 'bg-[#006072] text-white' : 'border border-slate-300 bg-slate-100 text-slate-700');
      button.textContent = name;
      button.setAttribute('aria-pressed', String(code === dnshScopeFilter));
      button.addEventListener('click', () => setDnshScopeFilter(code));
      scopeButtons.append(button);
    }
    const current = scopeEditor.value;
    scopeEditor.replaceChildren(...[...choices].map(([code, name]) => new Option(name, code)));
    scopeEditor.value = choices.has(current) ? current : 'UMUM';
    scopeList.replaceChildren();
    for (const { code, name } of customDnshScopes()) {
      const entry = document.createElement('li');
      entry.className = 'flex flex-wrap items-center gap-3 text-sm';
      entry.append(name);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'rounded-lg border border-rose-200 px-2 py-1 text-sm font-bold text-rose-700';
      button.textContent = 'Hapus';
      button.setAttribute('aria-label', 'Hapus cakupan ' + name);
      button.disabled = isReadOnlyRole();
      button.addEventListener('click', () => {
        if (isReadOnlyRole()) return;
        if (sectorCriteriaList.some(row => savedDnshScope(row, masterDnshList) === code)) {
          showToast('Cakupan masih dipakai pada kriteria. Ubah cakupan kriteria tersebut sebelum menghapusnya.', 'info');
          return;
        }
        if (!window.confirm('Hapus cakupan “' + name + '” beserta seluruh aturan DNSH di dalamnya?')) return;
        masterDnshList = masterDnshList.filter(rule => rule.scope !== code);
        localStorage.setItem(dnshScopeStorageKey, JSON.stringify(customDnshScopes().filter(scope => scope.code !== code)));
        publishCatalog();
        renderDnshCards();
        showToast('Cakupan DNSH dihapus.', 'success');
      });
      entry.append(button);
      scopeList.append(entry);
    }
  }
  const showDnshCards = renderDnshCards;
  renderDnshCards = function () {
    renderScopeControls();
    showDnshCards();
  };
  scopeForm.addEventListener('submit', event => {
    event.preventDefault();
    if (isReadOnlyRole()) return;
    const name = scopeInput.value.trim().replace(/\s+/g, ' ');
    if (!name || [...dnshScopeChoices(masterDnshList).values()].some(value => value.toLowerCase() === name.toLowerCase())) {
      showToast('Masukkan nama cakupan yang belum digunakan.', 'info');
      return;
    }
    const code = 'CUSTOM_' + uid();
    localStorage.setItem(dnshScopeStorageKey, JSON.stringify([...customDnshScopes(), { code, name }]));
    scopeForm.reset();
    setDnshScopeFilter(code);
    document.getElementById('editorDnshScopeSelect').value = code;
    showToast('Cakupan DNSH ditambahkan.', 'success');
  });
  const sectorSelect = document.getElementById('formSektorSelect');
  const kbliInput = document.getElementById('formKbliInput');
  const definition = document.getElementById('formKbliDefinition');
  const dialog = document.getElementById('addSectorDialog');
  const sectorName = document.getElementById('newSectorName');
  const extraSectorKey = 'tkbi_additional_sectors';
  const savedNames = parse(extraSectorKey, []);
  const additionalSectors = Array.isArray(savedNames) ? savedNames : [];
  const normalized = name => name.trim().replace(/\s+/g, ' ');
  const sameSector = (a, b) => normalized(a).toLowerCase() === normalized(b).toLowerCase();
  function includeSector(name) {
    if (![...sectorSelect.options].some(option => sameSector(option.value, name))) {
      sectorSelect.add(new Option(name, name));
    }
  }
  additionalSectors.forEach(includeSector);
  sectorCriteriaList.forEach(row => includeSector(row.sektor));
  document.querySelectorAll('[data-add-sector]').forEach(button => {
    button.addEventListener('click', () => {
      if (isReadOnlyRole()) return;
      sectorName.value = '';
      sectorName.setCustomValidity('');
      dialog.showModal();
    });
  });
  sectorName.addEventListener('input', () => sectorName.setCustomValidity(''));
  document.getElementById('cancelAddSector').addEventListener('click', () => dialog.close());
  document.getElementById('addSectorForm').addEventListener('submit', event => {
    event.preventDefault();
    const name = normalized(sectorName.value);
    if (!name || [...sectorSelect.options].some(option => sameSector(option.value, name))) {
      sectorName.setCustomValidity(name ? 'Nama sektor ini sudah tersedia.' : 'Masukkan nama sektor.');
      sectorName.reportValidity();
      return;
    }
    localStorage.setItem(extraSectorKey, JSON.stringify([...additionalSectors, name]));
    additionalSectors.push(name);
    includeSector(name);
    if (!document.getElementById('sectorListSubView').classList.contains('is-hidden')) openSectorForm('ADD');
    sectorSelect.value = name;
    handleFormSectorChange();
    dialog.close();
    kbliInput.focus();
  });
  const matchesSubsector = (row, sector, code) => row.sektor === sector && row.kbli === code;
  let definitionKey;
  function loadDefinition() {
    const sector = sectorSelect.value;
    const code = kbliCodes(kbliInput.value).join(', ');
    const key = JSON.stringify([sector, code]);
    if (definitionKey === key) return;
    definitionKey = key;
    const related = [activeRecord, ...sectorCriteriaList].find(row =>
      row && matchesSubsector(row, sector, code) && row.definition);
    definition.value = related?.definition || (activeRecord?.sektor === sector ? activeRecord.definition || '' : '');
  }
  const changeSector = handleFormSectorChange;
  handleFormSectorChange = function () {
    changeSector();
    renderSectorForm();
  };
  kbliInput.addEventListener('input', () => {
    sectorFormState.kbli = kbliInput.value;
    loadDefinition();
  });
  const openDetail = openSectorDetailModal;
  openSectorDetailModal = function (id) {
    openDetail(id);
    const value = sectorCriteriaList.find(row => row.id === id)?.definition;
    if (!value) return;
    const block = document.createElement('section');
    block.className = 'rounded-xl border border-slate-200 p-3';
    const heading = document.createElement('h4');
    heading.className = 'font-bold text-[#006072]';
    heading.textContent = 'Definisi Subsektor / KBLI';
    const body = document.createElement('p');
    body.className = 'mt-1 whitespace-pre-wrap text-sm';
    body.textContent = value;
    block.append(heading, body);
    document.getElementById('viewModalBody').prepend(block);
  };
  const oldOpen = openSectorForm;
  let activeRecord;
  openSectorForm = function (mode, id) {
    definitionKey = undefined;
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
      sectorFormState.dnshScope = savedDnshScope(activeRecord, masterDnshList);
    }
    oldRender();
    loadDefinition();
    const transition = document.getElementById('formTransitionBuilder');
    const tsc = sectorFormState.method === 'TSC';
    transition.hidden = !tsc;
    if (tsc) renderTscBuilder(document.getElementById('formTransitionBody'), document.getElementById('formTransitionFooter'),
      'TSC untuk EO Transisi · ' + TKBI.html(sectorFormState.eoShort), 'transitionItems');
    if (sectorFormState.method === 'Konsumtif') return;
    const links = document.createElement('div');
    links.className = 'tkbi-dnsh-links';
    const labels = ['Mitigasi Iklim', 'Adaptasi Iklim', 'Perlindungan Ekosistem', 'Transisi Ekonomi'];
    const eo = objectives[labels.indexOf(sectorFormState.eoShort)];
    const label = document.createElement('label');
    label.className = 'block text-sm font-bold';
    label.append('Cakupan DNSH untuk EO ' + dnshObjectiveTags(eo).join(', EO '));
    const select = document.createElement('select');
    select.id = 'formDnshScope';
    select.className = 'block mt-1 w-full bg-white border border-slate-300 rounded-lg px-3 py-2';
    select.add(new Option('Pilih cakupan DNSH', ''));
    for (const [code, name] of dnshScopeChoices(masterDnshList)) select.add(new Option(name, code));
    select.value = sectorFormState.dnshScope;
    select.addEventListener('change', () => { sectorFormState.dnshScope = select.value; });
    label.append(select);
    links.append(label);
    document.getElementById('smartAutoLinkBox').append(links);
  };
  const save = saveSectorForm;
  saveSectorForm = function (status) {
    const codes = kbliCodes(kbliInput.value);
    const consumer = sectorFormState.method === 'Konsumtif';
    if (!codes.length || codes.some(code => !/^\d{5}$/.test(code) && !(consumer && /^KONSUMTIF-\d+$/.test(code)))) {
      showToast('Masukkan kode KBLI lima digit. Pisahkan beberapa kode dengan koma.', 'info');
      kbliInput.focus();
      return;
    }
    const subsectorDefinition = definition.value.trim();
    const rowId = sectorFormState.editingId;
    const tsc = sectorFormState.method === 'TSC';
    const transitionItems = tsc ? structuredClone(sectorFormState.transitionItems) : [];
    const dnshScope = consumer ? '' : sectorFormState.dnshScope;
    if (status === 'Aktif' && !consumer && !dnshScopeChoices(masterDnshList).has(dnshScope)) {
      showToast('Pilih cakupan DNSH sebelum mengaktifkan kriteria.', 'info');
      document.getElementById('formDnshScope')?.focus();
      return;
    }
    const overlaps = sectorCriteriaList.some(row => row.id !== rowId && row.metode === sectorFormState.method &&
      row.eoShort === sectorFormState.eoShort && kbliCodes(row.kbli).some(code => codes.includes(code)));
    if (overlaps) {
      showToast('Salah satu kode sudah digunakan pada kriteria dengan metode dan EO yang sama.', 'info');
      kbliInput.focus();
      return;
    }
    kbliInput.value = codes.join(', ');
    if (status === 'Aktif' && tsc && !transitionItems.length) {
      showToast('Tambahkan kriteria EO Transisi sebelum mengaktifkan kriteria TSC.', 'info');
      return;
    }
    save(status);
    const raw = sectorCriteriaList.find(row => row.id === rowId) || sectorCriteriaList[0];
    delete raw.transitionText;
    delete raw.dnshLinks;
    Object.assign(raw, { transitionItems, dnshScope, definition: subsectorDefinition });
    renderSectorTable();
    localStorage.setItem(sectorCriteriaKey, JSON.stringify(sectorCriteriaList));
    publishCatalog();
  };
  const oldDelete = executeDelete;
  executeDelete = function () {
    oldDelete();
    localStorage.setItem(sectorCriteriaKey, JSON.stringify(sectorCriteriaList));
    publishCatalog();
  };
  const oldSubmit = submitRuleEditor;
  submitRuleEditor = function () {
    const dnshEdit = String(editorModalCtx.type).includes('DNSH');
    oldSubmit();
    if (dnshEdit) publishCatalog();
  };
})();
