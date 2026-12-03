'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const { byId, user, scoped, groupLabel } = TKBI;
  const groupSelect = byId('filterGrup') || byId('filterBusinessUnit');
  const segmentSelect = byId('filterSegmen');
  const riskSelect = document.querySelector('#filterRiskGroup,#filterRisk');
  const oldOptions = Array.from(groupSelect.options);
  const regionFields = ['region', 'area', 'branch'];
  const names = ['Region', 'Area', 'Cabang'];
  const wrapper = document.createElement('div');
  wrapper.className = 'tkbi-territory-filters';
  const anchor = groupSelect.parentElement.parentElement;
  anchor.append(wrapper);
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
    const scopedGroups = scopeFor(user);
    const depth = groups.includes(group) ? depthFor(group) : user.role === 'risk' ? segments[user.code].depth : 0;
    const source = scoped(debtors).filter(row => !groups.includes(group) || row.group === group);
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
    return scopedGroups;
  }
  function restoreScope() {
    const selected = groupSelect.value;
    const allowed = scopeFor(user);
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
    const period = byId('filterPeriode')?.value || '';
    const cutoff = reportingCutoff(period);
    const latest = new Map();
    for (const row of matching(records)) {
      if (cutoff && localDate(row.assessmentDate || row.createdAt).dayKey > cutoff) continue;
      const existing = latest.get(row.debtorId);
      if (!existing || (row.assessmentDate || row.createdAt) >= (existing.assessmentDate || existing.createdAt) &&
        row.createdAt > existing.createdAt) latest.set(row.debtorId, row);
    }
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
