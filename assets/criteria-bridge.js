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
  masterDnshList = separateDemoDnshObjectives(Array.isArray(catalog) ? catalog : masterDnshList);
  const publishCatalog = () => TKBI.store(state => { state.dnshCatalog = masterDnshList; state.rmtCatalog=masterRmtList; state.socialCatalog=masterSocialList; });
  const scopeButtons = document.getElementById('dnshScopeFilters');
  
  const scopeEditor = document.getElementById('editorDnshScopeSelect');
  const scopeForm = document.getElementById('addDnshScopeForm');
  const scopeInput = document.getElementById('dnshScopeName');
  function renderScopeControls() {
    const choices = dnshScopeChoices(masterDnshList);
    scopeForm.querySelector('button').disabled = isReadOnlyRole();
    if (!choices.has(dnshScopeFilter)) dnshScopeFilter = 'UMUM';
    scopeButtons.replaceChildren();
    for (const [code, name] of choices) {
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
    
    for (const { code, name } of customDnshScopes()) {
      const entry = document.createElement('span');
      entry.className = 'flex flex-wrap items-center gap-3 text-sm';
      const chip=[...scopeButtons.children].find(el=>el.textContent===name);
      if(!chip)continue;
      chip.replaceWith(entry);entry.append(chip);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'rounded-lg border border-rose-200 px-2 py-1 text-sm font-bold text-rose-700';
      button.textContent = '×';button.title='Hapus cakupan '+name;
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
    scopeForm.reset();scopeForm.closest('details').open=false;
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
  sectorCriteriaList.filter(r=>r.metode==='TSC').forEach(row=>includeSector(row.sektor));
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
    const key = JSON.stringify([sectorFormState.method,sector,code]);
    if (definitionKey === key) return;
    definitionKey = key;
    const related = [activeRecord, ...sectorCriteriaList].find(row =>
      row && row.metode===sectorFormState.method && matchesSubsector(row, sector, code) && row.definition);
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
    const r=sectorCriteriaList.find(x=>x.id===id);
    if(r?.branches?.length){
      const section=document.createElement('div');
      section.className='ce-box';
      section.innerHTML='<strong>'+TKBI.html(r.branchPrompt)+'</strong>'+r.branches.map(b=>'<details><summary>'+TKBI.html(b.name)+(b.na?' (N/A)':'')+'</summary>'+(b.na?'':[['EO Utama',b.tscItems],['EO Transisi',b.transitionItems]].map(([title,items])=>!items.length?'':'<b>'+title+'</b>'+items.map((it,i)=>'<p>'+(i+1)+'. '+TKBI.html(it.text)+refLabel(it.documentReference,it.anyGroup)+'</p>').join('')).join(''))+'</details>').join('');
      const body=document.getElementById('viewModalBody');
      body.querySelector('h4')?.parentElement.replaceWith(section);
    }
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
  const $=TKBI.byId;
  function activateBranch(i){
    const f=sectorFormState,b=f.branches[i];
    f.selected=i;
    f.tscItems=b.tscItems;
    f.transitionItems=b.transitionItems;
  }
  $('subName').oninput=e=>sectorFormState.subsector=e.target.value;
  function drawBranches(){
    const f=sectorFormState,box=$('caseEditor'),list=f.branches;
    const tsc=f.method==='TSC',consumer=f.method==='Konsumtif';
    sectorSelect.parentElement.hidden=!tsc;
    $('subName').value=f.subsector||'';
    $('subNameWrap').hidden=false;
    $('subNameWrap').style.gridColumn=tsc?'1 / -1':'';
    $('subNameWrap').style.order=tsc?'1':'0';
    document.querySelector('label[for=formKbliInput]').textContent=consumer?'Kode KBLI atau kode konsumtif':'Kode KBLI';
    $('kbliFormatHint').textContent=consumer?'Gunakan KBLI lima digit atau kode internal seperti KONSUMTIF-01.':'Pisahkan beberapa kode dengan koma.';
    kbliInput.placeholder=consumer?'Contoh: KONSUMTIF-01':tsc?'Contoh: 35101':'Contoh: 41011';
    const current=list[f.selected];
    $('formCriteriaBuilderBody').parentElement.hidden=!!current?.na;
    $('formTransitionBuilder').hidden=!tsc||!!current?.na;
    box.hidden=!tsc;
    if(!tsc)return;
    box.innerHTML='<strong>Cabang kriteria</strong><small>Gunakan cabang bila satu KBLI memiliki syarat berbeda menurut jenis aktivitas. RM memilih satu kondisi sebelum mengisi penilaian.</small>';
    const buttons=document.createElement('div');buttons.className='ce-row';
    function action(text,cb,style=''){
      const btn=document.createElement('button');btn.type='button';btn.textContent=text;btn.className=style;
      btn.onclick=()=>{if(cb()!==false)renderSectorForm()};buttons.append(btn);return btn;
    }
    if(current){
      box.insertAdjacentHTML('beforeend','<label class="ce-field">Pertanyaan pilihan untuk RM<input id="casePrompt" maxlength="120"></label>');
      $('casePrompt').value=f.branchPrompt;
      $('casePrompt').oninput=e=>f.branchPrompt=e.target.value;
      list.forEach((b,i)=>action(b.name||'Tanpa nama',()=>activateBranch(i)).setAttribute('aria-pressed',String(i===f.selected)));
    }
    box.append(buttons);
    const activeBtn=buttons.querySelector('[aria-pressed=true]');
    function add(copy){
      list.push(copy?{...structuredClone(current),name:'Salinan '+current.name}:{
        name:'Kondisi '+(list.length+1),tscItems:current?[]:f.tscItems,transitionItems:current?[]:f.transitionItems});
      activateBranch(list.length-1);
    }
    action('+ Tambah Cabang',()=>add(false),'primary');
    if(!current)return;
    action('Salin Cabang',()=>add(true));
    action('Hapus Cabang',()=>{
      if(!confirm('Hapus cabang '+current.name+'?'+(list.length===1?' Butirnya akan menjadi kriteria tanpa cabang.':'')))return false;
      list.splice(f.selected,1);if(list.length)activateBranch(0);
    },'danger');
    box.insertAdjacentHTML('beforeend','<label class="ce-field">Nama kondisi yang dipilih<input id="caseName" maxlength="120"></label><label><input id="caseNA" type="checkbox"> Tidak berlaku (N/A) — hentikan penilaian untuk kondisi ini</label><small>Butir EO Utama dan EO Transisi di bawah hanya berlaku untuk cabang ini. Jika EO Transisi kosong, jalur transisi dari EO Utama tidak tersedia.</small>');
    $('caseName').value=current.name;
    $('caseName').oninput=e=>{current.name=e.target.value;activeBtn.textContent=current.name||'Tanpa nama'};
    $('caseNA').checked=!!current.na;
    $('caseNA').onchange=e=>{current.na=e.target.checked;renderSectorForm()};
  }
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
      sectorFormState.subsector=activeRecord?.subsector||'';
      sectorFormState.branches=structuredClone(activeRecord?.branches||[]);
      sectorFormState.branchPrompt=activeRecord?.branchPrompt||'Jenis aktivitas';
      if(sectorFormState.branches.length)activateBranch(0);
    }
    oldRender();
    loadDefinition();
    const transition = document.getElementById('formTransitionBuilder');
    const tsc = sectorFormState.method === 'TSC';
    transition.hidden = !tsc;
    if (tsc) renderTscBuilder(document.getElementById('formTransitionBody'), document.getElementById('formTransitionFooter'),
      'TSC untuk EO Transisi · ' + TKBI.html(sectorFormState.eoShort), 'transitionItems');
    drawBranches();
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
    if(!tsc&&!sectorFormState.subsector.trim()&&status==='Aktif'){showToast('Isi nama subsektor.','info');$('subName').focus();return}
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
    const {branches,branchPrompt,subsector}=sectorFormState;
    if(status==='Aktif'){
      const lists=branches.length?branches.filter(b=>!b.na).flatMap(b=>[b.tscItems,b.transitionItems]):[sectorFormState.tscItems,transitionItems];
      if(lists.some(list=>list.some(item=>item.anyGroup&&list.filter(x=>x.anyGroup===item.anyGroup).length<2))){
        showToast('Setiap kelompok alternatif memerlukan minimal dua butir.','info');return;
      }
    }
    const names=branches.map(b=>b.name.trim().toLowerCase());
    if(branches.length&&(!branchPrompt.trim()||names.includes('')||new Set(names).size!==names.length)){
      showToast('Isi pertanyaan dan nama cabang yang berbeda.','info');return;
    }
    if(status==='Aktif'&&branches.length&&(!branches.some(b=>!b.na)||branches.some(b=>!b.na&&!b.tscItems.length))){
      showToast('Isi EO Utama untuk seluruh cabang yang berlaku.','info');return;
    }
    if(status==='Aktif'&&!branches.length&&!(sectorFormState.method==='SDT'?sectorFormState.sdtItems:sectorFormState.tscItems).length){
      showToast('Tambahkan minimal satu butir EO Utama.','info');return;
    }
    if (status === 'Aktif' && tsc && !branches.length && !transitionItems.length) {
      showToast('Tambahkan kriteria EO Transisi sebelum mengaktifkan kriteria TSC.', 'info');
      return;
    }
    save(status);
    const raw = sectorCriteriaList.find(row => row.id === rowId) || sectorCriteriaList[0];
    delete raw.transitionText;
    delete raw.dnshLinks;
    Object.assign(raw, { transitionItems, dnshScope, definition: subsectorDefinition,subsector:subsector.trim(),branchPrompt:branchPrompt.trim(),branches:structuredClone(branches) });
    raw.branches.forEach(b=>b.name=b.name.trim());
    const first=raw.branches.find(b=>!b.na);
    if(first){raw.tscItems=first.tscItems;raw.transitionItems=first.transitionItems}
    if(!tsc)raw.sektor='';
    if(!branches.length){raw.tscItems=raw.metode==='SDT'?[]:structuredClone(sectorFormState.tscItems);raw.sdtItems=raw.metode==='SDT'?structuredClone(sectorFormState.sdtItems):[]}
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
  function groupOf(ctx){
    return (ctx.type.includes('DNSH')?masterDnshList:ctx.type.includes('SOCIAL')?masterSocialList:masterRmtList).find(g=>g.id===ctx.groupId);
  }
  function itemsOf(ctx){
    return sectorFormState[ctx.type.endsWith('_SDT')?'sdtItems':ctx.target||'tscItems'];
  }
  $('needsDoc').onchange=()=>$('docFields').hidden=!$('needsDoc').checked;
  const oldModal=openModal;
  openModal=function(id){
    if(id==='ruleEditorModal'){
      const c=editorModalCtx,edit=c.type.startsWith('EDIT'),topic=c.type.endsWith('TOPIC');
      const item=edit&&!c.groupId?itemsOf(c)[c.itemIdx]:null;
      const ref=edit?(c.groupId?groupOf(c)?.references?.[c.itemIdx]:item?.documentReference):null;
      $('itemExtras').hidden=topic;
      $('rmtStageWrap').hidden=c.type!=='ADD_RMT_TOPIC';
      $('rmtStage').value='rmtDone';
      $('orGroupWrap').hidden=!c.type.endsWith('_TSC');
      $('orGroup').value=item?.anyGroup||'';
      $('needsDoc').checked=!!ref?.name;
      $('docFields').hidden=!ref?.name;
      $('docName').value=ref?.name||'';
      $('docTerms').value=ref?.terms||'';
      if(c.type==='ADD_DNSH_TOPIC')scopeEditor.value=dnshScopeFilter;
    }
    return oldModal(id);
  };
  const oldSubmit=submitRuleEditor;
  submitRuleEditor=function(){
    const c=editorModalCtx,topic=c.type.endsWith('TOPIC'),add=c.type.startsWith('ADD');
    if(isReadOnlyRole())return;
    if(!$('editorMainTextarea').value.trim())return oldSubmit();
    const ref=!topic&&$('needsDoc').checked?{name:$('docName').value.trim(),terms:$('docTerms').value.trim()}:null;
    if(ref&&!ref.name){showToast('Isi nama dokumen wajib.','info');$('docName').focus();return}
    oldSubmit();
    if(!topic){
      if(c.groupId){
        const g=groupOf(c);
        g.references||=[];
        g.references[add?g.items.length-1:c.itemIdx]=ref;
      }else{
        const list=itemsOf(c),item=list[add?list.length-1:c.itemIdx];
        item.documentReference=ref;
        item.anyGroup=$('orGroup').value.trim();
        renderSectorForm();return;
      }
    }
    publishCatalog();
    if(c.type.includes('DNSH'))renderDnshCards();
    else if(c.type.includes('RMT'))renderRmtCards();
    else renderSocialCards();
  };
})();
