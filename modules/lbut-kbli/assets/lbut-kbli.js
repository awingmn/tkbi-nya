'use strict';

// Shared reference service. Historic assessments are deliberately never rewritten.
const LbutKbli = (() => {
  const key = 'tkbi.lbut-kbli.v1';
  const clone = value => structuredClone(value);
  const today = () => localDate().dayKey;
  const defaults = () => ({ revision: 0, catalog: clone(LBUT_KBLI_SEED.catalog),
    mappings: clone(LBUT_KBLI_SEED.mappings), assignments: {}, history: [] });
  function read() {
    const raw = localStorage.getItem(key);
    if (!raw) return defaults();
    const state = JSON.parse(raw);
    if (!Array.isArray(state.catalog) || !Array.isArray(state.mappings) || !Array.isArray(state.history) || !state.assignments)
      throw Error('Master KBLI tersimpan tidak valid. Periksa penyimpanan browser.');
    return state;
  }
  const catalogKey = row => row.version + ':' + (row.code || row.kbli);
  const reference = (mapping, state = read()) => mapping.kbliName ?
    { code: mapping.kbli, name: mapping.kbliName, version: mapping.version } :
    state.catalog.find(c => catalogKey(c) === catalogKey(mapping));
  const active = (mapping, date = today()) => mapping.active &&
    (!mapping.validFrom || mapping.validFrom <= date) && (!mapping.validTo || mapping.validTo >= date);
  const candidates = (lbut, state = read(), date = today(), version = '2017') =>
    state.mappings.filter(m => m.lbut === lbut && m.version === version && active(m, date));
  const loanKey = row => JSON.stringify([row.group, row.customerCif || row.debtorId || row.id, row.loan, row.lbut]);
  const token = mapping => mapping.id + ':' + mapping.revision;
  function resolve(row, state = read(), date = today()) {
    if (row.product || row.tkbiApplicable === false && !row.lbut) return { status: 'excluded', candidates: [] };
    // Existing fixtures use five-digit simulation codes, not real LBUT codes.
    if (row.legacyLbutDemo) return { status: 'demo', candidates: [] };
    if (!/^\d{6}$/.test(row.lbut || '')) return { status: 'missing', candidates: [] };
    const list = candidates(row.lbut, state, date, row.kbliVersion || '2017');
    const assignment = state.assignments[loanKey(row)];
    const assigned = list.find(m => token(m) === assignment?.mappingToken);
    if (assigned) return { status: 'mapped', mapping: assigned, candidates: list, assignment };
    // Never silently replace an ESG decision after its underlying mapping changes.
    if (assignment) return { status: 'review', candidates: list };
    const targets = new Set(list.map(m => m.version + ':' + m.kbli));
    if (targets.size === 1) return { status: 'mapped', mapping: list[0], candidates: list };
    return { status: targets.size ? 'ambiguous' : 'missing', candidates: list };
  }
  function snapshot(row, state = read()) {
    const result = resolve(row, state);
    if (result.status !== 'mapped') return null;
    const m = result.mapping, c = reference(m, state);
    return { mappingId: m.id, mappingRevision: m.revision, lbut: m.lbut, lbutName: m.lbutName,
      kbli: m.kbli, kbliName: c?.name || m.kbli, version: m.version, source: m.source,
      sourceRows: clone(m.sourceRows || []), contexts: clone(m.contexts || []),
      validFrom: m.validFrom, validTo: m.validTo, capturedAt: timestamp(),
      assignment: result.assignment ? clone(result.assignment) : null };
  }
  const blocked = row => row.tkbiApplicable !== false && !['mapped', 'demo', 'excluded'].includes(resolve(row).status);
  function isCurrent(row, saved, state = read()) {
    const result = resolve(row, state);
    if (row.tkbiApplicable === false && result.status !== 'mapped') return !saved;
    if (result.status === 'demo' || result.status === 'excluded') return !saved;
    return result.status === 'mapped' && saved?.mappingId === result.mapping.id &&
      saved.mappingRevision === result.mapping.revision && saved.lbut === row.lbut &&
      saved.assignment?.mappingToken === result.assignment?.mappingToken &&
      saved.assignment?.at === result.assignment?.at;
  }
  function requireEsg() {
    if (typeof TKBI === 'undefined' || TKBI.user?.role !== 'esg' || TKBI.session.authenticated !== true)
      throw Error('Hanya ESG yang dapat mengubah Master KBLI.');
  }
  async function commit(expectedRevision, action, operation, reason) {
    requireEsg();
    reason = String(reason || '').trim();
    if (!reason || reason.length > 1000) throw Error('Isi alasan perubahan, maksimal 1.000 karakter.');
    const run = () => {
      requireEsg();
      const state = read();
      if (state.revision !== expectedRevision) throw Error('Master berubah di sesi lain. Muat ulang halaman sebelum menyimpan.');
      const detail = operation(state);
      state.revision++;
      state.history.unshift({ id: uid(), at: timestamp(), actor: TKBI.user.name, action, reason, ...detail });
      try { localStorage.setItem(key, JSON.stringify(state)); }
      catch { throw Error('Penyimpanan gagal. Master belum berubah; periksa ruang penyimpanan browser.'); }
      refresh(state);
      return state;
    };
    return globalThis.navigator?.locks ? navigator.locks.request(key, run) : run();
  }
  const clean = (value, max = 200) => String(value || '').trim().slice(0, max);
  function validDate(value) {
    if (!value) return true;
    const date = new Date(value + 'T00:00:00Z');
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(+date) && date.toISOString().slice(0, 10) === value;
  }
  const overlaps = (a, b) => a.active && b.active && a.lbut === b.lbut && a.kbli === b.kbli && a.version === b.version &&
    (a.validFrom || '0000') <= (b.validTo || '9999') && (b.validFrom || '0000') <= (a.validTo || '9999');
  function makeMapping(input, before, state) {
    const item = { ...before, id: before?.id || uid(), lbut: clean(input.lbut), lbutName: clean(input.lbutName),
      kbli: clean(input.kbli), version: clean(input.version || '2017'), active: input.active ?? before?.active ?? true,
      validFrom: clean(input.validFrom ?? before?.validFrom), validTo: clean(input.validTo ?? before?.validTo),
      source: clean(input.source || before?.source || 'Input ESG', 300), revision: (before?.revision || 0) + 1 };
    item.kbliName = clean(input.kbliName ?? reference({ kbli: item.kbli, version: item.version }, state)?.name ??
      (before?.kbli === item.kbli ? reference(before, state)?.name : ''), 500);
    if (!/^\d{6}$/.test(item.lbut) || !/^\d{5}$/.test(item.kbli))
      throw Error('Gunakan LBUT enam digit dan KBLI lima digit. Nol di depan harus dipertahankan.');
    if (!item.lbutName || !item.kbliName) throw Error('Nama sektor LBUT dan nama aktivitas KBLI wajib diisi.');
    if (item.version !== '2017') throw Error('Master ini menggunakan KBLI 2017. Periksa versi pada berkas.');
    if (typeof item.active !== 'boolean') throw Error('Status aktif harus Ya atau Tidak.');
    if (!validDate(item.validFrom) || !validDate(item.validTo) || item.validFrom && item.validTo && item.validFrom > item.validTo)
      throw Error('Periksa tanggal berlaku. Tanggal akhir tidak boleh mendahului tanggal awal.');
    if (!before || before.lbut !== item.lbut || before.kbli !== item.kbli || before.source !== item.source) {
      item.sourceRows = []; item.contexts = [];
    }
    if (input.sourceRows) item.sourceRows = clone(input.sourceRows);
    if (input.contexts) item.contexts = clone(input.contexts);
    return item;
  }
  function saveMapping(input, id, revision, reason) {
    return commit(revision, id ? 'Ubah pemetaan' : 'Tambah pemetaan', state => {
      const before = id ? state.mappings.find(m => m.id === id) : null;
      if (id && !before) throw Error('Pemetaan tidak ditemukan.');
      const item = { ...makeMapping(input, before, state), updatedAt: timestamp(), updatedBy: TKBI.user.name };
      const overlap = state.mappings.some(m => m.id !== id && overlaps(m, item));
      if (overlap) throw Error('Pasangan LBUT dan KBLI aktif sudah ada pada periode yang bertumpang tindih.');
      state.mappings = before ? state.mappings.map(m => m.id === id ? item : m) : [item, ...state.mappings];
      return { before, after: item, subject: item.lbut + ' → ' + item.kbli };
    }, reason);
  }
  function previewImport(rows, state = read(), source = 'Unggahan Excel') {
    const operations = [], errors = [], used = new Set();
    const compare = m => JSON.stringify([m.lbut, m.lbutName, m.kbli, reference(m, state)?.name || '',
      m.version, m.active, m.validFrom || '', m.validTo || '']);
    if (!Array.isArray(rows) || !rows.length || rows.length > 5000)
      return { operations, errors: [{ line: '—', message: 'Berkas harus berisi 1–5.000 baris pemetaan.' }], counts: {} };
    for (const row of rows) {
      try {
        let before;
        if (row.id) {
          before = state.mappings.find(m => m.id === row.id);
          if (!before) throw Error('ID Pemetaan tidak ditemukan. Gunakan Unduh Excel terbaru atau kosongkan ID untuk pasangan baru.');
        } else {
          const matches = state.mappings.filter(m => m.lbut === row.lbut && m.kbli === row.kbli);
          before = matches.length === 1 ? matches[0] : matches.find(m => m.validFrom === row.validFrom && m.validTo === row.validTo);
          if (!before && matches.length > 1) throw Error('Pasangan memiliki beberapa periode. Gunakan ID Pemetaan dari Unduh Excel.');
        }
        const after = makeMapping({ ...row, source }, before, state);
        const identity = before?.id || JSON.stringify([after.lbut, after.kbli, after.validFrom, after.validTo]);
        if (used.has(identity)) throw Error('Pemetaan muncul lebih dari sekali dalam berkas.');
        used.add(identity);
        operations.push({ line: row.line, before: before || null, after,
          kind: !before ? 'new' : compare(before) === compare(after) ? 'unchanged' : 'updated' });
      } catch (error) { errors.push({ line: row.line, message: error.message }); }
    }
    const replacements = new Set(operations.filter(o => o.before).map(o => o.before.id));
    const final = [...state.mappings.filter(m => !replacements.has(m.id)), ...operations.map(o => o.after)];
    for (const op of operations) {
      if (final.some(m => m.id !== op.after.id && overlaps(m, op.after)))
        errors.push({ line: op.line, message: 'Pasangan aktif bertumpang tindih dengan pemetaan lain pada periode yang sama.' });
    }
    return { operations, errors, counts: Object.fromEntries(['new', 'updated', 'unchanged'].map(k => [k, operations.filter(o => o.kind === k).length])) };
  }
  function importMappings(rows, revision, reason, source) {
    return commit(revision, 'Unggah Excel', state => {
      const plan = previewImport(rows, state, clean(source, 300));
      if (plan.errors.length) throw Error('Unggahan ditolak. Baris ' + plan.errors[0].line + ': ' + plan.errors[0].message);
      const changed = plan.operations.filter(o => o.kind !== 'unchanged');
      if (!changed.length) throw Error('Tidak ada perubahan untuk diterapkan.');
      const at = timestamp();
      const updates = new Map(changed.map(o => [o.after.id, { ...o.after, updatedAt: at, updatedBy: TKBI.user.name }]));
      state.mappings = [...changed.filter(o => !o.before).map(o => updates.get(o.after.id)),
        ...state.mappings.map(m => updates.get(m.id) || m)];
      state.lastImport = { source: clean(source, 300), at, actor: TKBI.user.name, counts: plan.counts };
      return { subject: source, before: null, after: null, counts: plan.counts,
        changes: changed.map(o => ({ before: o.before, after: updates.get(o.after.id) })) };
    }, reason);
  }
  function assign(row, mappingId, revision, reason) {
    return commit(revision, 'Penetapan per rekening', state => {
      const m = candidates(row.lbut, state).find(m => m.id === mappingId);
      if (!m) throw Error('Pilih pasangan mapping yang aktif untuk LBUT rekening ini.');
      const k = loanKey(row), before = state.assignments[k] || null;
      const after = { mappingToken: token(m), mappingId: m.id, kbli: m.kbli, at: timestamp(), actor: TKBI.user.name, reason: clean(reason, 1000) };
      state.assignments[k] = after;
      return { before, after, subject: (row.customerCif || row.id) + ' / ' + row.loan + ' / ' + row.lbut };
    }, reason);
  }

  // Explicit fixtures allow the conversion flow to be tried without changing legacy fixtures.
  const owner = debtors.find(row => row.group === 'CB1' && !row.product);
  if (owner) for (const [id, cif, name, lbut] of [
    ['95000001', '95000001', 'PT Energi Pemetaan Demo', '351001'],
    ['95000002', '95000001', 'PT Energi Pemetaan Demo', '351002'],
    ['95000003', '95000003', 'PT Aktivitas Baru Demo', '999999'],
  ]) debtors.push({ ...owner, id, customerCif: cif, loan: 'LD' + id, name, lbut, kbli: '',
    sectorLbut: lbut.startsWith('351') ? 'Ketenagalistrikan' : 'Aktivitas contoh belum dipetakan',
    previous: '', newDemoCustomer: true, outstanding: 125000000 });
  const sourceRows = new Map(debtors.map(row => [row.id, { ...row,
    legacyLbutDemo: !row.product && /^\d{5}$/.test(row.lbut || '') }]));
  function refresh(state = read()) {
    for (const row of debtors) {
      const raw = sourceRows.get(row.id);
      if (!raw) continue;
      const result = resolve(raw, state);
      row.legacyLbutDemo = raw.legacyLbutDemo;
      row.mappingStatus = result.status;
      if (result.status === 'mapped') {
        const m = result.mapping, c = reference(m, state);
        const criterion = loadSectorCriteria().find(item => kbliCodes(item.kbli).includes(m.kbli));
        Object.assign(row, { kbli: m.kbli + ' - ' + (c?.name || m.kbli), kbliVersion: m.version,
          sectorLbut: m.lbutName, sector: criterion?.sektor || m.contexts?.[0]?.sector || '',
          definition: c?.name || '', kbliLevels: ['', '', '', '', m.kbli + ' - ' + (c?.name || '')] });
      } else if (!['demo', 'excluded'].includes(result.status)) {
        Object.assign(row, { kbli: '', definition: '', kbliLevels: [], sector: '' });
      }
    }
  }
  refresh();
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) location.reload(); });
  return { key, read, today, reference, active, candidates, resolve, snapshot, isCurrent, blocked,
    loanKey, saveMapping, previewImport, importMappings, assign, refresh, facilities: () => [...sourceRows.values()].map(clone) };
})();
