'use strict';
(()=>{
 if(TKBI.user?.role!=='esg'||!TKBI.session.authenticated)return;
 const {html:h,byId:$}=TKBI,W=WorkAreas,{data,branches,matches,customers}=W;
 const headers=['ID Cabang','Nama Cabang (KC)','Nama Area','Nama Region'];
 const networkHeaders=['KODE CABANG BSI','NAMA CABANG','AREA','REGION','STATUS IZIN BSI','STATUS IZIN OJK','RO','ID KC INDUK APOLO','NAMA KC INDUK APOLO','SANDI KC INDUK'];
 const full=b=>[b.id,b.branch,b.area,b.region,b.type,b.ojk,b.roCode,b.parentId,b.parentName,b.sandi];
 const values=b=>[b.id,b.branch,b.area,b.region];
 const unique=list=>[...new Set(list)].sort();
 const count=list=>new Set(list).size;
 const opts=(items,value)=>items.map(([v,n])=>'<option value="'+h(v)+'" '+(v===value?'selected':'')+'>'+h(n)+'</option>').join('');
 const table=(cols,rows)=>'<div class="wt"><table><thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(rows.length?'':'<p>Tidak ada data.</p>');
 const panel=$('panel_TAB_REGION');
 let page=0,tab=0;
 const missing=customers(branches);
 const detailed=data.branches.some(b=>b.type);
 const stats=list=>{
   const idx=W.index(list);
   const cross=list.filter(b=>b.parentId&&idx.get(b.parentId)?.area!==b.area).length;
   return '<div class="wr ws">'+[[count(list.map(b=>b.region)),'Region'],[count(list.map(b=>JSON.stringify([b.region,b.area]))),'Area'],[list.length,'Outlet'],[count(list.filter(b=>b.parentId).map(b=>b.parentId)),'KC induk']].map(([v,k])=>'<div><strong>'+v+'</strong>'+k+'</div>').join('')+'</div>'+
   table(['Dasar pengelompokan','Rincian outlet'],['type','ojk'].map(k=>[k==='type'?'Status izin BSI':'Status izin OJK',unique(list.map(b=>b[k])).map(t=>h(t)+' ('+list.filter(b=>b[k]===t).length+')').join(' · ')]))+
   '<p>'+cross+' outlet berbeda area dengan KC induk APOLO. Wilayah RM mengikuti area outlet.</p>';
 };
 const summary=[[count(data.branches.map(b=>b.region)),'Region'],[count(data.branches.map(b=>JSON.stringify([b.region,b.area]))),'Area'],[branches.size,'Outlet'],[missing.size,'CIF belum terpetakan']];
 panel.innerHTML=`<article><div class="wr"><div style="flex:1"><h2>Master Data Jaringan</h2><p>Kelola region, area, dan cabang untuk menentukan nasabah kelolaan RM.</p></div>
 <button id="wTemplate">Templat Ringkas</button><button id="wUpload" class="wf">↑ Unggah Excel DAS/CFA</button><input type="file" accept=".xlsx" id="wFile" hidden></div>
 <div class="wr ws">${summary.map(([v,k])=>'<div><strong>'+v+'</strong>'+k+'</div>').join('')}</div>
 <p>Unggah file .xlsx DAS/CFA langsung (maks. 20 MB). Sistem membaca DATA JARINGAN dan memeriksa total outlet di REKAP JARINGAN bila tersedia. Format ringkas empat kolom tetap didukung.</p>
 <p><b>Sumber aktif</b> ${h(data.sourceFile||'Data contoh atau unggahan sebelumnya')} ${data.appliedAt?' · '+h(data.appliedAt)+' WIB':''}</p>
 <details><summary>Kolom dan cakupan impor</summary><p>Kode Cabang BSI menjadi ID outlet. Region dan area mengikuti baris outlet. Baris RO dan AREA digunakan untuk validasi. ID KC induk APOLO hanya menjadi referensi. Data pegawai, alamat, ATM, CRM, KCP mobile dan KCLN dari lembar lain tidak masuk master.</p></details><p></p>
 <div id="wPreview" role="status"></div></article>
 <article><div class="wr" id="wTabs">${['Daftar Outlet','Penugasan RM','Belum Terpetakan','Riwayat Perubahan','Rekap Jaringan','Pemetaan Demo'].map((s,i)=>'<button data-tab="'+i+'">'+s+'</button>').join('')}</div>
 <div id="wFilters" class="wr"><input id="wSearch" placeholder="Cari ID atau nama cabang" aria-label="Cari cabang"><select id="wRegion" aria-label="Region"><option value="">Semua Region</option>${opts(unique(data.branches.map(b=>b.region)).map(n=>[n,n]))}</select><select id="wArea" aria-label="Area"></select><select id="wType" aria-label="Jenis kantor" ${detailed?'':'hidden'}><option value="">Semua Status BSI</option>${opts(unique(data.branches.map(b=>b.type).filter(Boolean)).map(t=>[t,t]))}</select>
 <select id="wCross" aria-label="Relasi KC induk" ${detailed?'':'hidden'}><option value="">Semua relasi</option><option value="beda">Beda area dengan induk</option><option value="status">Beda status izin</option></select><button id="wDownload">Unduh Data Aktif</button></div>
 <div id="wList"></div><div id="wEdit"></div></article>`;
 function areas(){
  $('wArea').innerHTML='<option value="">Semua Area</option>'+opts(unique(data.branches.filter(b=>!$('wRegion').value||b.region===$('wRegion').value).map(b=>b.area)).map(n=>[n,n]));
 }
 function render(){
  $('wEdit').innerHTML='';
  $('wFilters').hidden=tab!==0;
  Array.from($('wTabs').children).forEach((b,i)=>b.className=i===tab?'wf':'');
  let cols,rows,info='';
  if(tab===0){
    const q=$('wSearch').value.toLowerCase().trim();
    cols=detailed?['Kode BSI','Nama outlet','Area','Region','Izin BSI','Izin OJK','KC induk APOLO']:headers;
    rows=data.branches.filter(b=>(!$('wRegion').value||b.region===$('wRegion').value)&&(!$('wArea').value||b.area===$('wArea').value)&&(!$('wType').value||b.type===$('wType').value)&&(!$('wCross').value||($('wCross').value==='beda'?branches.get(b.parentId)?.area!==b.area:b.type!==b.ojk))&&[b.id,b.branch,b.parentId,b.parentName].join(' ').toLowerCase().includes(q)).map(b=>(detailed?[...values(b),b.type,b.ojk,b.parentId+' — '+b.parentName]:values(b)).map(h));
  }else if(tab===1){
    info='Pilih wilayah untuk setiap akun demo. RM hanya melihat CIF sesuai grup dan wilayah tugasnya. Wholesale tetap mengikuti grup.';
    cols=['Akun RM','Grup','Region','Area','Cabang','CIF','Aksi'];
    rows=data.assignments.map((a,i)=>[h(a.email),a.group,h(a.region||'Nonaktif'),h(a.area||'—'),h(a.branchId?(branches.get(a.branchId)?.branch||a.branchId):'—'),customers(branches,a).size,'<button data-edit="'+i+'">Ubah</button>'].map((v,k)=>k===2&&a.region&&!data.branches.some(b=>matches(a,b))?'<b style="color:#ac3f12">Perlu dipetakan ulang</b>':v));
  }else if(tab===2){
    info='Untuk nasabah simulasi, buka Pemetaan Demo lalu sesuaikan Penugasan RM. Untuk data dari sistem bank, periksa Kode Cabang BSI pada sumber nasabah.';
    cols=['CIF','Nasabah','Grup','ID Cabang'];
    rows=[...new Map([...W.loans.values()].filter(d=>!branches.has(d.branchId)).map(d=>[d.customerCif,[d.customerCif,d.name,d.group,d.branchId||'Kosong'].map(h)])).values()];
  }else if(tab===4){
    cols=['Region','Area','KC','KCP','KFO Gadai','KFO Mikro','KFF','Total outlet'];
    rows=unique(data.branches.map(b=>b.region)).map(region=>{
      const list=data.branches.filter(b=>b.region===region);
      return [h(region),count(list.map(b=>b.area)),...['KC','KCP','KFO GADAI','KFO MIKRO','KFF'].map(t=>detailed?list.filter(b=>b.type===t).length:'—'),list.length];
    });
    info=detailed?'Rincian berdasarkan status izin BSI. Klik nama region untuk melihat daftar outlet.':'Format ringkas tidak memuat jenis kantor.';
    rows.forEach(r=>r[0]='<button data-region="'+r[0]+'">'+r[0]+'</button>');
  }else if(tab===5){
    info='Khusus simulasi. Hubungkan kode contoh ke outlet pilihan, kemudian atur Penugasan RM. Perubahan ini tidak mengubah file DAS/CFA.';
    cols=['ID contoh','Cabang contoh','CIF','Outlet simulasi','Aksi'];
    rows=W.sample.map((b,i)=>{
      const outlet=branches.get(data.aliases?.[b.id]||b.id);
      return [b.id,b.branch,new Set([...W.loans.values()].filter(d=>d.demoId===b.id).map(d=>d.customerCif)).size,h(outlet?outlet.id+' — '+outlet.branch:'Belum dipetakan'),'<button data-demo="'+i+'">Atur</button>'];
    });
  }else{
    cols=['Waktu (WIB)','Pengelola','Perubahan','Rincian'];
    rows=data.history.map(r=>r.map(h));
  }
  const perPage=tab===4?Math.max(1,rows.length):20;
  $('wList').innerHTML=(tab===4&&detailed?stats(data.branches):'')+(info?'<p>'+info+'</p>':'')+table(cols,rows.slice(page*perPage,(page+1)*perPage))+'<div class="wr"><span style="flex:1">'+rows.length+' data</span>'+(page?'<button data-go="-1">← Sebelumnya</button>':'')+(rows.length>(page+1)*perPage?'<button data-go="1">Berikutnya →</button>':'')+'</div>';
 }
 function save(update,action,detail){
  const next={...data,...update,history:[[new Date().toLocaleString('id-ID',{timeZone:'Asia/Jakarta'}),TKBI.user.name,action,detail],...data.history]};
  try{localStorage.setItem(W.key,JSON.stringify(next))}catch{alert('Penyimpanan gagal. Data aktif belum berubah.');return}
  history.replaceState(null,'','#jaringan-'+tab);
  location.reload();
 }
 function edit(i){
  const a=data.assignments[i],d=depthFor(a.group),draft={...a};
  const box=$('wEdit');
  function form(){
   const list=data.branches.filter(b=>b.region===draft.region);
   const field=(key,label,options,empty)=>'<label>'+label+'<select data-field="'+key+'"><option value="">'+empty+'</option>'+opts(options,draft[key])+'</select></label>';
   box.innerHTML='<h3>Penugasan '+h(a.email)+'</h3><div class="wr">'+
    field('region','Region',unique(data.branches.map(b=>b.region)).map(n=>[n,n]),'Nonaktifkan akses')+
    (d>=2?field('area','Area',unique(list.map(b=>b.area)).map(n=>[n,n]),'Pilih area'):'')+
    (d===3?field('branchId','Cabang',list.filter(b=>b.area===draft.area).map(b=>[b.id,b.id+' · '+b.branch]),'Pilih cabang'):'')+
    '<button id="wCancel">Batal</button><button id="wSave" class="wf">Simpan Penugasan</button></div>';
   box.querySelectorAll('select').forEach(el=>{
    draft[el.dataset.field]=el.value;
    el.onchange=()=>{draft[el.dataset.field]=el.value;if(el.dataset.field==='region')draft.area='';if(el.dataset.field!=='branchId')draft.branchId='';form()};
   });
   $('wCancel').onclick=()=>box.innerHTML='';
   const valid=!draft.region||((d<2||draft.area)&&(d<3||draft.branchId));
   $('wSave').disabled=!valid;
   if(valid)box.insertAdjacentHTML('beforeend','<p>'+customers(branches,draft).size+' CIF akan terlihat oleh akun ini.</p>');
   $('wSave').onclick=()=>{
    const label=x=>[x.region,x.area,x.branchId].filter(Boolean).join(' / ')||'Nonaktif';
    if(valid&&confirm('Simpan penugasan '+a.group+' untuk '+label(draft)+'?'))save({assignments:data.assignments.map((r,j)=>j===i?draft:r)},a.email,label(a)+' → '+label(draft));
   };
  }
  form();box.scrollIntoView({block:'nearest'});
 }
 $('wTabs').onclick=e=>{if(e.target.dataset.tab!=null){tab=+e.target.dataset.tab;history.replaceState(null,'','#jaringan-'+tab);page=0;render()}};
 $('wList').onclick=e=>{
  const {region,demo}=e.target.dataset;
  if(region){$('wTabs').children[0].click();$('wRegion').value=region;$('wSearch').value=$('wType').value=$('wCross').value='';areas();render();return}
  if(demo!=null){
    const b=W.sample[+demo],box=$('wEdit');
    box.innerHTML='<h3>'+b.id+' — '+b.branch+'</h3><div class="wr"><input type="search" id="aliasFind" placeholder="Cari kode atau nama outlet"><select id="aliasTarget" aria-label="Outlet demo"></select><button id="aliasSave" class="wf">Simpan Pemetaan</button><button id="aliasCancel">Batal</button></div>';
    const fill=()=>{
      const q=$('aliasFind').value.trim().toLowerCase();
      $('aliasTarget').innerHTML='<option value="">Gunakan ID contoh asli</option>'+opts(data.branches.filter(x=>[x.id,x.branch,x.area,x.region].join(' ').toLowerCase().includes(q)).map(x=>[x.id,x.id+' — '+x.branch+' / '+x.area]),data.aliases?.[b.id]);
    };
    $('aliasFind').oninput=fill;fill();
    $('aliasCancel').onclick=()=>box.innerHTML='';
    $('aliasSave').onclick=()=>{
      const aliases={...data.aliases},code=$('aliasTarget').value;
      if(code)aliases[b.id]=code;else delete aliases[b.id];
      if(confirm('Terapkan untuk seluruh CIF demo dengan kode '+b.id+'?'))save({aliases},'Pemetaan demo',b.id+' → '+(code||b.id));
    };
    box.scrollIntoView({block:'nearest'});return;
  }
  const {go,edit:i}=e.target.dataset;if(go){page+=+go;render()}if(i!=null)edit(+i)};
 $('wFilters').oninput=e=>{if(e.target.id==='wRegion')areas();page=0;render()};
 const download=(rows,name)=>downloadFile(xlsx([headers,...rows.map(values)],[],'Wilayah'),name+'.xlsx');
 $('wTemplate').onclick=()=>download(W.sample,'Templat_Wilayah_Contoh');
 $('wDownload').onclick=()=>{
   if(!detailed)return download(data.branches,'Wilayah_Aktif');
   const lines=[networkHeaders],regions=new Set(),areas=new Set();
   for(const b of data.branches){
     if(!regions.has(b.regionId)){lines.push([b.regionId,b.region,'',b.region,'RO','RO',b.roCode]);regions.add(b.regionId)}
     if(!areas.has(b.areaId)){lines.push([b.areaId,b.area,'',b.region,'AREA','AREA',b.roCode]);areas.add(b.areaId)}
     lines.push(full(b));
   }
   downloadFile(xlsx(lines,[],'DATA JARINGAN'),'Master_Jaringan_Aktif.xlsx');
 };
 $('wUpload').onclick=()=>$('wFile').click();
 areas();
 const title=$('headerPageTitle'),criteriaTitle=title.textContent.trim(),originalTitle=document.title;
 const crumb=$('breadcrumbCurrent'),criteriaCrumb=crumb.cloneNode(false);
 criteriaCrumb.id='networkBreadcrumb';
 criteriaCrumb.textContent='Master Data Jaringan';
 crumb.after(criteriaCrumb);
 function showMaster(){
  const match=/^#(?:jaringan|wilayah)(?:-([0-5]))?$/.exec(location.hash);
  const network=Boolean(match);
  $('criteriaContent').hidden=network;
  panel.hidden=!network;
  crumb.hidden=network;
  criteriaCrumb.hidden=!network;
  title.textContent=network?'Master Data Jaringan':criteriaTitle;
  document.title=network?'TKBI Assessment — Master Data Jaringan':originalTitle;
  $('masterCriteriaLink').removeAttribute('aria-current');
  $('masterNetworkLink').removeAttribute('aria-current');
  $(network?'masterNetworkLink':'masterCriteriaLink').setAttribute('aria-current','page');
  if(match?.[1] && tab!==Number(match[1])){tab=Number(match[1]);page=0;render()}
 }
 window.addEventListener('hashchange',showMaster);
 showMaster();
 render();
 // Read only the XML parts required for the four-column template.
 async function readWorkbook(file){
  if(file.size>20000000||!file.name.toLowerCase().endsWith('.xlsx'))throw Error('Gunakan file .xlsx maksimal 20 MB.');
  const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer),decoder=new TextDecoder();
  const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true);
  let end=bytes.length-22;
  while(end>=0&&u32(end)!==0x06054b50)end--;
  if(end<0)throw Error('Format Excel tidak dikenali.');
  const entries=new Map();
  for(let n=u16(end+10),p=u32(end+16);n--;){
    if(u32(p)!==0x02014b50)throw Error('Struktur file tidak valid.');
    const name=decoder.decode(bytes.slice(p+46,p+46+u16(p+28)));
    entries.set(name,p);p+=46+u16(p+28)+u16(p+30)+u16(p+32);
  }
  const all=(node,tag)=>Array.from(node.getElementsByTagNameNS('*',tag));
  async function xml(path){
   const p=entries.get(path);
   if(p==null||u32(p+24)>12000000)throw Error('Lembar Excel tidak tersedia atau terlalu besar.');
   const l=u32(p+42),start=l+30+u16(l+26)+u16(l+28);
   let stream=new Blob([bytes.slice(start,start+u32(p+20))]).stream();
   if(u16(p+10)===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
   const reader=stream.getReader(),parts=[];
   let total=0;
   while(true){const {value,done}=await reader.read();if(done)break;total+=value.length;if(total>12000000){reader.cancel();throw Error('Isi file terlalu besar.')}parts.push(value)}
   const doc=new DOMParser().parseFromString(await new Blob(parts).text(),'application/xml');
   if(doc.querySelector('parsererror'))throw Error('Data Excel rusak.');
   return doc;
  }
  const sheets=all(await xml('xl/workbook.xml'),'sheet');
  const rels=all(await xml('xl/_rels/workbook.xml.rels'),'Relationship');
  const named=name=>sheets.find(s=>s.getAttribute('name').trim().toUpperCase()===name);
  async function getSheet(s){
    const target=rels.find(r=>r.getAttribute('Id')===s.getAttribute('r:id')).getAttribute('Target');
    return xml(target.startsWith('/')?target.slice(1):'xl/'+target);
  }
  const text=node=>all(node,'t').map(t=>t.textContent).join('');
  const strings=entries.has('xl/sharedStrings.xml')?all(await xml('xl/sharedStrings.xml'),'si').map(text):[];
  const value=c=>{
    const raw=all(c,'v')[0]?.textContent||'',type=c.getAttribute('t');
    return (type==='inlineStr'?text(c):type==='s'&&raw?strings[+raw]:raw)?.trim()||'';
  };
  const main=named('DATA JARINGAN'),sheet=await getSheet(main||sheets[0]);
  if(main){
    const normalized=x=>x.trim().replace(/\s+/g,' ').toUpperCase();
    const cells=row=>all(row,'c').map((c,i)=>[(c.getAttribute('r')||String.fromCharCode(65+i)).replace(/[0-9]/g,''),c]);
    const errors=[],result=[],regions=new Map(),areas=new Map(),known=new Set();
    let fields,positions=[];
    const code=x=>normalized(x).padStart(2,'0');
    for(const row of all(sheet,'row')){
      const line=row.getAttribute('r'),pairs=cells(row);
      if(!fields){
        const cols=new Map(pairs.map(([k,c])=>[normalized(value(c)),k]));
        if(!cols.has(networkHeaders[0]))continue;
        const missing=networkHeaders.filter(n=>!cols.has(n));
        if(missing.length)throw Error('Kolom tidak ditemukan di DATA JARINGAN: '+missing.join(', '));
        fields=networkHeaders.map(n=>cols.get(n));
        continue;
      }
      const map=new Map(pairs),source=fields.map(k=>map.get(k));
      const [rawId,branch,area,region,type,ojk,ro,rawParent,parentName,sandi]=source.map(c=>c?value(c):'');
      if(!rawId&&!branch&&!type&&!region&&!ojk)continue;
      const id=normalized(rawId),parentId=normalized(rawParent),roCode=code(ro);
      const fail=msg=>errors.push([line,h(id),msg]);
      if(source.some(c=>c?.getAttribute('t')==='e')){fail('Kesalahan nilai Excel');continue}
      if(!id||!branch||!region||!ro||!type||!ojk){fail('Identitas kantor tidak lengkap');continue}
      if(!/^[A-Z0-9._-]+$/.test(id)||known.has(id)){fail('Kode tidak valid atau ganda');continue}
      known.add(id);
      if(type==='RO'){
        if(regions.has(region)||[...regions.values()].some(x=>x.idCode===roCode))fail('Region atau nomor RO ganda');
        regions.set(region,{idCode:roCode,id});continue;
      }
      if(type==='AREA'){
        const k=JSON.stringify([region,branch]);
        if(areas.has(k))fail('Area ganda');
        areas.set(k,{id,roCode});continue;
      }
      if(!['KC','KCP','KFF','KFO GADAI','KFO MIKRO'].includes(type)){fail('Jenis kantor belum dikenali');continue}
      if(!area||!parentId||!parentName||!sandi){fail('Area atau KC induk tidak lengkap');continue}
      if([branch,area,region,parentName,ojk,roCode,sandi].some(v=>v.length>150||/[<>]/.test(v))){fail('Format data kantor tidak valid');continue}
      result.push({id,branch,area,region,type,ojk,roCode,parentId,parentName,sandi});positions.push(line);
    }
    if(!fields||!result.length)throw Error('Data outlet tidak ditemukan di lembar DATA JARINGAN.');
    const index=new Map(result.map(b=>[b.id,b]));
    result.forEach((b,i)=>{
      const ro=regions.get(b.region),area=areas.get(JSON.stringify([b.region,b.area])),kc=index.get(b.parentId);
      const fail=msg=>errors.push([positions[i],h(b.id),msg]);
      if(!ro||ro.idCode!==b.roCode)fail('Kode dan nama RO tidak cocok');
      if(!area||area.roCode!==b.roCode)fail('Area tidak ditemukan di region ini');
      if(kc?.type!=='KC'||kc.branch!==b.parentName)fail('Periksa ID dan nama KC induk APOLO');
      b.regionId=ro?.id;b.areaId=area?.id;
    });
    let recap=null;
    const ref=named('REKAP JARINGAN');
    if(ref){
      for(const row of all(await getSheet(ref),'row')){
        const pair=new Map(cells(row));
        if(pair.has('C')&&normalized(value(pair.get('C')))==='TOTAL OUTLET'&&pair.has('G')){
          const v=value(pair.get('G'));if(/^\d+$/.test(v))recap=Number(v);
          break;
        }
      }
    }
    if(recap!==null&&recap!==result.length)errors.push(['Rekap','—','Total outlet '+recap+' berbeda dengan '+result.length+' baris yang terbaca.']);
    return {result,errors,recap,source:'DAS/CFA'};
  }
  const rows=[];
  for(const row of all(sheet,'row')){
    const v=['','','',''],line=row.getAttribute('r')||rows.length+1;
    all(row,'c').forEach((c,i)=>{
      const ref=c.getAttribute('r'),k=ref?['A','B','C','D'].indexOf(ref.replace(/[0-9]/g,'')):i;
      const type=c.getAttribute('t'),raw=all(c,'v')[0]?.textContent||'';
      const val=(type==='inlineStr'?text(c):type==='s'?strings[+raw]:raw)?.trim();
      if(all(c,'f').length||type==='e')throw Error('Baris '+line+' memuat rumus atau kesalahan. Gunakan nilai biasa.');
      if(!val)return;
      if(k<0||k>3)throw Error('Baris '+line+' melebihi empat kolom templat.');
      v[k]=val;
    });
    if(v.some(Boolean))rows.push({line,v});
  }
  const titles=rows.shift()?.v;
  if(!titles||!titles.every((v,i)=>[['idcabang','nomorid','id','kodecabang','noid'],['namacabangkc','namacabang','kc','cabang'],['namaarea','area'],['namaregion','region']][i].includes(v.toLowerCase().replace(/[^a-z]/g,''))))throw Error('Urutan kolom harus sesuai templat. Gunakan ID Cabang, Nama Cabang (KC), Nama Area, Nama Region.');
  if(!rows.length)throw Error('Belum ada data cabang.');
  const seen=new Set(),errors=[],names=new Set();
  const result=rows.map(({line,v})=>{
    const [id,branch,area,region]=v;
    const key=JSON.stringify(v.slice(1)).toLowerCase();
    const issue=v.includes('')?'Kolom wajib kosong':v.some(s=>s.length>120||/[<>]/.test(s))?'Teks tidak valid':!/^[a-z0-9._-]+$/i.test(id)?'Format ID tidak valid':seen.has(id.toLowerCase())?'ID ganda':names.has(key)?'Nama cabang ganda di area yang sama':'';
    if(issue)errors.push([line,h(id),issue]);
    seen.add(id.toLowerCase());names.add(key);
    return {id,branch,area,region};
  });
  return {result,errors};
 }
 $('wFile').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  e.target.value='';$('wUpload').disabled=true;
  const out=$('wPreview');out.innerHTML='Memeriksa data…';
  try{
    const {result,errors,recap,source}=await readWorkbook(file);
    if(errors.length){out.innerHTML='<h3>'+errors.length+' baris bermasalah • Data aktif belum berubah</h3>'+table(['Baris','ID','Masalah'],errors.slice(0,20));return}
    const next=W.index(result);
    const changes=result.map(b=>[...values(b).map(h),!branches.has(b.id)?'Baru':JSON.stringify(full(b))===JSON.stringify(full(branches.get(b.id)))?'Tetap':'Berubah']);
    for(const b of branches.values())if(!next.has(b.id))changes.push([...values(b).map(h),'Dihapus']);
    const detail=['Baru','Berubah','Dihapus','Tetap'].map(k=>k+' '+changes.filter(r=>r[4]===k).length).join(' · ');
    const affected=data.assignments.filter(a=>a.region&&!result.some(b=>matches(a,b)));
    const impact=data.assignments.map(a=>a.group+' '+customers(branches,a).size+' → '+customers(next,a).size).join('  ·  ');
    out.innerHTML='<h3>Pratinjau '+h(file.name)+'</h3>'+(source?stats(result)+'<p>'+(recap===null?'Rekap tidak tersedia untuk dicocokkan.':'Sesuai REKAP JARINGAN · '+recap+' outlet.')+'</p>':'<p>Format ringkas empat kolom. Informasi tambahan kantor tidak disertakan.</p>')+'<p>'+detail+'</p><p>CIF per akun sebelum dan sesudah unggahan<br>'+impact+'</p>'+table(['Kode BSI','Nama outlet','Area','Region','Status'],changes.sort((a,b)=>Number(a[4]==='Tetap')-Number(b[4]==='Tetap')))+
     '<p><b>File ini akan mengganti seluruh master.</b> '+customers(next).size+' CIF belum terpetakan. '+affected.length+' akun perlu dipetakan ulang '+affected.map(a=>a.group).join(', ')+'.</p>'+(customers(next).size?'<p>Untuk data simulasi, buka Pemetaan Demo setelah impor, lalu sesuaikan Penugasan RM.</p>':'')+'<div class="wr"><button id="wAbort">Batal</button><button class="wf" id="wApply">Terapkan Master</button></div>';
    $('wAbort').onclick=()=>out.innerHTML='';
    $('wApply').onclick=()=>{if(confirm('Ganti seluruh master dengan '+result.length+' outlet? Perubahan langsung berlaku untuk RM.')){tab=0;save({branches:result,sourceFile:file.name,appliedAt:TKBI.now()},file.name,detail)}};
  }catch(err){out.textContent='Unggahan ditolak. '+(err.constructor===Error?err.message:'Periksa file dan gunakan templat .xlsx.')+' Master aktif tetap sama.'}
  finally{$('wUpload').disabled=false}
 };
})();
