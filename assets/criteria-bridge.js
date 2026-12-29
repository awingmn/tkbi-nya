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
        drawCatalog();publishCatalog();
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
  const $=TKBI.byId;
  const sectorItems=sectorCatalog();
  const methods=['TSC','SDT','Konsumtif'];
  const boxes=methods.map((m,i)=>$('sectorMethod'+i));
  let editing,inline,view='TSC',fromCriteria=false;
  const manager=$('sectorManager');
  function manage(form){
    fromCriteria=form;
    view=form?sectorFormState.method:'TSC';
    drawCatalog();manager.showModal();
  }
  $('openSectors').onclick=()=>manage(false);
  $('inlineManage').onclick=()=>manage(true);
  $('sectorDone').onclick=()=>manager.close();
  $('sectorTabs').onclick=e=>{if(methods.includes(e.target.dataset.method)){view=e.target.dataset.method;drawCatalog()}};
  manager.onclose=()=>{if(fromCriteria)renderSectorForm();fromCriteria=false};

  const linked=s=>sectorCriteriaList.filter(r=>r.sectorId===s.id);
  function drawCatalog(){
    for(const b of $('sectorTabs').children)b.setAttribute('aria-pressed',String(b.dataset.method===view));
    $('sectorCount').textContent=sectorItems.filter(s=>s.methods.includes(view)).length+' sektor · '+view;
    $('sectorNew').textContent='+ Tambah Sektor '+view;
    $('sectorRows').innerHTML=sectorItems.map((s,i)=>{
      if(!s.methods.includes(view))return '';
      const count=linked(s).length;
      return '<div class="ce-row" style="border-top:1px solid #c5e3e0;padding-top:10px">'+
        '<div style="flex:1 1 240px;overflow-wrap:anywhere"><b>'+TKBI.html(s.name)+'</b><small>'+s.methods.join(' · ')+' &nbsp; | &nbsp; '+count+' kriteria</small></div>'+
        '<strong style="color:'+(s.active?'#08765c':'#ad4e08')+'">'+(s.active?'Aktif':'Nonaktif')+'</strong>'+
        '<button type="button" data-edit="'+i+'">Ubah</button><button type="button" data-toggle="'+i+'">'+(s.active?'Nonaktifkan':'Aktifkan')+'</button>'+
        '<button type="button" class="danger" data-remove="'+i+'" '+(count?'disabled style="opacity:.5;cursor:not-allowed" title="Masih digunakan oleh '+count+' kriteria"':'')+'>Hapus</button>'+'</div>';
    }).join('')||'Belum ada sektor.';
  }
  function persistCatalog(){
    localStorage.setItem(sectorCriteriaKey,JSON.stringify(sectorCriteriaList));
    localStorage.setItem(sectorMasterKey,JSON.stringify(sectorItems));
    drawCatalog();renderSectorTable();
  }
  function editSector(s,fromForm=false){
    if(isReadOnlyRole())return;
    inline=fromForm;editing=s;
    $('addSectorTitle').textContent=s?'Ubah Sektor':'Tambah Sektor · '+(inline?sectorFormState.method:view);
    sectorName.value=s?.name||'';
    sectorName.setCustomValidity('');
    boxes.forEach((box,i)=>{
      box.checked=(s?.methods||[inline?sectorFormState.method:view]).includes(methods[i]);
      box.disabled=Boolean(s&&linked(s).some(r=>r.metode===methods[i]));
    });
    $('methodNote').textContent=boxes.some(b=>b.disabled)?'Pindahkan kriteria yang terkait sebelum melepas metode yang terkunci.':'Pilih satu atau beberapa metode.';
    dialog.showModal();sectorName.focus();
  }
  $('sectorRows').onclick=e=>{
    if(isReadOnlyRole())return;
    const {edit,toggle,remove}=e.target.dataset;
    if(edit!=null)return editSector(sectorItems[edit]);
    const s=sectorItems[toggle??remove];if(!s)return;
    if(remove!=null){
      if(linked(s).length||!confirm('Hapus sektor “'+s.name+'” dari daftar?'))return;
      sectorItems.splice(+remove,1);
    }else{
      if(!confirm((s.active?'Nonaktifkan':'Aktifkan')+' sektor “'+s.name+'”? Perubahan berlaku untuk '+linked(s).length+' kriteria pada penilaian baru. Riwayat tetap tersimpan.'))return;
      s.active=!s.active;
    }
    persistCatalog();
  };
  document.querySelectorAll('[data-add-sector]').forEach(b=>b.onclick=()=>editSector(null,b.id!=='sectorNew'));
  sectorName.oninput=()=>sectorName.setCustomValidity('');
  boxes.forEach(b=>b.onchange=sectorName.oninput);
  $('cancelAddSector').onclick=()=>dialog.close();
  $('addSectorForm').onsubmit=e=>{
    e.preventDefault();
    if(isReadOnlyRole())return;
    const name=sectorName.value.trim().replace(/\s+/g,' ');
    const selected=methods.filter((_,i)=>boxes[i].checked);
    const error=!name?'Isi nama sektor.':sectorItems.some(s=>s!==editing&&cleanSector(s.name)===cleanSector(name))?'Nama sektor sudah tersedia.':
      !selected.length?'Pilih minimal satu metode.':'';
    if(error){sectorName.setCustomValidity(error);sectorName.reportValidity();return}
    const s=editing||{id:uid(),active:true,original:name};
    if(fromCriteria&&editing&&sectorFormState.sektor===editing.name)sectorFormState.sektor=selected.includes(sectorFormState.method)?name:'';
    if(!selected.includes(view))view=selected[0];
    Object.assign(s,{name,methods:selected});
    if(!editing)sectorItems.push(s);
    linked(s).forEach(r=>r.sektor=name);
    persistCatalog();dialog.close();
    if(inline&&selected.includes(sectorFormState.method)){sectorFormState.sektor=name;renderSectorForm()}
    showToast('Sektor tersimpan untuk '+selected.join(', ')+'.','success');
  };
  drawCatalog();
  const matchesSubsector = (row, sector, code) => row.sektor === sector && row.kbli === code;
  let definitionKey;
  function loadDefinition() {
    if(sectorFormState.customDefinition)return;
    const sector = sectorSelect.value;
    const code = kbliCodes(kbliInput.value).join(', ');
    const key = JSON.stringify([sectorFormState.method,sector,code]);
    if (definitionKey === key) return;
    definitionKey = key;
    const related = [activeRecord, ...sectorCriteriaList].find(row =>
      row && row.metode===sectorFormState.method && matchesSubsector(row, sector, code) && row.definition);
    definition.value = related?.definition || (activeRecord?.sektor === sector ? activeRecord.definition || '' : '');
  }

  handleFormSectorChange = function () {
    sectorFormState.sektor=sectorSelect.value;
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

  function activateBranch(i){
    const f=sectorFormState,b=f.branches[i];
    f.selected=i;
    f.tscItems=b.tscItems;
    f.transitionItems=b.transitionItems;
  }
  $('subName').oninput=e=>{sectorFormState.subsector=e.target.value;sectorFormState.customName=true};
  definition.oninput=()=>{sectorFormState.customDefinition=true};
  function drawBranches(){
    const f=sectorFormState,box=$('caseEditor'),list=f.branches;
    const tsc=f.method==='TSC',consumer=f.method==='Konsumtif';
    sectorSelect.parentElement.hidden=false;
    $('inlineNew').textContent='+ Tambah Sektor '+f.method;
    $('inlineManage').textContent='Kelola Sektor '+f.method;
    $('subName').value=f.subsector||'';
    $('subNameWrap').hidden=false;
    $('subNameWrap').style.gridColumn='1 / -1';
    $('kbliFormatHint').textContent='Masukkan kode lima digit. Pisahkan beberapa kode dengan koma.';
    kbliInput.placeholder=consumer?'Contoh: 68111':tsc?'Contoh: 35101':'Contoh: 41011';
    const current=list[f.selected];
    $('formCriteriaBuilderBody').parentElement.hidden=!!current?.na;
    $('formTransitionBuilder').hidden=!f.transitionEnabled||!!current?.na;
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
        ...(current?{}:groupFields(f)),name:'Kondisi '+(list.length+1),tscItems:current?[]:f.tscItems,transitionItems:current?[]:f.transitionItems});
      activateBranch(list.length-1);
    }
    action('+ Tambah Cabang',()=>add(false),'primary');
    if(!current)return;
    action('Salin Cabang',()=>add(true));
    action('Hapus Cabang',()=>{
      if(!confirm('Hapus cabang '+current.name+'?'+(list.length===1?' Butirnya akan menjadi kriteria tanpa cabang.':'')))return false;
      list.splice(f.selected,1);if(list.length)activateBranch(0);else Object.assign(f,groupFields(current));
    },'danger');
    box.insertAdjacentHTML('beforeend','<label class="ce-field">Nama kondisi yang dipilih<input id="caseName" maxlength="120"></label><label><input id="caseNA" type="checkbox"> Tidak berlaku (N/A) — hentikan penilaian untuk kondisi ini</label><small>Butir EO Utama dan EO Transisi di bawah hanya berlaku untuk cabang ini. Jika EO Transisi kosong, jalur transisi dari EO Utama tidak tersedia.</small>');
    $('caseName').value=current.name;
    $('caseName').oninput=e=>{current.name=e.target.value;activeBtn.textContent=current.name||'Tanpa nama'};
    $('caseNA').checked=!!current.na;
    $('caseNA').onchange=e=>{current.na=e.target.checked;renderSectorForm()};
  }
  function groupFields(source){
    return structuredClone({grouped:!!source?.grouped,sdtGroups:source?.sdtGroups||[],transitionConfig:source?.transitionConfig||{}});
  }
  function renderGroups(transition=false){
    const state=sectorFormState,branch=state.branches[state.selected],target=branch||state;
    const wrap=$(transition?'transitionGroups':'sdtEditor');
    const main=transition?$('formTransitionBuilder'):$('formCriteriaBuilderBody').parentElement;
    wrap.hidden=!!branch?.na||(transition?state.method!=='TSC'||!state.transitionEnabled:!['TSC','SDT'].includes(state.method));
    if(wrap.hidden)return;
    const f=transition?(target.transitionConfig??={}):target;
    f.sdtGroups??=[];
    main.hidden=!!f.grouped;
    const h=TKBI.html,groups=f.sdtGroups;
    const btn=(act,name,css='')=>'<button type="button" class="'+css+'" data-sg="'+act+'">'+name+'</button>';
    function connector(value,i,j){
      const between=j==null;
      const title=between?'Antara kelompok '+(i+1)+' dan '+(i+2):'Kelompok '+(i+1)+', antara butir '+(j+1)+' dan '+(j+2);
      return '<select class="sgLink" aria-label="'+title+'" data-field="'+(between?'groupOp':'operator')+'" data-i="'+i+'" '+(between?'':'data-j="'+j+'"')+'>'+['ATAU','DAN'].map(v=>'<option '+(v===value?'selected':'')+'>'+v+'</option>').join('')+'</select>';
    }
    const controls='<div class="sgHead"><b>Susunan EO '+(transition?'Transisi':'Utama')+'</b>'+btn('plain','Daftar biasa',!f.grouped?'sgOn':'')+btn('groups','Kelompok pertanyaan',f.grouped?'sgOn':'')+'</div>';
    if(!f.grouped)wrap.innerHTML=controls;
    else wrap.innerHTML=controls+'<small>Pilih penghubung di antara dua butir atau dua kelompok. Sistem menilai setiap kelompok dahulu. Pada tiap tingkat, DAN dihitung sebelum ATAU.</small><div class="sgHead" style="margin-top:10px">'+btn('example','Gunakan contoh ekonomi sirkular (simulasi)')+'</div>'+
      groups.map((g,i)=>'<div class="sgCard"><div class="sgHead"><b>Kelompok '+(i+1)+'</b>'+btn('delete:'+i,'Hapus kelompok','sgDel')+'</div>'+
       '<div class="sgHead"><input data-field="name" data-i="'+i+'" aria-label="Nama kelompok '+(i+1)+'" placeholder="Nama kelompok" maxlength="250" value="'+h(g.name)+'"></div>'+
       g.questions.map((q,j)=>{
         const field=(k,n,value,area=false)=>'<label>'+n+'<'+(area?'textarea rows="2"':'input type="text"')+' data-i="'+i+'" data-j="'+j+'" data-field="'+k+'" '+(area?'maxlength="4000">'+h(value||'')+'</textarea>':'maxlength="300" value="'+h(value||'')+'">')+'</label>';
         return '<div class="sgItem">'+field('question',String.fromCharCode(97+j)+'. Pertanyaan',q.question,true)+
          '<details '+(q.note||q.documentReference?.name?'open':'')+'><summary style="cursor:pointer;font-weight:700">Penjelasan dan dokumen wajib</summary>'+field('note','Penjelasan untuk RM (tanpa jawaban)',q.note,true)+field('doc','Nama dokumen wajib',q.documentReference?.name)+field('terms','Ketentuan dokumen',q.documentReference?.terms,true)+'</details>'+
          '<div style="text-align:right">'+btn('remove:'+i+':'+j,'Hapus butir','sgDel')+'</div></div>'+(j+1<g.questions.length?connector(pointOp(q,g),i,j):'');
       }).join('')+btn('add:'+i,'+ Tambah pertanyaan')+'</div>'+(i+1<groups.length?connector(logicOp(g.groupOp),i):'')).join('')+btn('new','+ Tambah kelompok','sgOn');
    wrap.oninput=e=>{
      const {field,i,j}=e.target.dataset;if(!field)return;
      const v=e.target.value,g=groups[i];
      if(j==null)g[field]=v;
      else if(field==='doc'||field==='terms'){
        const q=g.questions[j];q.documentReference||={name:'',terms:''};
        q.documentReference[field==='doc'?'name':'terms']=v;
      }else g.questions[j][field]=v;
    };
    wrap.onclick=e=>{
      const action=e.target.dataset.sg;if(!action)return;
      const [op,i,j]=action.split(':');
      const empty=()=>({name:'',join:'ATAU',questions:[{question:''}]});
      if(op==='groups'){
        f.grouped=true;
        if(!groups.length)groups.push(empty(),empty());
      }
      if(op==='plain')f.grouped=false;
      if(op==='example'){
        if(groups.some(g=>g.name||g.questions.some(q=>q.question||q.note||q.documentReference))&&!confirm('Ganti kelompok pada formulir ini dengan contoh ekonomi sirkular?'))return;
        f.sdtGroups=circularGroups();
      }
      if(op==='new')groups.push(empty());
      if(op==='delete'&&confirm('Hapus kelompok dan semua butirnya dari formulir?'))groups.splice(+i,1);
      if(op==='add'){
        if(groups[i].questions.length>=26)return showToast('Tambahkan kelompok baru untuk butir berikutnya.','info');
        groups[i].questions.push({question:''});
      }
      if(op==='remove'&&confirm('Hapus butir ini?'))groups[i].questions.splice(+j,1);
      renderGroups(transition);
    };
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
      Object.assign(sectorFormState,groupFields(activeRecord));

      sectorFormState.transitionEnabled=activeRecord?.transitionEnabled??(sectorFormState.method==='TSC');
      sectorFormState.transitionItems = structuredClone(activeRecord?.transitionItems ??
        (activeRecord?.transitionText || '').split('\n').filter(Boolean).map(text => ({ text, operator: 'DAN' })));
      sectorFormState.dnshScope = savedDnshScope(activeRecord, masterDnshList);
      sectorFormState.subsector=activeRecord?.subsector||'';
      sectorFormState.customName=!!activeRecord?.customName;
      sectorFormState.customDefinition=!!activeRecord?.customDefinition;
      definition.value=activeRecord?.definition||'';
      sectorFormState.branches=structuredClone(activeRecord?.branches||[]);
      sectorFormState.branchPrompt=activeRecord?.branchPrompt||'Jenis aktivitas';
      if(sectorFormState.branches.length)activateBranch(0);
    }
    const f=sectorFormState;
    const list=sectorItems.filter(s=>s.methods.includes(f.method)&&(s.active||s.id===activeRecord?.sectorId));
    if(!list.some(s=>s.name===f.sektor))f.sektor='';
    sectorSelect.replaceChildren(new Option(f.method==='TSC'?'Pilih sektor':'Tanpa sektor khusus',''),...list.map(s=>new Option(s.name+(s.active?'':' (nonaktif)'),s.name)));
    oldRender();
    loadDefinition();
    $('transitionSettings').hidden=false;
    $('enableTransition').checked=f.transitionEnabled;
    $('transitionStatus').textContent=f.transitionEnabled?'Aktif':'Nonaktif';
    $('transitionHelp').textContent=f.transitionEnabled?'Jika EO Utama tidak terpenuhi, RM akan menilai butir di bawah ini.':'Tahap ini dilewati. Butir yang pernah disimpan tetap tersedia saat diaktifkan kembali.';
    if(f.branches.length)$('transitionHelp').textContent=f.transitionEnabled?'Berlaku untuk semua cabang pada kriteria ini. Hanya cabang yang memiliki butir transisi yang akan menampilkan tahap ini.':'Tahap transisi dilewati untuk semua cabang. Butir yang sudah dibuat tetap tersimpan.';
    $('enableTransition').onchange=e=>{f.transitionEnabled=e.target.checked;renderSectorForm()};
    if(f.transitionEnabled)renderTscBuilder($('formTransitionBody'), $('formTransitionFooter'),
      'EO Transisi · '+TKBI.html(f.eoShort),'transitionItems');
    else {$('formTransitionBody').replaceChildren();$('formTransitionFooter').replaceChildren()}
    drawBranches();renderGroups();renderGroups(true);
    if (sectorFormState.method === 'Konsumtif'){
      $('smartAutoLinkBox').textContent=f.transitionEnabled?'Penilaian Konsumtif mencakup EO Utama dan EO Transisi jika diperlukan.':'Penilaian Konsumtif hanya menggunakan EO Utama.';
      return;
    }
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
    const chosen=sectorItems.find(s=>s.name===sectorSelect.value&&s.methods.includes(sectorFormState.method));
    if((sectorFormState.method==='TSC'&&!chosen)||(chosen&&!chosen.active&&status==='Aktif')){
      showToast('Pilih sektor aktif untuk kriteria ini.','info');sectorSelect.focus();return
    }
    const codes = kbliCodes(kbliInput.value);
    const consumer = sectorFormState.method === 'Konsumtif';
    if (!/^\d{5}(?:\s*,\s*\d{5})*$/.test(kbliInput.value.trim())) {
      showToast('Masukkan kode KBLI lima digit. Pisahkan beberapa kode dengan koma.', 'info');
      kbliInput.focus();
      return;
    }
    const subsectorDefinition = definition.value.trim();
    const rowId = sectorFormState.editingId;
    const tsc = sectorFormState.method === 'TSC';
    const transitionEnabled=sectorFormState.transitionEnabled===true;
    const transitionItems=structuredClone(sectorFormState.transitionItems);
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
    const names=branches.map(b=>b.name.trim().toLowerCase());
    if(branches.length&&(!branchPrompt.trim()||names.includes('')||new Set(names).size!==names.length)){
      showToast('Isi pertanyaan dan nama cabang yang berbeda.','info');return;
    }
    const active=branches.length?branches.filter(b=>!b.na):[sectorFormState];
    const checkActive=status==='Aktif';
    if(checkActive&&!active.length)return showToast('Sediakan minimal satu cabang yang berlaku.','info');
    let hasTransition=false;
    for(const part of active){
      for(const trans of [false,true]){
        if(trans&&!transitionEnabled)continue;
        const label=(part.name?part.name+' · ':'')+(trans?'EO Transisi':'EO Utama');
        const config=trans?part.transitionConfig:part;
        const list=trans?part.transitionItems:sectorFormState.method==='SDT'?part.sdtItems:part.tscItems;
        if(config?.grouped){
          const groups=config.sdtGroups||[];
          if(!groups.length||groups.some(g=>!g.name.trim()||!g.questions.length||g.questions.some(q=>!q.question?.trim()||q.documentReference?.terms?.trim()&&!q.documentReference.name?.trim())))
            return showToast(label+' — Lengkapi judul, pertanyaan, dan nama dokumen jika ada ketentuan.','info');
          if(checkActive&&groups.length<2)return showToast(label+' — Tambahkan minimal dua kelompok atau pilih Daftar biasa.','info');
          if(trans)hasTransition=true;
        }else if(checkActive){
          if(!trans&&!list?.length)return showToast(label+' — Tambahkan minimal satu butir.','info');
          if(list?.some(item=>item.anyGroup&&list.filter(x=>x.anyGroup===item.anyGroup).length<2))
            return showToast(label+' — Setiap kelompok alternatif memerlukan minimal dua butir.','info');
          if(trans&&list?.length)hasTransition=true;
        }
      }
    }
    if(checkActive&&transitionEnabled&&!hasTransition)return showToast('Tambahkan minimal satu butir EO Transisi sebelum mengaktifkan kriteria.','info');
    save(status);
    const raw = sectorCriteriaList.find(row => row.id === rowId) || sectorCriteriaList[0];
    delete raw.transitionText;
    delete raw.dnshLinks;
    Object.assign(raw, { customName:!!sectorFormState.customName,customDefinition:!!sectorFormState.customDefinition,...groupFields(branches.length?null:sectorFormState),transitionEnabled,transitionItems, dnshScope, definition: subsectorDefinition,subsector:subsector.trim(),branchPrompt:branchPrompt.trim(),branches:structuredClone(branches) });
    raw.branches.forEach(b=>b.name=b.name.trim());
    const first=raw.branches.find(b=>!b.na);
    if(first){raw.tscItems=first.tscItems;raw.transitionItems=first.transitionItems}
    raw.sectorId=chosen?.id||'';raw.sektor=chosen?.name||'';
    if(!branches.length){raw.tscItems=raw.metode==='SDT'?[]:structuredClone(sectorFormState.tscItems);raw.sdtItems=raw.metode==='SDT'?structuredClone(sectorFormState.sdtItems):[]}
    renderSectorTable();
    localStorage.setItem(sectorCriteriaKey, JSON.stringify(sectorCriteriaList));
    drawCatalog();publishCatalog();
  };
  const oldDelete = executeDelete;
  executeDelete = function () {
    const previous=sectorCriteriaList.slice();
    oldDelete();
    const removed=previous.filter(r=>!sectorCriteriaList.includes(r));
    if(removed.length){
      const retired=new Set(parse('tkbi.retiredCodes',[]));
      removed.forEach(r=>kbliCodes(r.kbli).forEach(k=>retired.add(r.metode+'|'+k)));
      localStorage.setItem('tkbi.retiredCodes',JSON.stringify([...retired]));
    }
    localStorage.setItem(sectorCriteriaKey, JSON.stringify(sectorCriteriaList));
    drawCatalog();publishCatalog();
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
      if(editorModalCtx.target==='transitionItems'){
        $('ruleEditorTitle').textContent=(editorModalCtx.type.startsWith('EDIT')?'Ubah':'Tambah')+' Kriteria EO Transisi';
        $('editorMainLabel').textContent='Ketentuan EO Transisi';
      }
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
    drawCatalog();publishCatalog();
    if(c.type.includes('DNSH'))renderDnshCards();
    else if(c.type.includes('RMT'))renderRmtCards();
    else renderSocialCards();
  };
})();
