const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function fixture(role = 'esg') {
  const saved = new Map();
  const context = vm.createContext({ structuredClone, console, localStorage: {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
  }, window: { addEventListener() {} }, location: { reload() {} } });
  vm.runInContext(`const TKBI = { user: { role: '${role}', name: 'Penguji ESG' }, session: { authenticated: true } };`, context);
  for (const file of ['demo-data.js', 'model.js', 'lbut-kbli-data.js', 'lbut-kbli.js'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, file.startsWith('lbut-kbli') ? '../assets' : '../../../assets', file), 'utf8'), context, { filename: file });
  return { api: vm.runInContext('LbutKbli', context), context, saved,
    rows: vm.runInContext('debtors', context) };
}
const input = (overrides = {}) => ({ lbut: '099999', lbutName: 'Aktivitas uji', kbli: '35101',
  source: 'Referensi uji', active: true, validFrom: '', validTo: '', ...overrides });
const rejects = (action, pattern) => assert.rejects(action, pattern);

test('source extraction preserves leading zeros and excludes invalid LBUT pairs', () => {
  const { api } = fixture(), state = api.read();
  assert.equal(state.mappings.length, 669);
  assert.equal(state.catalog.length, 711);
  assert.ok(state.mappings.every(m => /^\d{6}$/.test(m.lbut) && /^\d{5}$/.test(m.kbli)));
  assert.ok(state.mappings.some(m => m.lbut === '071000' && m.kbli === '07101'));
  assert.equal(state.mappings.filter(m => m.lbut === '390000' && m.kbli === '39000').length, 1);
  assert.equal(state.mappings.find(m => m.lbut === '390000' && m.kbli === '39000').contexts.length, 2);
});

test('automatic conversion requires a single target; ambiguous and missing codes never pick a first row', () => {
  const { api } = fixture();
  assert.equal(api.resolve({ lbut: '351001' }).mapping.kbli, '35101');
  assert.equal(api.resolve({ lbut: '351002' }).status, 'ambiguous');
  assert.equal(api.resolve({ lbut: '351002' }).candidates.length, 4);
  assert.equal(api.resolve({ lbut: '999999' }).status, 'missing');
  assert.equal(api.resolve({ lbut: '71000' }).status, 'missing');
  assert.equal(api.resolve({ lbut: '00210', product: 'vehicle' }).status, 'excluded');
  assert.equal(api.blocked({ lbut: '999999', tkbiApplicable: false }), false);
  assert.equal(api.isCurrent({ lbut: '999999', tkbiApplicable: false }, null), true);
});

test('ESG changes persist with before/after audit and active date boundaries', async () => {
  const { api, saved } = fixture();
  const state = await api.saveMapping(input({ validFrom: '2026-01-02', validTo: '2026-12-31' }), null, 0, 'Dasar aktivitas uji');
  assert.equal(saved.has(api.key), true);
  const mapping = state.mappings[0];
  assert.equal(api.resolve({ lbut: '099999' }, state, '2026-01-01').status, 'missing');
  assert.equal(api.resolve({ lbut: '099999' }, state, '2026-01-02').status, 'mapped');
  assert.equal(api.resolve({ lbut: '099999' }, state, '2026-12-31').status, 'mapped');
  assert.equal(api.resolve({ lbut: '099999' }, state, '2027-01-01').status, 'missing');
  const next = await api.saveMapping({ ...mapping, active: false }, mapping.id, state.revision, 'Nonaktifkan aturan');
  assert.equal(api.resolve({ lbut: '099999' }, next, '2026-05-01').status, 'missing');
  assert.equal(next.history[0].before.active, true);
  assert.equal(next.history[0].after.active, false);
  assert.equal(next.history[0].actor, 'Penguji ESG');
});

test('duplicate overlap, invalid identifiers, missing names and invalid dates are rejected atomically', async () => {
  const { api, saved } = fixture();
  await rejects(() => api.saveMapping(input({ lbut: '351001' }), null, 0, 'Duplikat'), /sudah ada/);
  await rejects(() => api.saveMapping(input({ lbut: '12345' }), null, 0, 'Format'), /enam digit/);
  await rejects(() => api.saveMapping(input({ kbli: '99999', kbliName: '' }), null, 0, 'Nama aktivitas'), /wajib diisi/);
  await rejects(() => api.saveMapping(input({ validFrom: '2026-02-30' }), null, 0, 'Tanggal'), /tanggal/);
  await rejects(() => api.saveMapping(input({ validFrom: '2026-12-31', validTo: '2026-01-01' }), null, 0, 'Tanggal'), /tanggal/);
  await rejects(() => api.saveMapping(input(), null, 0, ''), /alasan/);
  assert.equal(saved.has(api.key), false);
});

test('per-account ESG assignment resolves ambiguity without altering another account or history snapshots', async () => {
  const { api, rows } = fixture();
  const row = api.facilities().find(r => r.id === '95000002');
  const other = { ...row, loan: 'LD-OTHER' };
  const mapping = api.candidates('351002').find(m => m.kbli === '35102');
  const initial = api.read();
  await api.assign(row, mapping.id, initial.revision, 'Aktivitas transmisi pada rekening ini');
  assert.equal(api.resolve(row).mapping.kbli, '35102');
  assert.equal(api.resolve(other).status, 'ambiguous');
  assert.equal(rows.find(r => r.id === row.id).kbli.split(' ')[0], '35102');
  const snapshot = api.snapshot(row), serialized = JSON.stringify(snapshot);
  assert.equal(api.isCurrent(row, snapshot), true);
  const state = api.read();
  await api.saveMapping({ ...mapping, active: false }, mapping.id, state.revision, 'Nonaktifkan rujukan');
  assert.equal(api.resolve(row).status, 'review');
  assert.equal(api.isCurrent(row, snapshot), false);
  assert.equal(JSON.stringify(snapshot), serialized);
  assert.equal(api.resolve(other).candidates.length, 3);
});

test('changed assignment must be reaffirmed even if only one candidate remains', async () => {
  const { api } = fixture();
  const row = api.facilities().find(r => r.id === '95000002');
  const mappings = api.candidates(row.lbut);
  await api.assign(row, mappings[0].id, 0, 'Pembangkitan');
  for (const m of mappings.slice(0, 3)) await api.saveMapping({ ...m, active: false }, m.id, api.read().revision, 'Perubahan cakupan');
  assert.equal(api.resolve(row).candidates.length, 1);
  assert.equal(api.resolve(row).status, 'review');
  await api.assign(row, mappings[3].id, api.read().revision, 'Penetapan kembali sesuai aktivitas');
  assert.equal(api.resolve(row).status, 'mapped');
});

test('stale sessions, non-ESG users and unavailable storage cannot modify master', async () => {
  const { api, saved } = fixture();
  await api.saveMapping(input(), null, 0, 'Simpan pertama');
  await rejects(() => api.saveMapping(input({ lbut: '099998' }), null, 0, 'Sesi lama'), /sesi lain/);
  for (const role of ['business', 'risk']) {
    const other = fixture(role);
    await rejects(() => other.api.saveMapping(input(), null, 0, 'Akses'), /Hanya ESG/);
    await rejects(() => other.api.importMappings([input()], 0, 'Akses', 'uji.xlsx'), /Hanya ESG/);
    await rejects(() => other.api.assign({ lbut: '351002' }, 'source-351002-35101', 0, 'Akses'), /Hanya ESG/);
    assert.equal(other.saved.size, 0);
  }
  assert.equal(api.read().revision, 1);
  assert.equal(saved.size, 1);
  const failure = fixture();
  failure.context.localStorage.setItem = () => { throw Error('QuotaExceeded'); };
  await rejects(() => failure.api.saveMapping(input(), null, 0, 'Uji kegagalan'), /Penyimpanan gagal/);
  assert.equal(failure.api.read().revision, 0);
});

test('new KBLI names are managed directly in mappings; grouping preserves LBUT and KBLI boundaries', async () => {
  const { api, context } = fixture();
  await api.saveMapping(input({ kbli: '09999', kbliName: 'Aktivitas contoh' }), null, 0, 'Pemetaan baru');
  assert.equal(api.resolve({ lbut: '099999' }).mapping.kbli, '09999');
  const same = vm.runInContext(`subsectorKey({lbut:'351001',kbli:'35101 - Nama',sector:'Energi'}) === subsectorKey({lbut:'351001',kbli:'35101 - Label berubah',sector:'Energi'})`, context);
  const differentLbut = vm.runInContext(`subsectorKey({lbut:'351001',kbli:'35101'}) !== subsectorKey({lbut:'351002',kbli:'35101'})`, context);
  const differentKbli = vm.runInContext(`subsectorKey({lbut:'351002',kbli:'35101'}) !== subsectorKey({lbut:'351002',kbli:'35102'})`, context);
  assert.ok(same && differentLbut && differentKbli);
});

test('Excel batch updates codes by stable ID and adds pairs without deleting unlisted mappings', async () => {
  const { api } = fixture(), state = api.read();
  const old = state.mappings.find(m => m.lbut === '351001');
  const snapshot = api.snapshot({ lbut: '351001' });
  const rows = [{ line: 2, id: old.id, lbut: old.lbut, lbutName: old.lbutName, kbli: '35102', kbliName: 'Aktivitas transmisi' },
    { line: 3, lbut: '099999', lbutName: 'Aktivitas uji', kbli: '09999', kbliName: 'KBLI baru tanpa katalog' }];
  const plan = api.previewImport(rows, state, 'pembaruan.xlsx');
  assert.equal(plan.errors.length, 0);
  assert.equal(plan.counts.new, 1); assert.equal(plan.counts.updated, 1);
  assert.equal(api.read().revision, 0); // Preview must remain read-only.
  const next = await api.importMappings(rows, 0, 'Pembaruan periode berjalan', 'pembaruan.xlsx');
  assert.equal(next.mappings.length, 670);
  assert.equal(next.mappings.find(m => m.id === old.id).kbli, '35102');
  assert.equal(next.mappings.find(m => m.id === old.id).revision, 2);
  assert.equal(api.resolve({ lbut: '099999' }).mapping.kbli, '09999');
  assert.equal(api.isCurrent({ lbut: '351001' }, snapshot), false);
  assert.equal(snapshot.kbli, '35101');
  assert.equal(next.history[0].changes.length, 2);
  assert.equal(next.lastImport.source, 'pembaruan.xlsx');
});

test('invalid Excel batches and duplicate targets leave all master data untouched', async () => {
  const { api, saved } = fixture();
  const rows = [{ line: 2, ...input() }, { line: 3, ...input({ lbut: 'invalid' }) }];
  assert.equal(api.previewImport(rows).errors[0].line, 3);
  await rejects(() => api.importMappings(rows, 0, 'Uji validasi', 'uji.xlsx'), /Baris 3/);
  await rejects(() => api.importMappings([{ line: 2, ...input() }, { line: 3, ...input() }], 0, 'Duplikat', 'uji.xlsx'), /lebih dari sekali/);
  const source = api.read().mappings.find(m => m.lbut === '351002' && m.kbli === '35101');
  await rejects(() => api.importMappings([{ ...source, line: 2, kbli: '35102' }], 0, 'Tabrakan', 'uji.xlsx'), /bertumpang tindih/);
  await rejects(() => api.importMappings([{ line: 2, ...input(), id: 'tidak-dikenal' }], 0, 'ID salah', 'uji.xlsx'), /ID Pemetaan/);
  assert.equal(saved.size, 0); assert.equal(api.read().revision, 0);
});

test('reimporting the same values preserves assignment tokens and mapping revisions', async () => {
  const { api } = fixture();
  const row = api.facilities().find(r => r.id === '95000002');
  await api.assign(row, 'source-351002-35101', 0, 'Pembangkitan');
  const before = api.snapshot(row), source = api.read().mappings.find(m => m.id === before.mappingId);
  const plan = api.previewImport([{ ...source, kbliName: api.reference(source).name, line: 2 }], api.read(), 'salinan-master.xlsx');
  assert.equal(plan.counts.unchanged, 1);
  await rejects(() => api.importMappings([{ ...source, line: 2 }], 1, 'Impor sama', source.source), /Tidak ada perubahan/);
  assert.equal(api.isCurrent(row, before), true);
  assert.equal(api.read().revision, 1);
});
