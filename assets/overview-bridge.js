'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const { byId, user, scoped, groupLabel, html } = TKBI;
  const groupSelect = byId('filterGrup') || byId('filterBusinessUnit');
  const segmentSelect = byId('filterSegmen');
  const riskSelect = document.querySelector('#filterRiskGroup,#filterRisk');
  const oldOptions = Array.from(groupSelect.options);
  const riskOptions = Array.from(riskSelect?.options || [], option => [option.text, option.value]);
  const periodSelect = byId('filterPeriode');
  const regionFields = ['region', 'area', 'branch'];
  const names = ['Region', 'Area', 'Cabang'];
  const wrapper = document.createElement('div');
  wrapper.className = 'tkbi-territory-filters';
  const anchor = groupSelect.parentElement.parentElement;
  const periodCell = periodSelect?.parentElement;
  if (periodCell?.parentElement === anchor) anchor.insertBefore(wrapper, periodCell);
  else anchor.append(wrapper);
  const emissionsPanel = document.createElement('section');
  emissionsPanel.className = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm';
  emissionsPanel.setAttribute('aria-labelledby', 'portfolioEmissionsHeading');
  const toolbar = anchor.closest('.tkbi-overview-toolbar') || anchor;
  byId('mainCharts').after(emissionsPanel);
  const rankingPanel = document.createElement('section');
  rankingPanel.className = emissionsPanel.className;
  rankingPanel.setAttribute('aria-labelledby', 'emissionsRankingHeading');
  const metrics = { total: 'Total Emisi', scope1: 'Scope 1', scope2: 'Scope 2', scope3: 'Scope 3', reduction: 'Pengurangan emisi' };
  const isEsg = user.role === 'esg';
  rankingPanel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 id="emissionsRankingHeading" class="text-base font-extrabold text-slate-900">
        ${isEsg ? 'Peringkat Emisi Grup Bisnis' : 'Peringkat Emisi Nasabah Kelolaan'}
      </h2>
      <label class="flex items-center gap-2 text-sm font-semibold text-slate-700">Indikator
        <select class="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
          ${Object.entries(metrics).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}
        </select>
      </label>
    </div>
    <p class="mt-2 text-sm text-slate-600">Emisi terlapor per CIF (tCO₂e), diurutkan dari nilai tertinggi.</p>
    <div class="mt-4 space-y-4" data-ranking-results aria-live="polite"></div>`;
  emissionsPanel.after(rankingPanel);
  const metricSelect = rankingPanel.querySelector('select');
  const rankingOutput = rankingPanel.querySelector('[data-ranking-results]');
  let rankedDebtors = [];
  metricSelect.addEventListener('change', renderRanking);
  function renderRanking() {
    const metric = metricSelect.value;
    const byGroup = new Map();
    for (const row of rankedDebtors) {
      const value = row.emission[metric];
      if (!Number.isFinite(value)) continue;
      if (!byGroup.has(row.group)) byGroup.set(row.group, []);
      byGroup.get(row.group).push({ name: row.name, cif: row.customerCif ?? row.debtorId, value });
    }
    const panels = isEsg ? [['Grup Bisnis', [...byGroup].map(([group, rows]) => ({
      name: groupLabel(group), value: rows.reduce((sum, row) => sum + row.value, 0),
    }))]] : [...byGroup].sort(([a], [b]) => a.localeCompare(b)).map(([group, rows]) => [groupLabel(group), rows]);
    const number = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
    rankingOutput.innerHTML = byGroup.size ? panels.map(([label, rows]) => {
      const sorted = rows.slice().sort((a, b) => b.value - a.value || a.name.localeCompare(b.name, 'id'));
      const max = sorted[0].value;
      return `<section class="rounded-xl border border-slate-200 p-3">
        <h3 class="font-bold text-slate-800">${html(label)} · ${metrics[metric]}</h3>
        <ol class="mt-2 grid max-h-72 gap-2 overflow-y-auto pr-2 text-sm">
          ${sorted.map(({ name, cif, value }, index) => `<li>
            <div class="flex flex-wrap justify-between gap-x-4 text-slate-800">
              <span>${index + 1}. ${html(name)}${cif ? ` <span class="text-slate-500">(${html(cif)})</span>` : ''}</span>
              <strong>${number.format(value)} tCO₂e</strong>
            </div>
            <div aria-hidden="true" class="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
              <div class="h-full rounded-full" style="background:${metric === 'reduction' ? '#0369a1' : '#0f766e'};width:${max > 0 ? Math.max(0, value / max * 100) : 0}%"></div>
            </div></li>`).join('')}
        </ol></section>`;
    }).join('') : '<p class="text-sm text-slate-600">Belum ada data terlapor untuk indikator dan filter ini.</p>';
  }
  const picks = {};
  const originalReset = resetFilters;
  resetFilters = function () {
    regionFields.forEach(key => delete picks[key]);
    for (const id of ['chartClassMode','chartStatusMode','chartTierMode','chartTrendMode']) byId(id).value = 'cif';
    metricSelect.value = 'total';
    return originalReset();
  };
  const matching = (rows, max = 3) => rows.filter(row =>
    regionFields.slice(0, max).every(key => !picks[key] || picks[key] === row[key]));
  function refreshTerritory() {
    const group = groupCode(groupSelect.value);
    const eligible = [...groupSelect.options].map(option => groupCode(option.value)).filter(code => groups.includes(code));
    const riskCodes = [...new Set(eligible.map(riskFor))];
    const depth = groups.includes(group) ? depthFor(group) : riskCodes.length === 1 ? segments[riskCodes[0]].depth : 0;
    const source = scoped(debtors).filter(row => eligible.includes(row.group) && (!groups.includes(group) || row.group === group));
    wrapper.replaceChildren();
    regionFields.forEach((key, index) => {
      if (index >= depth) { delete picks[key]; return; }
      const options = [...new Set(matching(source, index).map(row => row[key]).filter(Boolean))].sort();
      if (!options.includes(picks[key])) delete picks[key];
      const label = document.createElement('label');
      label.className = 'grid gap-1 text-xs font-semibold text-slate-700';
      label.append(names[index]);
      const select = document.createElement('select');
      select.className = groupSelect.className;
      select.add(new Option('Semua ' + names[index], ''));
      options.forEach(value => select.add(new Option(value, value)));
      select.value = picks[key] || '';
      select.addEventListener('change', () => {
        picks[key] = select.value;
        regionFields.slice(index + 1).forEach(k => delete picks[k]);
        updateDashboard();
      });
      label.append(select);
      wrapper.append(label);
    });
  }
  function restoreScope() {
    const selected = groupSelect.value;
    const allowed = scopeFor(user);
    if (user.role === 'esg' && riskSelect) {
      const current = riskSelect.value;
      const selectedSegment = segmentSelect?.value;
      const options = riskOptions.filter(([, code]) => code === 'ALL' || selectedSegment === 'ALL' ||
        segments[code]?.name === selectedSegment);
      riskSelect.replaceChildren(...options.map(([text, code]) => new Option(text, code)));
      riskSelect.value = options.some(([, code]) => code === current) ? current : 'ALL';
    }
    const previous = new Map(oldOptions.map(option => [groupCode(option.value), option.text]));
    const eligible = allowed.filter(group => {
      const row = originalGroups.find(item => groupCode(item.group) === group);
      if (user.role === 'esg' && riskSelect?.value && riskSelect.value !== 'ALL' && riskFor(group) !== riskSelect.value) return false;
      return user.role !== 'esg' || segmentSelect?.value === 'ALL' || !row || row.segmen === segmentSelect?.value;
    });
    groupSelect.replaceChildren();
    if (eligible.length !== 1) groupSelect.add(new Option('Semua Grup dalam Cakupan', 'ALL'));
    eligible.forEach(group => groupSelect.add(new Option(previous.get(group) || group, groupLabel(group))));
    if (eligible.includes(groupCode(selected))) groupSelect.value = groupLabel(groupCode(selected));
    groupSelect.disabled = user.role === 'business' || eligible.length === 1;
    if (user.role !== 'esg') {
      const group = originalGroups.find(row => allowed.includes(groupCode(row.group)));
      if (segmentSelect && group && [...segmentSelect.options].some(option => option.value === group.segmen)) segmentSelect.value = group.segmen;
      if (segmentSelect) segmentSelect.disabled = true;
      if (riskSelect) { riskSelect.value = user.role === 'risk' ? user.code : riskFor(user.code); riskSelect.disabled = true; }
    }
  }
  function renderEmissionsPanel(portfolio, records, cutoff) {
    const keyFor = row => String(row.customerCif ?? row.debtorId ?? row.id);
    const portfolioKeys = new Set(portfolio.map(keyFor));
    const reported = new Map();
    for (const row of records) {
      const published = row.status === 'approved' ? row : row.status === 'returned' ? row.publishedBeforeRevision : null;
      if (!published) continue;
      const key = keyFor(published);
      const date = published.approvedAt || published.assessmentDate || published.createdAt;
      if (!portfolioKeys.has(key) || !date || cutoff && localDate(date).dayKey > cutoff) continue;
      const order = [date, published.createdAt || ''].join('|');
      const entry = reported.get(key);
      if (entry && order < entry.order) continue;
      if (!entry || order > entry.order) reported.set(key, { order, rows: [published] });
      else entry.rows.push(published);
    }
    rankedDebtors = [];
    let both = 0;
    let emissionOnly = 0;
    const sums = { total: 0, scope1: 0, scope2: 0, scope3: 0, reduction: 0 };
    for (const { rows } of reported.values()) {
      const withEmissions = rows.find(row => Number.isFinite(row.emission?.total));
      if (!withEmissions) continue;
      rankedDebtors.push(withEmissions);
      if (rows.some(row => categories.includes(row.result))) both++;
      else emissionOnly++;
      for (const field of Object.keys(sums)) sums[field] += Number(withEmissions.emission[field]) || 0;
    }
    const total = portfolioKeys.size;
    const emitted = both + emissionOnly;
    const percent = (value, base = total) => base ? value / base * 100 : 0;
    const fmt = value => value.toLocaleString('id-ID', { maximumFractionDigits: 2 });
    const percentage = (value, base) => fmt(percent(value, base)) + '%';
    const colors = ['#0f766e', '#d97706', '#cbd5e1'];
    const labels = ['Emisi GRK dan penilaian TKBI', 'Hanya emisi GRK', 'Emisi GRK belum tercatat di pelaporan'];
    const counts = [both, emissionOnly, total - emitted];
    emissionsPanel.innerHTML = `
      <h2 id="portfolioEmissionsHeading" class="text-base font-extrabold text-slate-900">Cakupan Pelaporan Emisi GRK dan TKBI</h2>
      <p class="mt-1 text-sm text-slate-600">Seluruh nasabah pembiayaan wajib dilaporkan emisinya. Penilaian TKBI berlaku sesuai cakupan taksonomi.</p>
      <div class="mt-4 flex flex-wrap items-center gap-5">
        <div role="img" aria-label="${labels.map((label, i) => label + ' ' + percentage(counts[i])).join(', ')}"
          style="width:126px;height:126px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(${colors[0]} 0 ${percent(both)}%, ${colors[1]} ${percent(both)}% ${percent(emitted)}%, ${colors[2]} ${percent(emitted)}% 100%)">
          <div style="width:92px;height:92px;border-radius:50%;display:grid;place-content:center;text-align:center;background:white">
            <strong>${fmt(total)}</strong><span class="text-xs text-slate-600">Nasabah</span>
          </div>
        </div>
        <div class="space-y-2">
          ${labels.map((label, i) => `<p class="flex items-center gap-2 text-sm text-slate-700"><span aria-hidden="true" style="background:${colors[i]};width:10px;height:10px;border-radius:50%"></span>${label} <strong>${fmt(counts[i])} (${percentage(counts[i])})</strong></p>`).join('')}
          <p class="text-sm text-slate-600">${emitted ? '<strong>' + percentage(both, emitted) + '</strong> dari ' + fmt(emitted) + ' nasabah yang emisinya dilaporkan juga memiliki penilaian TKBI.' :
            'Belum ada emisi GRK yang dilaporkan untuk pilihan filter ini.'}</p>
        </div>
      </div>
      <h3 class="mt-5 text-sm font-bold text-slate-900">Rincian emisi yang dilaporkan</h3>
      <dl class="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-5">
        ${['Total Emisi', 'Scope 1', 'Scope 2', 'Scope 3', 'Pengurangan emisi'].map((label, i) =>
          `<div class="rounded-xl bg-slate-50 p-3"><dt class="text-sm text-slate-600">${label}</dt><dd class="font-bold">${fmt(Object.values(sums)[i])} tCO₂e</dd></div>`).join('')}
      </dl>`;
    renderRanking();
  }
  const originalGroups = baseGroupData.slice();
  const fmt = n => new Intl.NumberFormat('id-ID',{maximumFractionDigits: 0}).format(n);
  const rp = n => {
    const [value, unit] = n >= 1e12 ? [n/1e12,' T'] : n >= 1e9 ? [n/1e9,' M'] : n >= 1e6 ? [n/1e6,' jt'] : [n,''];
    return 'Rp ' + value.toLocaleString('id-ID',{maximumFractionDigits:2}) + unit;
  };
  const classLabels = ['Hijau','Transisi','Tidak Memenuhi Klasifikasi'];
  const classColors = ['#16A34A','#EAB308','#94A3B8'];
  const statusLabels = ['Belum Diisi','Draft / Belum Lengkap','Menunggu Verifikasi','Revisi Risk','Selesai Diverifikasi'];
  const statusColors = ['#CBD5E1','#F59E0B','#0284C7','#E11D48','#16A34A'];
  const tierLabels = ['Tier 1','Tier 2','Tier 3','Tier 4','Belum Terisi'];
  const tierColors = ['#006072','#0D9488','#38BDF8','#94A3B8','#E11D48'];
  const keyFor = row => String(row.customerCif ?? row.debtorId ?? row.id);
  const os = rows => rows.reduce((sum,row)=>sum+(Number(row.outstanding)||0),0);
  const buckets = length => Array.from({length},()=>({cif:0,os:0}));
  const add = (bucket, nominal) => {bucket.cif++;bucket.os+=nominal;};
  const byFacility = (rows, cutoff) => {
    const latest = new Map();
    for (const record of rows) {
      if(cutoff && localDate(record.assessmentDate || record.createdAt).dayKey > cutoff) continue;
      for (const row of expandAssessmentFacilities(record)) {
        const key = String(row.debtorId ?? row.id);
        const order = [record.assessmentDate || record.createdAt,record.updatedAt || record.createdAt,
          record.status==='returned'?'3':record.status==='risk'?'2':'1'].join('|');
        if (!latest.has(key)||order>=latest.get(key).order) latest.set(key,{record:row,order});
      }
    }
    return latest;
  };
  function aggregate(rows, records, cutoff) {
    const latest = byFacility(records, cutoff);
    const end = localDate(cutoff || new Date());
    const quarterIndex = d => Number(d.year)*4 + d.quarter - 1;
    const currentQuarter = quarterIndex(end);
    const quarterName = q => 'TW '+(q%4+1)+' '+Math.floor(q/4);
    const periods = [[], []];
    for (const source of records) {
      const row = source.status === 'approved' ? source : source.status === 'returned' ? source.publishedBeforeRevision : null;
      if (!row || !categories.includes(row.result)) continue;
      const date = localDate(row.assessmentDate || row.createdAt);
      if (date.dayKey > end.dayKey || (row.approvedAt && localDate(row.approvedAt).dayKey > end.dayKey)) continue;
      const offset = currentQuarter - quarterIndex(date);
      if (offset === 0 || offset === 1) periods[offset].push(row);
    }
    const verified = periods.map(rows => byFacility(rows,cutoff));
    const map = new Map();
    for(const row of rows) {
      const key=keyFor(row);
      if(!map.has(key))map.set(key,[]);
      map.get(key).push(row);
    }
    const result = {outstanding:os(rows),eligible:os(rows.filter(r=>r.tkbiApplicable!==false)),
      wajib:map.size,terisi:0,eligibleCif:0,classes:buckets(3),statuses:buckets(5),tiers:buckets(5),coverage:buckets(2)};
    result.trend = buckets(4);
    result.comparison = quarterName(currentQuarter-1)+' → '+quarterName(currentQuarter);
    const latestCifRecords = new Map();
    for (const record of records) {
      if(cutoff && localDate(record.assessmentDate||record.createdAt).dayKey > cutoff)continue;
      const key=keyFor(record);
      const order=[record.assessmentDate||record.createdAt,record.updatedAt||record.createdAt].join('|');
      if(!latestCifRecords.has(key)||latestCifRecords.get(key).order<=order) latestCifRecords.set(key,{record,order});
    }
    for(const [cif,members] of map) {
      const eligible=members.filter(r=>r.tkbiApplicable!==false);
      const applicableOS=os(eligible);
      const totalOS=os(members);
      if(eligible.length){result.eligibleCif++;add(result.coverage[0],applicableOS);}
      if(members.some(r=>r.tkbiApplicable===false))add(result.coverage[1],totalOS-applicableOS);
      if (eligible.length) {
        const [now,prior] = verified.map(period => {
          const ranks = eligible.map(r=>categories.indexOf(period.get(String(r.id))?.record.result));
          return ranks.includes(-1) ? -1 : Math.max(...ranks);
        });
        const movement = now < 0 || prior < 0 ? 3 : now < prior ? 0 : now === prior ? 1 : 2;
        add(result.trend[movement],applicableOS);
      }
      const relevant=members.map(r=>latest.get(String(r.id))?.record);
      const complete=relevant.every(r=>r && ['risk','returned','approved','esg'].includes(r.status));
      let draft=null;
      try{draft=JSON.parse(localStorage.getItem('tkbi.assessment-draft.'+members[0].group+'.'+cif)||'null');}catch{}
      const pendingDraft=draft?.id && !records.some(r=>r.assessmentBatch===draft.id) && (!cutoff || cutoff>=localDate().dayKey);
      let status=0;
      if(pendingDraft || !complete && relevant.some(Boolean))status=1;
      else if(complete) {
        status=relevant.some(r=>r.status==='returned')?3:relevant.some(r=>r.status==='risk')?2:4;
        result.terisi++;
      }
      add(result.statuses[status],totalOS);
      const categoryIndices=eligible.map(r=>categories.indexOf(latest.get(String(r.id))?.record.result));
      if(eligible.length && categoryIndices.every(i=>i>=0)) {
        result.classes[Math.max(...categoryIndices)].cif++;
        eligible.forEach((r,i)=>result.classes[categoryIndices[i]].os+=Number(r.outstanding)||0);
      }
      const em=latestCifRecords.get(cif)?.record.emission;
      const tier=tierLabels.indexOf(em?.tier);
      add(result.tiers[tier>=0&&tier<4&&Number.isFinite(em?.total)?tier:4],totalOS);
    }
    result.belum=result.wajib-result.terisi;
    return result;
  }
  const percent=(a,b)=>b?Math.round(a/b*100):0;
  const chartValue = (value, mode) => mode === 'os' ? rp(value) : fmt(value);
  const exactValue = (value, mode) => mode === 'os' ? 'Rp '+fmt(value) : fmt(value)+' CIF';
  // Draw the original doughnut chart with persistent callouts, including small and zero categories.
  function donut(id, labels, colors, data, mode) {
    const values=data.map(r=>Math.max(0,r[mode]||0));
    const total=values.reduce((sum,v)=>sum+v,0);
    const cx=260, cy=140, radius=88, width=42, circumference=2*Math.PI*radius;
    let offset=0;
    const segments=values.map((value,i)=>{
      const part=total?value/total:0;
      const angle=-Math.PI/2+2*Math.PI*(offset+part/2);
      const side=Math.cos(angle)>=0?1:-1;
      const segment={value,i,part,offset,angle,side,idealY:cy+118*Math.sin(angle)};
      offset+=part;
      return segment;
    });
    // Zero categories still display their values, without a line suggesting a real plotted slice.
    for(const seg of segments.filter(x=>x.value===0)){
      seg.side=segments.filter(x=>x.value>0&&x.side===1).length>1?-1:1;
      seg.idealY=216+seg.i*8;
    }
    for(const side of [-1,1]){
      const group=segments.filter(x=>x.side===side).sort((a,b)=>a.idealY-b.idealY);
      group.forEach((item,i)=>item.y=Math.max(39+i*67,Math.min(234-(group.length-1-i)*67,item.idealY)));
      for(let i=1;i<group.length;i++)group[i].y=Math.max(group[i].y,group[i-1].y+67);
    }
    const rings=segments.filter(x=>x.part>0).map(x=>{
      const gap=segments.filter(s=>s.part>0).length>1?Math.min(3,x.part*circumference*.12):0;
      const length=x.part*circumference;
      return '<circle cx="'+cx+'" cy="'+cy+'" r="'+radius+'" fill="none" stroke="'+colors[x.i]+'" stroke-width="'+width+'" stroke-dasharray="'+Math.max(0,length-gap)+' '+(circumference-Math.max(0,length-gap))+'" stroke-dashoffset="'+(-x.offset*circumference-gap/2)+'" transform="rotate(-90 '+cx+' '+cy+')"/>';
    }).join('');
    const callouts=segments.map(x=>{
      const right=x.side===1, textX=right?388:132, lineX=right?380:140;
      const anchor=right?'start':'end';
      const p1=[cx+(radius+width/2)*Math.cos(x.angle),cy+(radius+width/2)*Math.sin(x.angle)];
      const p2=[cx+115*Math.cos(x.angle),cy+115*Math.sin(x.angle)];
      const edge=right?378:142;
      const line=x.value>0?'<polyline points="'+p1.join(',')+' '+p2.join(',')+' '+edge+','+x.y+' '+lineX+','+x.y+'" fill="none" stroke="'+colors[x.i]+'" stroke-width="1.5" stroke-linejoin="round"/>':'';
      const lines=x.i===2?['Tidak Memenuhi','Klasifikasi']:[labels[x.i]];
      const swatch=right?textX-7:textX+7;
      const value=chartValue(x.value,mode);
      return '<g><title>'+html(labels[x.i]+': '+exactValue(x.value,mode))+'</title>'+line+
        '<circle cx="'+swatch+'" cy="'+(x.y-13)+'" r="3.5" fill="'+colors[x.i]+'"/>'+
        '<text text-anchor="'+anchor+'" x="'+textX+'" y="'+(x.y-10)+'" class="tkbi-donut-label">'+lines.map((line,i)=>'<tspan x="'+textX+'" dy="'+(i?14:0)+'">'+html(line)+'</tspan>').join('')+
        '<tspan x="'+textX+'" dy="17" class="tkbi-donut-value">'+html(value)+' · '+percent(x.value,total)+'%</tspan></text></g>';
    }).join('');
    byId(id).innerHTML='<svg viewBox="0 0 520 280" class="tkbi-donut" role="img" aria-label="'+html(labels.map((label,i)=>label+' '+exactValue(values[i],mode)).join('; '))+'">'+
      '<circle cx="'+cx+'" cy="'+cy+'" r="'+radius+'" fill="none" stroke="#E2E8F0" stroke-width="'+width+'"/>'+rings+
      '<text x="'+cx+'" y="135" text-anchor="middle" class="tkbi-donut-total">'+html(chartValue(total,mode))+'</text>'+
      '<text x="'+cx+'" y="154" text-anchor="middle" class="tkbi-donut-unit">'+(mode==='cif'?'Total CIF':'Total Outstanding')+'</text>'+callouts+'</svg>';
  }
  // Original horizontal bar orientation; no numeric axis, values remain at every bar.
  function horizontal(id,labels,colors,data,mode,coverage=false){
    const values=data.map(r=>Math.max(0,r[mode]||0)), max=Math.max(1,...values);
    const total=values.reduce((sum,v)=>sum+v,0);
    byId(id).innerHTML='<div class="tkbi-horizontal '+(coverage?'tkbi-horizontal-coverage':'')+'">'+labels.map((label,i)=>{
      const value=values[i], display=chartValue(value,mode)+(coverage?' · '+percent(value,total)+'%':'');
      return '<div class="tkbi-h-row"><span class="tkbi-h-label">'+html(label)+'</span><div class="tkbi-h-plot" aria-label="'+html(label+': '+exactValue(value,mode))+'"><div class="tkbi-h-bar" style="width:'+(value/max*100)+'%;background:'+colors[i]+'"></div><strong class="tkbi-h-value" title="'+html(exactValue(value,mode))+'">'+html(display)+'</strong></div></div>';
    }).join('')+'</div>';
  }
  // Preserve the old vertical Tier chart and original color assignment.
  function vertical(id,labels,colors,data,mode){
    const values=data.map(r=>Math.max(0,r[mode]||0)), max=Math.max(1,...values);
    const details=['Full Verified','Partial Scope','Kalkulator','Proxy Sektor',''];
    byId(id).innerHTML='<div class="tkbi-vertical">'+labels.map((label,i)=>{
      const value=values[i];
      return '<div class="tkbi-v-column"><div class="tkbi-v-plot"><div class="tkbi-v-bar" style="height:'+(value/max*100)+'%;background:'+colors[i]+'"><strong class="tkbi-v-value" title="'+html(exactValue(value,mode))+'">'+html(chartValue(value,mode))+'</strong></div></div><div class="tkbi-v-label">'+html(label)+(details[i]?'<small>'+html(details[i])+'</small>':'')+'</div></div>';
    }).join('')+'</div>';
  }
  const charts = a => {
    donut('chartClass',classLabels,classColors,a.classes,byId('chartClassMode').value);
    horizontal('chartStatus',statusLabels,statusColors,a.statuses,byId('chartStatusMode').value);
    vertical('chartTier',tierLabels,tierColors,a.tiers,byId('chartTierMode').value);
    horizontal('chartTrend',['Meningkat','Tetap','Menurun','Belum Bisa Dibandingkan'],['#059669','#64748B','#E11D48','#CBD5E1'],a.trend,byId('chartTrendMode').value);
    byId('chartTrend').insertAdjacentHTML('afterbegin','<div class="trend-period">'+html(a.comparison)+' · Hasil terverifikasi</div>');
  };
  const composition = a => {
    const total=a.classes.reduce((n,c)=>n+c.cif,0);
    return '<div class="tkbi-monitor-composition"><div class="tkbi-composition-track" role="img" aria-label="'+html(classLabels.map((label,i)=>label+': '+fmt(a.classes[i].cif)+' CIF').join(', '))+'">'+
      a.classes.map((c,i)=>'<div style="width:'+(total?c.cif/total*100:0)+'%;background:'+classColors[i]+'"></div>').join('')+'</div><div class="tkbi-composition">'+
      a.classes.map((c,i)=>'<span style="color:'+['#047857','#B45309','#475569'][i]+'">'+['H','T','TMK'][i]+':'+fmt(c.cif)+'</span>').join('')+'</div></div>';
  };
  const progress = a => {
    const pct=percent(a.terisi,a.wajib), state=pct>=80?'good':pct>=50?'mid':'low';
    return '<div class="tkbi-monitor-progress '+state+'"><div class="tkbi-progress-track"><div style="width:'+pct+'%"></div></div><span class="tkbi-progress-badge">'+pct+'%</span></div>';
  };
  function groupTable(members,records,cutoff,a){
    const rows = [...new Set(members.map(r=>r.group))].map(code=>{
      const r=aggregate(members.filter(x=>x.group===code),records.filter(x=>x.group===code),cutoff);
      const selected=groupSelect.value===code;
      return '<tr class="'+(selected?'tkbi-monitor-selected':'')+'" '+(groupSelect.disabled?'':'data-group-row="'+html(code)+'"')+'><td class="tkbi-monitor-group"><button type="button" data-select-group="'+html(code)+'" class="tkbi-table-link">'+html(code)+'</button></td><td><span class="tkbi-monitor-risk">'+html(riskFor(code))+'</span></td><td>'+html(segments[riskFor(code)].name+(code==='MBG'?' Mikro':''))+'</td><td class="tkbi-monitor-os">'+fmt(r.eligible)+'</td><td>'+fmt(r.wajib)+'</td><td class="tkbi-monitor-filled">'+fmt(r.terisi)+'</td><td>'+fmt(r.belum)+'</td><td>'+composition(r)+'</td><td>'+progress(r)+'</td></tr>';
    });
    byId('groupTableBody').innerHTML=rows.join('')||'<tr><td colspan="9" class="tkbi-monitor-empty">Tidak ada data dalam cakupan filter.</td></tr>';
    byId('groupTableFoot').innerHTML='<tr><td colspan="3">Grand Total</td><td class="tkbi-monitor-os">'+fmt(a.eligible)+'</td><td>'+fmt(a.wajib)+'</td><td>'+fmt(a.terisi)+'</td><td>'+fmt(a.belum)+'</td><td>'+composition(a)+'</td><td>'+progress(a)+'</td></tr>';
    byId('groupTableBody').querySelectorAll('[data-group-row]').forEach(row=>row.addEventListener('click',()=>{
      if(groupSelect.disabled)return;
      groupSelect.value=groupSelect.value===row.dataset.groupRow?'ALL':row.dataset.groupRow;
      updateDashboard();
    }));
  }
  let lastAggregate;
  getFilteredDataset = function() {
    const allowed = scopeFor(user).filter(g=>!riskSelect||riskSelect.value==='ALL'||!riskSelect.value||riskFor(g)===riskSelect.value);
    const chosen=groupCode(groupSelect.value);
    const portfolio=matching(scoped(debtors)).filter(r=>allowed.includes(r.group)&&(!groups.includes(chosen)||r.group===chosen));
    const records=matching(scoped(readState().records));
    const cutoff=reportingCutoff(periodSelect?.value || '');
    return {portfolio,records,cutoff,totals:aggregate(portfolio,records,cutoff)};
  };
  updateDashboard = function(){
    restoreScope();refreshTerritory();
    const {portfolio,records,cutoff,totals:a}=getFilteredDataset();
    lastAggregate=a;
    const scopeText=groups.includes(groupCode(groupSelect.value))?'Grup '+groupSelect.value:user.role==='risk'?'Grup Risk '+user.code:user.role==='business'?'Grup '+user.code:riskSelect?.value&&riskSelect.value!=='ALL'?'Grup Risk '+riskSelect.value:'Semua Grup Bisnis';
    if(byId('headerScopeBreadcrumb'))byId('headerScopeBreadcrumb').textContent=scopeText;
    const all=aggregate(scoped(debtors),scoped(readState().records),cutoff);
    if(byId('navPenilaianBadge'))byId('navPenilaianBadge').textContent=fmt(all.belum);
    if(byId('navReviewBadge'))byId('navReviewBadge').textContent=fmt(all.statuses[2].cif+all.statuses[3].cif);
    if(byId('navRekapBadge'))byId('navRekapBadge').textContent=fmt(all.statuses[4].cif);
    const outstandingCard = (value,cif) => '<strong>'+rp(value)+'</strong><div class="kpi-detail">Rp '+fmt(value)+' <b>· '+fmt(cif)+' CIF</b></div>';
    byId('kpiAll').innerHTML=outstandingCard(a.outstanding,a.wajib);
    byId('kpiEligible').innerHTML=outstandingCard(a.eligible,a.eligibleCif);
    byId('kpiProgress').innerHTML='<div class="kpi-rate"><strong>'+percent(a.terisi,a.wajib)+'% Terisi</strong> <span>('+fmt(a.terisi)+' / '+fmt(a.wajib)+' CIF)</span></div><div class="kpi-detail kpi-tags"><span>Menunggu verifikasi ('+fmt(a.statuses[2].cif)+')</span><span>Selesai Risk ('+fmt(a.statuses[4].cif)+')</span></div>';
    const classified=a.classes.reduce((n,c)=>n+c.cif,0);
    byId('kpiPortfolio').innerHTML='<div class="portfolio-rows">'+classLabels.map((label,i)=>'<div><span>'+html(label)+'</span><strong>'+percent(a.classes[i].cif,classified)+'%</strong><b>'+fmt(a.classes[i].cif)+' CIF</b></div>').join('')+'</div>';
    charts(a);groupTable(portfolio,records,cutoff,a);renderEmissionsPanel(portfolio,records,cutoff);
  };
  for(const id of ['chartClassMode','chartStatusMode','chartTierMode','chartTrendMode'])byId(id).addEventListener('change',()=>lastAggregate&&charts(lastAggregate));
})();
