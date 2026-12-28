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
  const defaults=groups.filter(depthFor).map(group=>({group,email:'dept1.'+group.toLowerCase()+'@bank.co.id',
    region:'Jakarta 1',area:depthFor(group)>1?'Area 1':'',branchId:depthFor(group)>2?'00101':''}));
  const data=parse(key,{branches:sample,assignments:defaults,history:[]});
  const index=rows=>new Map(rows.map(b=>[b.id,b]));
  const branches=index(data.branches);
  const matches=(a,b)=>Boolean(a && b && a.region===b.region && (!a.area || a.area===b.area) && (!a.branchId || a.branchId===b.id));
  delete data.aliases;
  const loans=new Map(debtors.map(d=>[d.id,d]));
  const norm=x=>String(x||'').trim().replace(/\s+/g,' ').toLowerCase();
  const office=x=>norm(x).replace(/^kc /,'');
  for(const a of data.assignments)if(a.branchId&&!a.branchName)
    a.branchName=branches.get(a.branchId)?.branch||sample.find(b=>b.id===a.branchId)?.branch||'';
  function owns(a,d){
    if(!a?.region||!d||a.group!==d.group||norm(a.region)!==norm(d.region))return false;
    const depth=depthFor(d.group);
    if(depth>=2&&(!a.area||norm(a.area)!==norm(d.area)))return false;
    return depth<3||Boolean(a.branchId&&(d.branchId?String(d.branchId)===a.branchId:
      a.branchName&&office(a.branchName)===office(d.branch)));
  }
  function assignment(user,session){
    return data.assignments.find(a=>a.group===user.code && a.email===session.email?.toLowerCase());
  }
  function scope(user,session,rows){
    const a=assignment(user,session);
    return visible(user,rows).flatMap(r=>{
      if(!depthFor(r.group)) return [r];
      const d=loans.get(r.debtorId||r.id);
      const allowed=x=>owns(a,x);
      if(user.role==='business' && (!allowed(d)||r.facilities?.some(f=>!allowed(loans.get(f.debtorId))))) return [];
      return d?[{...r,region:d.region,area:d.area,branch:d.branch,branchId:d.branchId}]:[r];
    });
  }
  const customers=a=>new Set(debtors.filter(d=>owns(a,d)).map(d=>d.customerCif));
  window.addEventListener('storage',event=>{if(event.key===key) location.reload()});
  return {key,sample,data,index,branches,loans,matches,assignment,scope,customers};
})();
