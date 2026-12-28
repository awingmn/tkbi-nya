const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const base = process.env.TKBI_BASE_URL || 'http://127.0.0.1:8000';

(async () => {
  const browser = await chromium.launch({ headless: true,
    ...(process.env.PLAYWRIGHT_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    // Allow a cached copy of the UI dependency when browser access to the CDN is unavailable.
    if (process.env.TKBI_TAILWIND_PATH) await page.route('https://cdn.tailwindcss.com/**', route =>
      route.fulfill({ path: process.env.TKBI_TAILWIND_PATH, contentType: 'application/javascript' }));
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => sessionStorage.setItem('tkbi_auth_session', JSON.stringify({
      authenticated: true, groupCode: 'ESG', fullName: 'ESG Import Test', email: 'dept1.esg@bank.co.id',
    })));
    await page.goto(base + '/halamanESG/kelolaKriteria.html#kbli', { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert.equal(await page.locator('[data-mk-tab="referensi"]').count(), 0);
    assert.equal(await page.locator('#mkSourceInput').count(), 0);
    const workbook = async rows => Buffer.from(await page.evaluate(async rows => {
      const blob = xlsx([LbutKbliExcel.headers, ...rows], [], 'Pemetaan LBUT KBLI');
      return [...new Uint8Array(await blob.arrayBuffer())];
    }, rows));
    const upload = async (name, buffer) => {
      await page.locator('#mkFile').setInputFiles({ name, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer });
      await page.waitForFunction(() => document.querySelector('#mkUpload')?.disabled === false);
    };
    const revision = () => page.evaluate(() => LbutKbli.read().revision);

    // Downloaded template is accepted by the real XLSX reader and remains read-only until Apply.
    const downloadingTemplate = page.waitForEvent('download'); await page.locator('#mkTemplate').click();
    const template = fs.readFileSync(await (await downloadingTemplate).path());
    assert.ok(template.includes(Buffer.from('ID Pemetaan')));
    await upload('template.xlsx', template);
    assert.equal(await page.locator('.mk-import-error').count(), 0);
    assert.match(await page.locator('#mkImportPreview').innerText(), /071000/);
    assert.equal(await revision(), 0);
    await page.locator('#mkImportCancel').click();

    if (process.env.TKBI_MAPPING_SOURCE) {
      await page.locator('#mkFile').setInputFiles(process.env.TKBI_MAPPING_SOURCE);
      await page.waitForFunction(() => document.querySelector('#mkUpload')?.disabled === false);
      const text = await page.locator('#mkImportPreview').innerText();
      assert.equal(await page.locator('.mk-import-error').count(), 0, text);
      assert.match(text, /669 pasangan/);
      assert.match(text, /86 baris sumber dilewati/);
      assert.match(text, /37 baris pasangan berulang/);
      assert.equal(await revision(), 0);
      await page.locator('#mkImportCancel').click();
      console.log('PASS: original compressed KBLI OJK workbook, duplicates and missing LBUT rows');
    }

    // Any invalid row blocks the entire batch, including otherwise valid rows.
    await upload('invalid.xlsx', await workbook([
      ['', '099998', 'Aktivitas uji', '07101', 'Pertambangan pasir besi', 'Ya', '', ''],
      ['', 'ABC123', 'Kode salah', '35101', 'Pembangkitan', 'Ya', '', ''],
    ]));
    assert.equal(await page.locator('#mkImportApply').isDisabled(), true);
    assert.match(await page.locator('#mkImportPreview').innerText(), /Baris Excel/i);
    assert.equal(await revision(), 0);
    await page.locator('#mkImportCancel').click();
    await upload('rusak.xlsx', Buffer.from('not a zip workbook'));
    assert.match(await page.locator('#mkImportPreview').innerText(), /Data master belum berubah/);
    assert.equal(await revision(), 0);
    await page.locator('#mkImportCancel').click();

    // IDs update a conversion rather than leaving the old target as a second candidate.
    const originalRecords = await page.evaluate(() => JSON.stringify(readState().records));
    const serial = Math.round((Date.UTC(2027, 0, 1) - Date.UTC(1899, 11, 30)) / 86400000);
    const file = await workbook([
      ['source-351001-35101', '351001', 'Ketenagalistrikan pedesaan', '99998', 'Aktivitas KBLI baru dari Excel', 'Ya', '', ''],
      ['', 99998, 'Kode numerik dengan nol depan', 7101, 'Pertambangan Pasir Besi', 'Tidak', serial, '2027-12-31'],
    ]);
    await upload('pembaruan.xlsx', file);
    assert.match(await page.locator('#mkImportPreview').innerText(), /1 baru.*1 diperbarui/s);
    assert.match(await page.locator('#mkImportPreview').innerText(), /2 kode numerik/);
    assert.equal(await page.locator('#mkImportApply').isEnabled(), true);
    await page.locator('#mkImportApply').click();
    assert.match(await page.locator('#mkImportError').innerText(), /alasan/);
    assert.equal(await revision(), 0);
    await page.locator('#mkImportReason').fill('Pembaruan master melalui unggahan Excel');
    await page.locator('#mkImportApply').click();
    await page.locator('#mkImportPreview').waitFor({ state: 'hidden' });
    const state = await page.evaluate(() => LbutKbli.read());
    assert.equal(state.revision, 1); assert.equal(state.mappings.length, 670);
    assert.equal(state.mappings.find(m => m.id === 'source-351001-35101').kbli, '99998');
    const added = state.mappings.find(m => m.lbut === '099998');
    assert.equal(added.kbli, '07101'); assert.equal(added.active, false);
    assert.equal(added.validFrom, '2027-01-01'); assert.equal(added.validTo, '2027-12-31');
    assert.equal(state.history[0].changes.length, 2);
    assert.equal(await page.evaluate(() => JSON.stringify(readState().records)), originalRecords);

    // Export / reupload round-trip is lossless and does not invalidate unchanged mappings.
    const downloading = page.waitForEvent('download'); await page.locator('#mkExport').click();
    const exported = fs.readFileSync(await (await downloading).path());
    await upload('salinan-master.xlsx', exported);
    assert.match(await page.locator('#mkImportPreview').innerText(), /670 tetap/);
    assert.equal(await page.locator('#mkImportApply').isDisabled(), true);
    assert.equal(await revision(), 1);
    await page.locator('#mkImportCancel').click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#mkSearch').fill('99998');
    assert.match(await page.locator('#mkList').innerText(), /Aktivitas KBLI baru dari Excel/);
    assert.match(await page.locator('#mkSource').innerText(), /pembaruan.xlsx/);
    assert.equal(await revision(), 1);

    if (process.env.TKBI_SCREENSHOT_DIR) {
      fs.mkdirSync(process.env.TKBI_SCREENSHOT_DIR, { recursive: true });
      await page.locator('#mkClear').click();
      await upload('pembaruan.xlsx', file);
      await page.locator('#mkImportPreview').screenshot({ path: path.join(process.env.TKBI_SCREENSHOT_DIR, 'import-preview.png') });
      await page.locator('#mkImportCancel').click();
      await page.screenshot({ path: path.join(process.env.TKBI_SCREENSHOT_DIR, 'master-updated.png'), fullPage: true });
    }
    assert.deepEqual(errors, []);
    console.log('PASS: no reference tab, template, validation, code updates by ID, new codes, leading zeros, Excel dates, batch audit, persistence and Excel round-trip');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
