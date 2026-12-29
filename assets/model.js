'use strict';

const segments = {
  CRR: { name: 'Wholesale', groups: ['CB1', 'CB2', 'CB3'], depth: 0 },
  CMR: { name: 'Komersial', groups: ['CM1', 'CM2'], depth: 1 },
  SRG: { name: 'UMKM', groups: ['SMG', 'MBG'], depth: 2 },
  CRG: { name: 'Konsumtif', groups: ['PFG', 'MAG'], depth: 3 },
};
const riskFor = group => Object.keys(segments).find(code => segments[code].groups.includes(group));
const commercialMethod = category => /(?:^|[\s/])NON[ -]+UMKM\b/i.test(category) ? 'TSC'
  : /\bUMKM\b/i.test(category) ? 'SDT' : null;
const groups = Object.values(segments).flatMap(segment => segment.groups);
const depthFor = group => segments[riskFor(group)]?.depth ?? 0;
const labels = { business: 'Unit Bisnis', risk: 'Financing Risk', esg: 'Unit ESG' };
const demoNames = { CB1: 'Rendra Pratama', CB2: 'Andi Wijaya', CB3: 'Bima Sakti', CM1: 'Siti Aminah',
  CM2: 'Maya Putri', SMG: 'Dedi Kurniawan', MBG: 'Rizal Hidayat', PFG: 'Lina Marlina', MAG: 'Nadia Utami', CRR: 'Asyrif Malik',
  CMR: 'Fahmi Hakim', SRG: 'Nadia Utami', CRG: 'Rizky Pratama', ESG: 'Dina Maharani' };
const accounts = [...groups.filter(code => code !== 'MBG'), ...Object.keys(segments), 'ESG', 'MBG'].map((code, index) => {
  const role = groups.includes(code) ? 'business' : code === 'ESG' ? 'esg' : 'risk';
  return { code, role, name: demoNames[code], nip: 'D-' + String(index + 1).padStart(4, '0'),
    unit: labels[role] + ' / ' + code };
});
const territory = ['region', 'area', 'branch'];
const territoryLabels = { region: 'Region', area: 'Area', branch: 'Cabang' };
const outsideTkbi = 'Di Luar Cakupan TKBI';
const categories = ['Hijau', 'Transisi', 'Tidak Memenuhi Klasifikasi'];
const statusLabels = { risk: 'Menunggu verifikasi Risk', esg: 'Menunggu persetujuan ESG',
  returned: 'Dikembalikan ESG', approved: 'Disetujui ESG' };
const objectives = ['EO 1 · Mitigasi Perubahan Iklim', 'EO 2 · Adaptasi Perubahan Iklim',
  'EO 3 · Perlindungan Ekosistem dan Keanekaragaman Hayati', 'EO 4 · Ketahanan Sumber Daya dan Ekonomi Sirkular'];
const productData = {
  housing: {
    name: 'Perumahan (KPR, KBR, KRR dan asuransi hunian)',
    sector: 'Konstruksi dan Real Estate',
    codes: { '00111': 'Rumah tinggal ≤T21', '00112': 'Rumah tinggal T22–70', '00113': 'Rumah tinggal >T70',
      '00121': 'Flat/apartemen ≤T21', '00122': 'Flat/apartemen T22–70', '00123': 'Flat/apartemen >T70' },
    questions: ['Apakah rumah memiliki Persetujuan Bangunan Gedung (PBG)?',
      'Apakah bangunan memiliki Sertifikat Laik Fungsi (SLF)?',
      'Apakah bangunan atau kawasan memiliki sertifikat BGH peringkat Utama atau sertifikasi internasional tingkat lanjut untuk energi?'],
  },
  vehicle: {
    name: 'Kendaraan bermotor (pembiayaan dan asuransi)',
    sector: 'Transportasi dan Pergudangan',
    codes: { '00210': 'Mobil roda empat', '00220': 'Sepeda bermotor' },
    questions: ['Apakah kendaraan termasuk kategori M1/N1 atau kategori L?', '',
      'Apakah kendaraan bebas dari peruntukan khusus untuk mengangkut BBM fosil?'],
  },
  equipment: {
    name: 'Peralatan lainnya / PLTS atap dan energi terbarukan',
    sector: 'Energi dan Ketenagalistrikan',
    codes: { '00390': 'Peralatan lainnya' },
    questions: ['Apakah perangkat dipasang pada bangunan hunian?',
      'Apakah jenis perangkatnya PV surya, pemanas air tenaga surya, pompa panas, turbin angin, kolektor surya, penyimpanan energi, micro-CHP, atau penukar panas?',
      'Apakah dokumen pembelian atau pemasangan tersedia sebagai bukti pendukung?'],
  },
};
const groupAliases = { PFA: 'PFG', CB1G: 'CB1', CB2G: 'CB2', CB3G: 'CB3', CF1: 'PFG', CF2: 'MAG', 'PFG (CF1)': 'PFG', 'MAG (CF2)': 'MAG' };
const groupCode = code => groupAliases[code] || code;
const comparableName = name => String(name || '').trim().replace(/\s+/g, ' ').toUpperCase();
const debtors = originalDemo.debtors.map((row, index) => {
  const group = groupCode(row.group);
  const original = originalPortfolio.recap.find(item => comparableName(item.name) === comparableName(row.name));
  const depth = depthFor(group);
  const product = { '2a': 'housing', '2b': 'vehicle', '2c': 'equipment' }[row.konsumtifCat];
  return {
    id: row.cif, customerCif: row.cif, name: row.name, group, kategoriUsaha: row.kategoriUsaha, loan: original?.loan || 'LN-' + row.cif,
    region: depth >= 1 ? ['Jakarta 1', 'Jawa Barat'][index % 2] : '',
    area: depth >= 2 ? 'Area ' + (index % 3 + 1) : '',
    branch: depth >= 3 ? ['Sudirman', 'Thamrin', 'Kelapa Gading', 'Pondok Indah'][index % 4] : '',
    definition: row.definisi || '', kbliLevels: row.kbliLevels || [], kbli: row.kbliCode || '', lbut: (row.kbliCode || '').slice(0, 5), sectorLbut: row.sektor || '', sector: row.sektor || '', product: product || '',
    eo: objectives.find(eo => eo.startsWith(String(row.eoUtama).slice(0, 4))) || objectives[0],
    previous: categories.find(category => category.toUpperCase() === row.savedAssessment?.prevResult) || '',
    outstanding: original?.os || row.savedAssessment?.asset || (index + 1) * 125000000,
  };
});
for (const group of ['PFG', 'MAG']) {
  const members = debtors.filter(row => row.group === group);
  for (const product of Object.keys(productData)) {
    if (members.some(row => row.product === product)) continue;
    const source = members[0];
    const id = String(90000000 + debtors.length);
    const sample=debtors.find(x=>x.product===product);
    debtors.push({ ...source, kbli:sample.kbli,lbut:sample.lbut,definition:sample.definition,id, customerCif: id, loan: 'LN-' + id, product, sector: productData[product].sector,
      name: 'Nasabah Demo ' + group + ' · ' + productData[product].name.split(' (')[0] });
  }
}
for (const group of ['CB2', 'CB3', 'CM1', 'CM2']) {
  const source = debtors.find(row => row.group === group);
  const id = String(90000000 + debtors.length);
  debtors.push({ ...source, id, customerCif: id, loan: 'LN-' + id, name: 'Debitur Demo ' + group + ' 02',
    region: !source.region ? '' : source.region === 'Jakarta 1' ? 'Jawa Barat' : 'Jakarta 1',
    kategoriUsaha: riskFor(group) === 'CMR' ? 'UMKM' : source.kategoriUsaha,
    outstanding: 0.72 * source.outstanding });
}
// Demo CIF with five facilities across three subsectors.
const extraBangkitActivities = [];
function addDemoFacility(owner, activity) {
  const id = String(90000000 + debtors.length);
  debtors.push({ ...owner, id, loan: 'LD' + id, kbli: activity.kbli, lbut: activity.lbut,
    sectorLbut: activity.sectorLbut, definition: activity.definition, kbliLevels: activity.kbliLevels,
    eo: activity.eo, product: activity.product, previous: '', outstanding: Math.round(owner.outstanding / 3) });
}
for (const [group, sectorSourceGroup] of [['CB1', 'CB1'], ['CM1', 'CM2'], ['SMG', 'SMG'], ['PFG', 'PFG']]) {
  const members = debtors.filter(row => row.group === group);
  const owner = group === 'CB1' ? members.find(row => row.id === '50000801') : members[0];
  const others = [...new Map(debtors.filter(row => row.group === sectorSourceGroup && row.kbli !== owner.kbli)
    .map(row => [row.kbli, row])).values()];
  addDemoFacility(owner, others[0] || owner);
  if (group === 'CB1') for (const activity of [owner, others[0], others[1]]) extraBangkitActivities.push([owner, activity]);
}
for (const [owner, activity] of extraBangkitActivities) addDemoFacility(owner, activity);
// Additional fictional customers start with no submitted assessment.
for (const [index, name] of ['UD Mikro Barokah Demo', 'UD Usaha Kecil Demo', 'UD Tani Mikro Demo'].entries()) {
  const source = debtors.find(row => row.group === 'SMG' && row.id === row.customerCif);
  const id = String(94000001 + index);
  debtors.push({ ...source, id, customerCif: id, loan: 'LD' + id, name, group: 'MBG',
    kategoriUsaha: 'UMKM Mikro', outstanding: (index + 1) * 25000000 });
}
const demoCustomerGroups = {
  CB1: ['PT Tunas Pangan Demo', 'PT Panen Lestari Demo'],
  CB2: ['PT Padi Nusantara Demo', 'PT Sentra Tani Demo'],
  CB3: ['PT Ladang Maju Demo', 'PT Pangan Amanah Demo'],
  CM1: ['PT Kebun Sejahtera Demo', 'CV Tani Bersama Demo'],
  CM2: ['PT Bumi Pangan Demo', 'CV Hasil Tani Demo'],
  SMG: ['UD Mekar Tani Demo', 'UD Panen Mandiri Demo'],
  PFG: ['Alya Rumah Demo', 'Raka Hunian Demo'],
  MAG: ['Dina Kendaraan Demo', 'Arif Mobil Demo'],
  MBG: ['UD Warung Sejahtera Demo', 'UD Mikro Mandiri Demo'],
};
Object.entries(demoCustomerGroups).forEach(([group, customerNames], groupIndex) => {
  const depth = depthFor(group);
  const product = group === 'PFG' ? 'housing' : group === 'MAG' ? 'vehicle' : '';
  const codes = product ? [product,product==='housing'?'vehicle':'housing'].map(kind=>{
    const demo=debtors.find(d=>d.product===kind);
    return [demo.kbli.slice(0,5),demo.kbli.slice(8),kind];
  }) :
    [['01111', 'Pertanian Jagung'], ['01112', 'Pertanian Gandum']];

  customerNames.forEach((name, index) => {
    const customerCif = String(91000000 + groupIndex * 10 + index);
    const activities = index === 0 ? [codes[0], codes[0], codes[1]] : [codes[0]];
    activities.forEach(([code, label, product], facilityIndex) => {
      const id = facilityIndex === 0 ? customerCif : String(92000000 + groupIndex * 10 + facilityIndex);
      const sector = product ? productData[product].sector : 'Pertanian, Kehutanan, dan Perikanan (AFF)';
      debtors.push({ id, customerCif, name, group, product, sector, sectorLbut: sector,
        loan: 'LD' + id, lbut: product?Object.keys(productData[product].codes)[0]:code, kbli: code + ' - ' + label,
        kategoriUsaha: depth === 3 ? 'Perorangan' : group === 'MBG' ? 'UMKM Mikro' : group === 'SMG' || (depth === 1 && index === 1) ? 'UMKM' : 'Non UMKM',
        region: depth >= 1 ? 'Jakarta 1' : '', area: depth >= 2 ? 'Area 1' : '',
        branch: depth >= 3 ? 'Sudirman' : '', eo: objectives[product ? 0 : 1],
        definition: label, kbliLevels: [], previous: '', newDemoCustomer: true,
        outstanding: (group === 'MBG' ? 25000000 : product ? 100000000 : 450000000) * (facilityIndex + 1) });
    });
  });
});
for (const [cif, group, name] of [
  ['93000001', 'CB1', 'PT Lintas Niaga Demo'],
  ['93000002', 'SMG', 'UD Mitra Harian Demo'],
  ['93000003', 'MBG', 'UD Warung Mikro Demo'],
]) {
  const template = debtors.find(row => row.group === group && row.newDemoCustomer);
  debtors.push({ ...template, id: cif, customerCif: cif, loan: 'LD' + cif, name, tkbiApplicable: false,
    kbli: '', lbut: '', sector: '', sectorLbut: '', eo: '', definition: '', kbliLevels: [] });
}
const subsectorKey = row => JSON.stringify([row.lbut, String(row.kbli || '').split(' ')[0], row.kbliVersion || '2017', row.sector, row.product]);
const assessmentBatchKey = row => row.assessmentBatch || row.id;
const assessmentLoans = row => row.facilities?.length ? row.facilities : [row];
function allocateAssessmentEmission(emission, rows) {
  const outstanding = rows.reduce((sum, row) => sum + row.outstanding, 0);
  let remaining = Math.round(emission.financed * 100);
  let previousBalance = 0;
  return rows.map(row => {
    const nextBalance = previousBalance + row.outstanding;
    const cents = outstanding > 0 ? Math.round(emission.financed * 100 * nextBalance / outstanding) -
      Math.round(emission.financed * 100 * previousBalance / outstanding) : 0;
    previousBalance = nextBalance;
    const allocated = Math.min(remaining, cents);
    remaining -= allocated;
    return { ...emission, financed: allocated / 100 };
  });
}
function expandAssessmentFacilities(row) {
  if (!row.facilities?.length) return [row];
  return row.facilities.map(facility => ({
    ...row, ...facility, assessmentRecordId: row.id,
    emission: { ...row.emission, financed: row.outstanding > 0
      ? round(row.emission.financed * facility.outstanding / row.outstanding) : 0 },
  }));
}
const demoSectorCriterion = {
  id: 9, sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)', kbli: '01111',
  metode: 'TSC', eoUtama: 'Adaptasi Perubahan Iklim', eoShort: 'Adaptasi Iklim', status: 'Aktif', order: 9,
  tscItems: originalDemo.criteria.TSC_HIJAU.items.map(text => ({ text, operator: 'DAN' })),
  sdtItems: [], transitionItems: originalDemo.criteria.TSC_TRANSISI.items.map(text => ({ text, operator: 'DAN' })),
};
const sectorCriteriaKey = 'tkbi_sector_criteria';
// Contoh bercabang dari cuplikan KBLI 35101 yang disediakan untuk prototipe.
function powerExamples(){
  const permit={text:'Apakah pembangkit memiliki izin usaha ketenagalistrikan yang sesuai?',documentReference:{name:'IUPTLU dan/atau IUPTLS',terms:'Gunakan izin sesuai kegiatan pembangkitan yang dinilai.'}};
  const emissions='Emisi siklus hidup seluruh fasilitas pembangkit kurang dari 100 gCO₂e/kWh.';
  const bio=[emissions,{text:'Apakah keberlanjutan bioenergi telah disertifikasi sesuai ketentuan?',documentReference:{name:'Sertifikat keberlanjutan bioenergi',terms:'Sesuai ketentuan yang berlaku untuk sumber bioenergi tersebut.'}}];
  const gas='Tersedia prosedur pemantauan, pengelolaan, dan rencana darurat kebocoran metana.';
  const garden='Pasokan biomassa dari kebun energi dalam kendali dikelola secara berkelanjutan.';
  const cases=[];
  function add(name,items,license=true){
    const rules=license?[permit,...items]:items;
    cases.push({name,tscItems:rules.map(x=>({operator:'DAN',...structuredClone(typeof x==='string'?{text:x}:x)})),transitionItems:[]});
  }
  for(const src of ['Tenaga surya','Tenaga angin','Gelombang laut'])add(src,['Aktivitas telah memenuhi EO 1.']);
  add('Tenaga air',['Menggunakan sistem run-of-river.','Menggunakan waduk dengan kepadatan daya lebih dari 4 W/m². ',emissions].map(text=>({text,anyGroup:'Syarat teknis tenaga air'})));
  add('Panas bumi',[{text:'Emisi siklus hidup kurang dari 100 gCO₂e/kWh selama jangka waktu perjanjian jual beli listrik.',documentReference:{name:'Power Purchase Agreement (PPA)',terms:'Gunakan masa berlaku perjanjian sebagai periode penilaian.'}}]);
  add('Bioenergi — biogas',[...bio,gas]);
  add('Bioenergi — kebun energi dalam kendali',[...bio,garden]);
  add('Bioenergi — biogas dari kebun energi dalam kendali',[...bio,gas,garden]);
  add('Bioenergi — lainnya',bio);
  add('Sampah',[{text:'Memiliki izin untuk mengolah sampah menjadi energi listrik dengan teknologi ramah lingkungan.',documentReference:{name:'Izin berusaha PSEL'}},emissions],false);
  add('Gas atau gas dan uap tanpa CCS/CCUS',[emissions]);
  add('Gas atau gas dan uap dengan CCS/CCUS',[emissions,'Fasilitas memenuhi kriteria aktivitas CCS/CCUS dalam TKBI.']);
  add('Uap batu bara — percepatan pengakhiran PLTU',['Operasi PLTU berakhir paling lambat tahun 2040.','Financial close tercapai sebelum 31 Desember 2022.','Masa operasi sejak financial close tidak lebih dari 35 tahun.','Pemenuhan syarat diverifikasi secara independen atau diakui badan atau program nasional maupun internasional.']);
  for(const name of ['PLTU baru','PLTU eksisting tanpa percepatan pengakhiran'])cases.push({name,na:true,tscItems:[],transitionItems:[]});
  add('Nuklir',[emissions,'Memenuhi ketentuan keselamatan, keamanan, garda aman, pengendalian radioaktivitas, limbah, kesiapsiagaan dan pertanggungjawaban nuklir.','Bahan bakar dan desain reaktor telah teruji.','Dosis masyarakat akibat pelepasan radioaktif kurang dari 1 mSv per tahun.','Tersedia jaminan dekomisioning setelah operasi dan pernyataan pembebasan sesuai ketentuan.']);
  add('Gas hidrogen',[emissions]);
  add('Penyimpanan listrik termasuk pumped storage',['Pembangunan dan pengoperasian penyimpanan listrik terhubung ke jaringan listrik.'],false);
  return cases;
}
// Satu kelompok lengkap cukup. Pertanyaan yang belum dijawab tidak dinilai sebagai Tidak.
function circularGroups(){
  const group=(name,questions)=>({name,join:'ATAU',questions:questions.map(x=>typeof x==='string'?{question:x}:x)});
  return [
    group('Penerapan prinsip ekonomi sirkular dalam penggunaan sumber daya',[
      'Apakah aktivitas memperpanjang penggunaan produk melalui penggunaan kembali, perbaikan, produksi ulang, pembongkaran, peningkatan fungsi, atau berbagi produk?',
      'Apakah aktivitas meningkatkan efisiensi sumber daya alam dengan mendaur ulang bahan baku?',
      {question:'Apakah produk ditawarkan sebagai layanan untuk mengurangi permintaan produk baru dan bahan bakunya?',note:'Contohnya sewa, pembayaran per penggunaan, langganan, atau skema pengembalian deposit.'},
      {question:'Apakah aktivitas menggunakan produk, aset, atau teknologi yang dirancang dan diproduksi sesuai prinsip ekonomi sirkular?',note:'Contohnya umur pakai panjang, efisiensi sumber daya, kemudahan perbaikan atau peningkatan fungsi, dan bahan yang dapat didaur ulang atau terurai secara alami.'}
    ]),
    group('Pengelolaan limbah yang efektif',[
      'Apakah aktivitas menggunakan proses pengelolaan limbah yang efektif?',
      {question:'Apakah aktivitas menerapkan hierarki prioritas pencegahan dan pengelolaan limbah?',note:'1. Pencegahan\n2. Persiapan penggunaan kembali\n3. Daur ulang\n4. Pemulihan lainnya, termasuk pemulihan energi\n5. Pembuangan'},
      'Apakah aktivitas mencegah peningkatan yang signifikan dalam produksi pembakaran atau pembuangan limbah?'
    ]),
    group('Dukungan bagi pemangku kepentingan atau aktivitas lain',[
      'Apakah aktivitas mendorong pemangku kepentingan atau aktivitas lain untuk mencapai ketahanan sumber daya dan bertransisi ke ekonomi sirkular?'
    ])
  ];
}
function tscRules(source,transition=false){
  const config=transition?source.transitionConfig:source;
  if(config?.grouped)return sdtFlat(config.sdtGroups).map(q=>({...q,text:q.question}));
  return (transition?source.transitionItems:source.tscItems)||[];
}
const logicOp=value=>value==='DAN'?'DAN':'ATAU';
const pointOp=(q,g)=>logicOp(q.operator??g.join);
function sdtFlat(groups){
  return groups.flatMap((g,i)=>g.questions.map((q,j)=>({...q,sdtGroup:i+1,groupTitle:g.name,
    groupOp:logicOp(g.groupOp),letter:String.fromCharCode(97+j),operator:pointOp(q,g),
    before:j?pointOp(g.questions[j-1],g):i?logicOp(groups[i-1].groupOp):''})));
}
function sdtBlocks(items){
  const blocks=[];
  items.forEach((x,i)=>{
    if(blocks.at(-1)?.id!==x.sdtGroup)blocks.push({id:x.sdtGroup,name:x.groupTitle,groupOp:logicOp(x.groupOp),start:i,items:[]});
    blocks.at(-1).items.push(x);
  });
  return blocks;
}
// Evaluate AND runs before OR. Keep undecided terms distinct from false.
function groupLogic(rows,value,op){
  if(!rows.length)return null;
  let term=true,unknown=false;
  for(let i=0;i<rows.length;i++){
    const v=value(rows[i]);
    if(v===false)term=false;
    else if(v!==true&&term!==false)term=null;
    if(i===rows.length-1||op(rows[i])!=='DAN'){
      if(term===true)return true;
      if(term===null)unknown=true;
      term=true;
    }
  }
  return unknown?null:false;
}
function sdtOutcome(items){
  return groupLogic(sdtBlocks(items),b=>groupLogic(b.items,q=>q.yes,q=>q.operator??q.join),b=>b.groupOp);
}
function sdtCaption(x){return x.sdtGroup?(x.before?x.before+' · ':'')+x.sdtGroup+'.'+x.letter+' · '+x.groupTitle+' — ':''}

function withExamples(rows){
  for(const row of rows){
    if(row.metode==='SDT'&&row.kbli==='38302'&&row.eoShort==='Transisi Ekonomi'&&row.grouped==null&&row.sdtItems?.every(q=>q.logicNote==='Contoh simulasi')){
      row.sdtGroups=circularGroups();row.grouped=true;row.dnshScope='UMUM';
    }
    if(row.metode==='Konsumtif'){
      const legacy=['','68111','45103','35101'];
      row.kbli=String(row.kbli||'').replace(/KONSUMTIF-(\d+)/gi,(_,n)=>legacy[+n]||'').replace(/^[, ]+|[, ]+$/g,'');
      if(!row.kbli)row.status='Draf';
    }
    if(row.metode!=='TSC'&&!row.sectorId){
      row.subsector??=({'41011':'Konstruksi Gedung Hunian','24101':'Industri Besi dan Baja Dasar'})[row.kbli]||row.sektor;
      row.sektor='';
    }
    if(row.id===1 && row.kbli==='35101' && row.metode==='TSC' && row.eoShort==='Mitigasi Iklim' &&
      !row.branches && !row.transitionItems?.length && JSON.stringify(row.tscItems)===JSON.stringify(originalMaster.sectors.find(s=>s.id===1)?.tscItems)){
      row.branches=powerExamples();row.branchPrompt='Sumber energi atau jenis aktivitas';
      row.subsector='Pembangkitan Tenaga Listrik';row.dnshScope='UMUM';
      row.tscItems=row.branches[0].tscItems;
    }
  }
  for(const r of rows){
    if(r.metode==='TSC' && r.transitionEnabled==null)
      r.transitionEnabled=r.branches?.length?r.branches.some(b=>!b.na&&b.transitionItems?.length):true;
  }
  return rows;
}
const sectorMasterKey='tkbi.sectors.v2';
const cleanSector=s=>String(s||'').trim().replace(/\s+/g,' ').toLowerCase();
function sectorCatalog(){
  const saved=parse(sectorMasterKey,null);
  if(Array.isArray(saved))return saved;
  const names=['Energi dan Ketenagalistrikan','Pertanian, Kehutanan, dan Perikanan (AFF)',
    'Information and Communication (IC)','Professional, Scientific, and Technical (PST)',
    'Konstruksi dan Real Estate','Manufaktur',...parse('tkbi_additional_sectors',[]),
    ...baseSectorCriteria().filter(r=>r.metode==='TSC').map(r=>r.sektor)];
  return [...new Set(names.filter(Boolean))].map(name=>({id:'legacy-'+name,name,original:name,active:true,methods:['TSC']}));
}
function sourceSector(name){
  return sectorCatalog().find(s=>cleanSector(s.original)===cleanSector(name))?.name||name;
}
function loadSectorCriteria(){
  const catalog=sectorCatalog();
  return withExamples(baseSectorCriteria()).map(r=>{
    const s=catalog.find(s=>r.sectorId?s.id===r.sectorId:r.metode==='TSC'&&s.name===r.sektor);
    if(s){r.sectorId=s.id;r.sektor=s.name}
    return r;
  });
}
function sectorEnabled(r){
  if(!r.sectorId)return r.metode!=='TSC';
  return sectorCatalog().some(s=>s.id===r.sectorId&&s.active&&s.methods.includes(r.metode));
}
function unavailableSector(r){
  const code=String(r.sourceKbli||r.kbli).split(' ')[0];
  const retired=parse('tkbi.retiredCodes',[]);
  if(retired.includes(r.method+'|'+code))return true;
  if(loadSectorCriteria().some(x=>!sectorEnabled(x)&&x.metode===r.method&&kbliCodes(x.kbli).includes(code)))return true;
  return r.method==='TSC'&&sectorCatalog().some(s=>!s.active&&[s.name,s.original].some(n=>n&&cleanSector(n)===cleanSector(r.sector)));
}

function baseSectorCriteria() {
  const saved = parse(sectorCriteriaKey, null);
  if (Array.isArray(saved)) return saved;
  const legacy = parse('tkbi_master_original_ui', originalMaster.sectors);
  const entries = Array.isArray(legacy) ? legacy : originalMaster.sectors;
  if (entries.some(row => row.kbli === '01111' && row.metode === 'TSC' && row.eoShort === 'Adaptasi Iklim')) {
    return structuredClone(entries);
  }
  const id = Math.max(0, ...entries.map(row => row.id)) + 1;
  // Materialize the old built-in demo questions so ESG can see and edit them.
  const initial=structuredClone([{ ...demoSectorCriterion, id }, ...entries]);
  for(const d of debtors){
    if(!d.kbli)continue;
    const k=d.kbli.slice(0,5),m=depthFor(d.group)===3?'Konsumtif':depthFor(d.group)===2?'SDT':depthFor(d.group)===1?commercialMethod(d.kategoriUsaha):'TSC';
    if(!m||initial.some(x=>x.metode===m&&kbliCodes(x.kbli).includes(k)))continue;
    const eo=Math.max(0,objectives.indexOf(d.eo)),tsc=m==='TSC';
    initial.push({id:initial.length+id+1,order:initial.length+1,kbli:k,metode:m,sektor:tsc?d.sector:'',subsector:d.kbli.slice(8),
      definition:d.definition,eoShort:['Mitigasi Iklim','Adaptasi Iklim','Perlindungan Ekosistem','Transisi Ekonomi'][eo],
      eoUtama:objectives[eo],status:'Aktif',dnshScope:'UMUM',transitionEnabled:tsc,
      tscItems:m==='SDT'?[]:[{operator:'DAN',text:'Simulasi · Apakah aktivitas memenuhi kriteria teknis EO Utama untuk subsektor ini?'}],
      sdtItems:m==='SDT'?originalDemo.criteria.SDT_EO.items.map(question=>({question,operator:'DAN',logicNote:'Contoh simulasi'})):[],
      transitionItems:tsc?[{operator:'DAN',text:'Simulasi · Apakah aktivitas memenuhi kriteria Transisi untuk subsektor ini?'}]:[]});
  }
  return initial;
}
function configuredCriteria() {
  const labels = ['Mitigasi Iklim', 'Adaptasi Iklim', 'Perlindungan Ekosistem', 'Transisi Ekonomi'];
  return loadSectorCriteria().flatMap(raw => {
    const eo = objectives[labels.indexOf(raw.eoShort)];
    if (raw.status !== 'Aktif' || !eo || !sectorEnabled(raw)) return [];
    const base=raw.branches?.find(b=>!b.na)||raw;
    const technicalGreen = raw.metode==="TSC"?tscRules(base):raw.tscItems||[];
    const technicalSdt = raw.metode==='SDT'&&raw.grouped?sdtFlat(raw.sdtGroups):raw.sdtItems || [];
    const transitionEnabled=raw.metode==='TSC'?raw.transitionEnabled!==false:raw.transitionEnabled===true&&!!raw.transitionItems?.length;
    const technicalTransition=transitionEnabled?tscRules(base,true):[];
    if (!(raw.metode === 'SDT' ? technicalSdt : technicalGreen).length) return [];
    return [{ transitionEnabled,sectorId:raw.sectorId,sector:raw.sektor,branches:raw.branches||[], branchPrompt:raw.branchPrompt, eo, method: raw.metode, kbli: raw.kbli, dnshScope: raw.dnshScope, dnshLinks: raw.dnshLinks, definition: raw.definition,
      technicalGreen, technicalSdt, technicalTransition: technicalTransition.length ? technicalTransition : undefined,
      green: [...technicalGreen, ...technicalSdt].map(item => item.text || item.question).join('\n'),
      transition: technicalTransition.map(item => item.text).join('\n') }];
  });
}
const kbliCodes = value => [...new Set(String(value ?? '').trim().toUpperCase().split(/[,;\s]+/).filter(Boolean))];
function assessmentCriteria(record) {
  const code = String(record.method==='Konsumtif' && record.sourceKbli || record.kbli).split(' ')[0];
  return configuredCriteria().filter(item=>item.method===record.method&&kbliCodes(item.kbli).includes(code));
}
const blankEmission = () => ({ mode: 'Data debitur', scope1: 0, scope2: 0, scope3: 0, reduction: 0, share: 30,
  revenue: 0, asset: 0, tier: 'Tier 1', verified: 'Tidak' });
const round = value => Math.round(value * 100) / 100;
function calculateEmission(input) {
  const emission = { ...input };
  if (emission.mode === 'Estimasi demo') {
    const factor = emission.revenue / 800000000;
    Object.assign(emission, { scope1: round(120 * factor), scope2: round(450 * factor),
      scope3: round(630 * factor), reduction: round(80 * factor), tier: 'Tier 4', verified: 'Tidak' });
  }
  emission.total = round(Math.max(0, emission.scope1 + emission.scope2 + emission.scope3 - emission.reduction));
  emission.financed = round(emission.total * emission.share / 100);
  return emission;
}
const scopeFor = account => account.role === 'esg' ? groups :
  account.role === 'business' ? [account.code] : segments[account.code].groups;
const visible = (account, rows) => rows.filter(row => scopeFor(account).includes(row.group));
const timestamp = () => new Date().toISOString();
const uid = () => globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
const localDate = (input = new Date()) => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(input)).map(part => [part.type, part.value]));
  return { ...parts, dayKey: [parts.year, parts.month, parts.day].join('-'), quarter: Math.ceil(Number(parts.month) / 3) };
};
const criterionItems = help => String(help || '').split('\n').map(line => line.trim()).filter(line => line && !/^(DNSH (Umum|Khusus|–|-)|Kriteria Aspek Sosial)/.test(line));
const storageKey = 'tkbi_assessment_v2';
const parse = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
function initialState() {
  const legacy = parse('tkbi_rekap_approved_records', []);
  const records = (Array.isArray(legacy) ? legacy : []).flatMap((row, index) => {
    const group = groupCode(row.grup);
    if (!groups.includes(group)) return [];
    const dateMatch = String(row.approvedAt).match(/(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}:\d{2})/);
    const date = dateMatch ? new Date(dateMatch[3] + '-' + dateMatch[2] + '-' + dateMatch[1] + 'T' + dateMatch[4] + ':00+07:00').toISOString() : timestamp();
    const category = value => categories.find(item => String(value).toLowerCase().includes(item.toLowerCase())) || value || '';
    const debtor = debtors.find(item => item.id === row.noCif);
    return [{ id: 'legacy-' + index, debtorId: row.noCif, name: row.namaDebitur, group, loan: '',
      region: debtor?.region, area: debtor?.area, branch: debtor?.branch, kbli: row.kbli, lbut: row.lbut,
      sector: row.sektorTkbi, sectorLbut: row.sektorLbut, previous: category(row.kategoriTerakhir), result: category(row.kategoriTkbi),
      outstanding: row.osPembiayaan, emission: { total: row.totalEmisi, financed: row.emisiPembiayaan, tier: row.emisiTier },
      status: 'approved', createdAt: date, approvedAt: date, approver: row.approvedBy, events: [], path: [] }];
  });
  return { records, criteria: [], mapping: {}, inbox: [], saved: {}, pending: [] };
}
function readState() {
  const state = parse(storageKey, null) || initialState();
  if (!state.demoSeeded) seedDemo(state);
  for (const message of state.inbox) { if (message.recipient) message.recipient = groupCode(message.recipient); }
  for (const row of state.records) {
    row.group = groupCode(row.group);
    if (row.status !== 'esg') continue;
    row.status = 'approved';
    row.approvedAt = row.verifiedAt || row.createdAt;
    row.approver = row.verifier || 'Financing Risk';
    row.approvalRoute = 'RISK';
  }
  state.pending = state.pending.filter(item => state.records.some(row => row.id === item.recordId && row.status === 'esg'));
  return state;
}
function updateState(action) {
  const state = readState();
  action(state);
  localStorage.setItem(storageKey, JSON.stringify(state));
  return state;
}
function transact(action) {
  return navigator.locks ? navigator.locks.request(storageKey, () => updateState(action)) :
    Promise.resolve().then(() => updateState(action));
}
function notify(state, recipient, sender, title, body, at = timestamp(), assessment = null) {
  state.inbox.unshift({ id: uid(), recipient, sender, title, body, at, read: false, debtor: assessment?.name, cif: assessment?.debtorId, result: assessment?.result });
}
function notifyDue(state, now = new Date()) {
  const date = localDate(now);
  const bucket = (date.hour >= '16' ? date.dayKey : localDate(new Date(+now - 86400000)).dayKey) + 'T16:00:00+07:00';
  for (const code of Object.keys(segments)) {
    const due = state.pending.filter(item => item.code === code && item.at <= new Date(bucket).toISOString());
    if (due.length) releaseBatch(state, due, code, 'Rekap pengiriman terjadwal pukul 16.00 WIB', now.toISOString());
  }
}
function releaseBatch(state, items, code, title, at) {
  notify(state, 'ESG', 'Financing Risk · ' + code, title,
    items.length + ' penilaian diteruskan oleh ' + code + '. Buka Verifikasi Penilaian untuk memeriksa antrean.', at);
  const ids = new Set(items.map(item => item.id));
  state.pending = state.pending.filter(item => !ids.has(item.id));
}
function enqueueBatch(state, code, record) {
  state.pending.push({ code, at: timestamp(), id: uid(), recordId: record.id });
  const pending = state.pending.filter(item => item.code === code);
  if (pending.length >= 5) releaseBatch(state, pending.slice(0, 5), code, 'Lima penilaian diteruskan ke ESG', timestamp());
}
function stepDefinitions(record) {
  const fail = categories[2];
  const social = record.method === 'SDT' ? '3' : '5';
  const rule = (title, question, yes, no, help = '') => ({ title, question, yes, no, help });
  const detail = record.criteriaDetail || {};
  if (record.method === 'Konsumtif') {
    const product = productData[record.product];
    const questions = [...product.questions];
    if (record.product === 'vehicle') {
      const oldLimit = (record.consumerCode||record.lbut) === '00210' && record.assessmentDate <= '2025-12-31';
      questions[1] = oldLimit ? 'Apakah emisi CO₂ knalpot kendaraan M1/N1 ≤ 50 gCO₂e/v-km?' :
        'Apakah emisi CO₂ langsung dari knalpot 0 gCO₂e/v-km (BEV)?';
    }
    const resultAfterThird = answers => ['product1', 'product2', 'product3'].every(key => answers[key]?.yes === true)
      ? categories[0] : detail.transitionEnabled ? 'productTransition' :
        detail.transitionEnabled==null&&record.answers?.transitionAvailable?'transitionAvailable':fail;
    return {
      product1: {
        ...rule('Tahap 1 · TSC Hijau ' + (record.eo || objectives[0]).slice(0, 4), questions[0], 'product2', 'product2'),
        technical: record.assessmentBatch ? detail.technicalGreen : undefined,
      },
      product2: rule('Tahap 1 · TSC Hijau ' + (record.eo || objectives[0]).slice(0, 4), questions[1], 'product3', 'product3'),
      product3: rule('Tahap 1 · TSC Hijau ' + (record.eo || objectives[0]).slice(0, 4), questions[2], resultAfterThird, resultAfterThird),
      transitionAvailable: rule('Tahap 2 · Ketersediaan TSC Transisi', 'Apakah TSC Transisi tersedia untuk produk ini?',
        'productTransition', fail),
      productTransition: {...rule('Tahap 2 · EO Transisi', 'Apakah kriteria EO Transisi terpenuhi?',
        categories[1], fail, detail.transition),technical:detail.technicalTransition},
    };
  }
  const sdt = record.method === 'SDT';
  const rules = {
    green: rule('Tahap 1 · EO Utama Hijau', 'Apakah kriteria teknis Hijau untuk EO Utama terpenuhi?',
      'dnshGreen', sdt&&!detail.transitionEnabled ? fail : 'transition', sdt ? detail.sdt : detail.green),
    transition: rule('Tahap 3 · EO Transisi', 'Apakah kriteria teknis Transisi untuk EO Utama terpenuhi?',
      'dnshTransition', fail, detail.transition),
    socialGreen: rule('Tahap ' + social + ' · Aspek Sosial Hijau', 'Apakah seluruh aspek sosial yang berlaku terpenuhi?',
      categories[0], fail, detail.social),
    socialTransition: rule('Tahap 5 · Aspek Sosial Transisi', 'Apakah seluruh aspek sosial yang berlaku terpenuhi?',
      categories[1], fail, detail.social),
  };
  rules.green.technical = sdt ? detail.technicalSdt : detail.technicalGreen;
  if(rules.green.technical?.[0]?.sdtGroup)rules.green.question='Apakah kombinasi kelompok EO Utama terpenuhi?';
  if (!sdt||detail.transitionEnabled) {
    rules.transition.technical = detail.technicalTransition;
    if(rules.transition.technical?.[0]?.sdtGroup)rules.transition.question='Apakah kombinasi kelompok EO Transisi terpenuhi?';
  }
  for (const [key, number, label] of [['Green', '2', 'Hijau'], ['Transition', '4', 'Transisi']]) {
    rules['dnsh' + key] = rule('Tahap ' + number + ' · DNSH ' + label,
      'Apakah DNSH untuk EO ' + dnshObjectiveTags(key === 'Transition' ? detail.transitionEo || record.eo : record.eo).join(', EO ') +
        ' terpenuhi?', 'social' + key, 'rmtDone' + key, detail['dnsh' + key]);
    rules['rmtDone' + key] = rule('Tahap ' + number + 'a · RMT ' + label,
      'Apakah RMT telah dilaksanakan saat penilaian?', 'rmtImpact' + key, 'rmtPlan' + key, detail.rmtDone);
    rules['rmtImpact' + key] = rule('Tahap ' + number + 'b · Dampak setelah RMT',
      'Apakah aktivitas ekonomi tidak lagi merugikan EO lainnya?', 'social' + key, 'rmtPlan' + key, detail.rmtImpact);
    rules['rmtPlan' + key] = rule('Tahap ' + number + 'c · Rencana RMT',
      'Apakah terdapat rencana implementasi RMT dalam kurun waktu maksimal 5 tahun?',
      'socialTransition', fail, detail.rmtPlan);
  }
  for(const [k,r] of Object.entries(rules)){
    const items=detail.extraItems?.[k.startsWith('rmt')?k.replace(/(Green|Transition)$/,''):k];
    if(items?.length) r.technical=items;
  }
  if(detail.noTransition)rules.green.no=fail;
  return rules;
}
// AND joins requirements within an alternative. OR starts another alternative.
function criteriaSatisfied(items) {
  if(items[0]?.sdtGroup)return sdtOutcome(items)===true;
  const groups=new Set(items.map(item=>item.anyGroup).filter(Boolean));
  for(const name of groups)if(!items.some(item=>item.anyGroup===name&&item.yes===true))return false;
  items=items.filter(item=>!item.anyGroup);
  let groupFulfilled = true;
  let anyFulfilled = false;
  for (const item of items) {
    groupFulfilled = groupFulfilled && item.yes === true;
    if (item.operator === 'ATAU') {
      anyFulfilled ||= groupFulfilled;
      groupFulfilled = true;
    }
  }
  return anyFulfilled || groupFulfilled;
}
function stepCriterionItems(step) {
  return step.technical?.length ? step.technical.map(item => item.question || item.text) : criterionItems(step.help);
}
function assessmentItems(step, answers) {
  if(step.technical?.[0]?.sdtGroup)return step.technical.map((q,i)=>({...q,text:q.question,yes:answers[i+1]?answers[i+1]==='YA':null}));
  const items = stepCriterionItems(step);
  return items.map((text, i) => ({ text, anyGroup:step.technical?.[i]?.anyGroup, yes: answers[i + 1] === 'YA',
    ...(step.technical?.[i]?.operator === 'ATAU' && i < items.length - 1 ? { operator: 'ATAU' } : {}) }));
}

function walk(record, answers) {
  if (record.tkbiApplicable === false) return { path: [], result: outsideTkbi };
  const rules = stepDefinitions(record);
  const path = [];
  let next = record.method === 'Konsumtif' ? 'product1' : 'green';
  while (rules[next]) {
    const step = rules[next];
    const answer = answers[next];
    if (typeof answer?.yes !== 'boolean') return { path, next, step };
    path.push({ key: next, title: step.title, question: step.question, help: step.help, ...answer });
    if(answer.items?.[0]?.sdtGroup && answer.yes){
      const matched=sdtBlocks(answer.items).filter(b=>sdtOutcome(b.items)===true);
      path.at(-1).question+=' Kelompok yang terpenuhi — '+matched.map(b=>b.id+'. '+b.name).join(' • ');
    }
    next = answer.yes ? step.yes : step.no;
    if (typeof next === 'function') next = next(answers);
  }
  return { path, result: next };
}
const objectiveTag = value => String(value ?? '').match(/\bEO\s*([1-4])\b/i)?.[1] || '';
const dnshObjectiveTags = eo => ['1', '2', '3', '4'].filter(tag => tag !== objectiveTag(eo));
const dnshScopeStorageKey = 'tkbi_custom_dnsh_scopes';
function customDnshScopes() {
  const saved = parse(dnshScopeStorageKey, []);
  return Array.isArray(saved) ? saved : [];
}
function separateDemoDnshObjectives(catalog) {
  return catalog.flatMap(rule => {
    const enabling = rule.id === 'dnsh-3' && rule.topicTitle.includes('EO 1 & EO 4');
    const aff = rule.id === 'dnsh-4' && rule.topicTitle.includes('EO 3 & EO 4');
    if (!enabling && !aff) return [rule];
    const primary = [];
    const secondary = [];
    for (const item of rule.items || []) {
      const shouldMove = enabling
        ? /efisiensi energi|rendah karbon|\bPUE\b/i.test(item) && !/limbah|e-waste/i.test(item)
        : /pupuk|pestisida|limbah organik/i.test(item);
      (shouldMove ? secondary : primary).push(item);
    }
    const secondaryEo = enabling ? '1' : '4';
    return [
      { ...rule, topicTitle: enabling ? 'DNSH untuk EO 4' : 'DNSH untuk EO 3',
        subPill: enabling ? 'Pengelolaan Limbah Elektronik' : 'Perlindungan Hutan dan Lahan Gambut', items: primary },
      { ...rule, id: rule.id + '-eo' + secondaryEo, eoTag: 'EO' + secondaryEo,
        topicTitle: 'DNSH untuk EO ' + secondaryEo,
        subPill: enabling ? 'Efisiensi Energi' : 'Pengelolaan Agrokimia dan Limbah Budidaya', items: secondary }
    ];
  });
}
function dnshScopeChoices(catalog) {
  const choices = new Map([['UMUM', 'Umum'], ['ENABLING', 'Khusus Enabling'], ['AFF', 'Khusus AFF']]);
  for (const { code, name } of customDnshScopes()) choices.set(code, name);
  for (const rule of catalog) if (rule.scope && !choices.has(rule.scope)) {
    choices.set(rule.scope, rule.scopeLabel || 'Khusus ' + rule.scope);
  }
  return choices;
}
function savedDnshScope(record, catalog) {
  const scopes = dnshScopeChoices(catalog);
  if (scopes.has(record?.dnshScope)) return record.dnshScope;
  const legacy = Object.values(record?.dnshLinks ?? {}).flatMap(link =>
    typeof link === 'string' ? [link] : Object.values(link ?? {}));
  const selected = new Set(legacy.map(id => scopes.has(id) ? id : catalog.find(rule => rule.id === id)?.scope)
    .filter(Boolean));
  return selected.size === 1 ? [...selected][0] : '';
}
function criterionSnapshot(state, record) {
  let master = assessmentCriteria(record).find(item => item.eo === record.eo);
  const variant=master?.branches?.find(b=>b.name===record.variant);
  if(variant){
    const activeItems=master.transitionEnabled?tscRules(variant,true):[];
    const primary=tscRules(variant);
    master={...master,technicalGreen:primary,technicalTransition:activeItems,
      green:primary.map(i=>i.text).join('\n'),transition:activeItems.map(i=>i.text).join('\n')};
  }
  const generic = originalDemo.criteria;
  const transitionEo = master?.transitionEo || record.eo;
  const catalog = separateDemoDnshObjectives(state.dnshCatalog ?? originalMaster.dnsh);
  // Retain the general demo questionnaire for records without an explicit scope.
  const scope = savedDnshScope(master, catalog) || 'UMUM';
  const flatten=groups=>groups.flatMap(g=>g.items.map((text,i)=>({text,documentReference:g.references?.[i]})));
  const dnsh=eo=>dnshObjectiveTags(eo).flatMap(tag=>{
    const rules=catalog.filter(rule=>rule.scope===scope && objectiveTag(rule.eoTag)===tag);
    const items=flatten(rules);
    const fallback=scope==='UMUM'?generic.DNSH.groups.find(g=>objectiveTag(g.header)===tag)?.items:[];
    const list=items.length?items:(fallback?.length?fallback:['Butir DNSH untuk cakupan '+dnshScopeChoices(catalog).get(scope)+' belum tersedia di master prototipe.']).map(text=>({text}));
    return list.map(item=>({...item,text:'EO '+tag+' · '+item.text}));
  });
  const social=flatten(state.socialCatalog??originalMaster.social);
  const rmt=state.rmtCatalog??originalMaster.rmt;
  const extraItems={dnshGreen:dnsh(record.eo),dnshTransition:dnsh(transitionEo),socialGreen:social,socialTransition:social};
  for(const [key,id] of Object.entries({rmtDone:'rmt-1',rmtImpact:'rmt-2',rmtPlan:'rmt-3'}))
    extraItems[key]=flatten(rmt.filter(g=>g.id===id||g.stage===key));
  const joined=key=>extraItems[key].map(i=>i.text).join('\n');
  return {
    extraItems,transitionEnabled:master?.transitionEnabled===true,noTransition:Boolean(master?.transitionEnabled===false || (variant&&!master.technicalTransition?.length)),
    technicalSdt: master?.technicalSdt, technicalGreen: master?.technicalGreen, technicalTransition: master?.technicalTransition,
    green: master?.green || 'Gunakan kriteria teknis Hijau yang berlaku untuk aktivitas ini dan catat bukti penilaian.',
    transition: master?.transition || 'Gunakan kriteria Transisi yang berlaku untuk aktivitas ini dan catat rujukannya.',
    transitionEo,
    sdt: master?.green || generic.SDT_EO.items.join('\n'), social: joined('socialGreen'),
    dnshGreen:joined('dnshGreen'),dnshTransition:joined('dnshTransition'),dnshScope:scope,
    rmtDone:joined('rmtDone'),rmtImpact:joined('rmtImpact'),rmtPlan:joined('rmtPlan'),
  };
}

function reportingCutoff(period) {
  const date = period.match(/^(\d{2})_(\d{2})_(\d{4})$/);
  if (date) return date[3] + '-' + date[2] + '-' + date[1];
  const label = period.match(/^([A-Z]{3}|Q[1-4])[_ ](\d{4})/i);
  if (!label) return '';
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
  const token = label[1].toUpperCase();
  const month = token.startsWith('Q') ? Number(token[1]) * 3 : months.indexOf(token) + 1;
  if (!month) return '';
  const lastDay = new Date(Date.UTC(Number(label[2]), month, 0)).getUTCDate();
  return [label[2], String(month).padStart(2, '0'), lastDay].join('-');
}
