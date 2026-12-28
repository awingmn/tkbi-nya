'use strict';
const WorkAreas = (() => {
  const key='tkbi.territories.v1';
  const sample=[
    ['00101','KC Sudirman','Area 1','Jakarta 1'],
    ['00102','KC Kelapa Gading','Area 1','Jakarta 1'],
    ['00103','KC Thamrin','Area 2','Jakarta 1'],
    ['00201','KC Bandung','Area 3','Jawa Barat'],
    ['00202','KC Cimahi','Area 2','Jawa Barat']
  ].map(([id,branch,area,region])=>({id,branch,area,region}));
  // Simulates the stable branch key supplied with each financing facility.
  const links={
    '00101':'50000902 50000911 60000105 90000029 91000030 91000040 91000050 91000060 91000061 91000070 91000071 91000080 93000002 93000003',
    '00102':'60000103 91000051 91000081',
    '00103':'60000101 60000107 91000031 91000041',
    '00201':'50000901 50000912 60000102 60000108 90000024 90000025 90000028 94000001 94000002 94000003',
    '00202':'50000903 60000104 60000106'
  };
  const ids=new Map(Object.entries(links).flatMap(([id,list])=>list.split(' ').map(c=>[c,id])));
  const defaults=groups.filter(depthFor).map(group=>({group,email:'dept1.'+group.toLowerCase()+'@bank.co.id',
    region:'Jakarta 1',area:depthFor(group)>1?'Area 1':'',branchId:depthFor(group)>2?'00101':''}));
  const data=parse(key,{branches:sample,assignments:defaults,history:[]});
  const index=rows=>new Map(rows.map(b=>[b.id,b]));
  const branches=index(data.branches);
  const matches=(a,b)=>Boolean(a && b && a.region===b.region && (!a.area || a.area===b.area) && (!a.branchId || a.branchId===b.id));
  const loans=new Map();
  for(const d of debtors.filter(d=>depthFor(d.group))){
    d.demoId=d.branchId?'':ids.get(String(d.customerCif))||'';
    d.branchId=d.branchId||data.aliases?.[d.demoId]||d.demoId;
    loans.set(d.id,d);
    const b=branches.get(d.branchId);
    Object.assign(d,{region:b?.region||'',area:b?.area||'',branch:b?.branch||''});
  }
  function assignment(user,session){
    return data.assignments.find(a=>a.group===user.code && a.email===session.email?.toLowerCase());
  }
  function scope(user,session,rows){
    const a=assignment(user,session);
    return visible(user,rows).flatMap(r=>{
      if(!depthFor(r.group)) return [r];
      const d=loans.get(r.debtorId||r.id);
      const allowed=x=>x?.group===user.code && matches(a,branches.get(x.branchId));
      if(user.role==='business' && (!allowed(d)||r.facilities?.some(f=>!allowed(loans.get(f.debtorId))))) return [];
      return d?[{...r,region:d.region,area:d.area,branch:d.branch,branchId:d.branchId}]:[r];
    });
  }
  const customers=(list,a)=>new Set([...loans.values()].filter(d=>!a?!list.has(d.branchId):
    d.group===a.group&&matches(a,list.get(d.branchId))).map(d=>d.customerCif));
  window.addEventListener('storage',event=>{if(event.key===key) location.reload()});
  return {key,sample,data,index,branches,loans,matches,assignment,scope,customers};
})();
