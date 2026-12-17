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
  (toolbar.closest('section') || toolbar).after(emissionsPanel);
  const rankingPanel = document.createElement('section');
  rankingPanel.className = emissionsPanel.className;
  rankingPanel.setAttribute('aria-labelledby', 'emissionsRankingHeading');
  const metrics = { scope1: 'Scope 1', scope2: 'Scope 2', scope3: 'Scope 3', reduction: 'Pengurangan emisi' };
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
    const keyFor = row => row.group + ':' + (row.customerCif ?? row.debtorId ?? row.id);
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
    const sums = { scope1: 0, scope2: 0, scope3: 0, reduction: 0 };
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
      <dl class="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
        ${['Scope 1', 'Scope 2', 'Scope 3', 'Pengurangan emisi'].map((label, i) =>
          `<div class="rounded-xl bg-slate-50 p-3"><dt class="text-sm text-slate-600">${label}</dt><dd class="font-bold">${fmt(Object.values(sums)[i])} tCO₂e</dd></div>`).join('')}
      </dl>`;
    renderRanking();
  }
  const originalGroups = baseGroupData.slice();
  const originalRender = updateDashboard;
  updateDashboard = function () {
    restoreScope();
    refreshTerritory();
    return originalRender();
  };
  getFilteredDataset = function () {
    const chosen = groupCode(groupSelect.value);
    const allowed = Array.from(groupSelect.options).map(option => groupCode(option.value));
    const records = scoped(readState().records);
    const portfolio = matching(scoped(debtors)).filter(debtor => allowed.includes(debtor.group) &&
      (!groups.includes(chosen) || debtor.group === chosen));
    const period = periodSelect?.value || '';
    const cutoff = reportingCutoff(period);
    const latest = new Map();
    for (const row of matching(records)) {
      if (cutoff && localDate(row.assessmentDate || row.createdAt).dayKey > cutoff) continue;
      const existing = latest.get(row.debtorId);
      if (!existing || (row.assessmentDate || row.createdAt) >= (existing.assessmentDate || existing.createdAt) &&
        row.createdAt > existing.createdAt) latest.set(row.debtorId, row);
    }
    renderEmissionsPanel(portfolio, matching(records), cutoff);
    const sectors = new Map();
    const computed = [...new Set(portfolio.map(row => row.group))].map(code => {
      const members = portfolio.filter(row => row.group === code);
      const represented = members.map(row => latest.get(row.id)).filter(Boolean);
      const count = value => represented.filter(row => row.result === value).length;
      const workflow = { rm: 0, risk: represented.filter(row => row.status === 'risk' || row.status === 'returned').length,
        esg: represented.filter(row => row.status === 'approved').length };
      const emisi = Object.fromEntries([1,2,3,4].map(i => ['t' + i,
        represented.filter(row => row.emission?.tier === 'Tier ' + i).length]));
      emisi.missing = represented.filter(row => !row.emission?.tier).length;
      const classCounts = { hijau: count(categories[0]), transisi: count(categories[1]), tmk: count(categories[2]), tpd: 0 };
      const outstanding = members.reduce((sum, row) => sum + row.outstanding, 0);
      represented.forEach(row => {
        const label = row.sector || 'Lainnya';
        const bucket = sectors.get(label) || { label, hijau: 0, transisi: 0, tmk: 0, tpd: 0 };
        const key = ['hijau','transisi','tmk'][categories.indexOf(row.result)] || 'tpd';
        bucket[key] += (row.outstanding || 0) / 1e12;
        sectors.set(label, bucket);
      });
      return { ...originalGroups.find(row => groupCode(row.group) === code), group: groupLabel(code),
        segmen: originalGroups.find(row => groupCode(row.group) === code)?.segmen || segments[riskFor(code)].name,
        riskGroup: riskFor(code), outstanding, wajib: members.length, terisi: represented.length, belum: members.length - represented.length,
        progress: members.length ? Math.round(represented.length * 100 / members.length) : 0,
        classCounts, workflow, emisi };
    });
    baseSectorData.splice(0, baseSectorData.length, ...[...sectors.values()].sort((a,b) =>
      b.hijau + b.transisi + b.tmk - a.hijau - a.transisi - a.tmk).slice(0,5));
    const totals = Object.fromEntries('outstanding wajib terisi belum hijau transisi tmk tpd rm risk esg t1 t2 t3 t4 missing'.split(' ').map(key => [key, 0]));
    computed.forEach(row => {
      const data = { ...row, ...row.classCounts, ...row.workflow, ...row.emisi };
      for (const key of Object.keys(totals)) totals[key] += data[key] || 0;
    });
    totals.progressPct = totals.wajib ? Math.round(100 * totals.terisi / totals.wajib) : 0;
    return { groups: computed, totals, isAllBaseline: false, mult: { outFactor: 1, fillFactor: 1 } };
  };
})();
