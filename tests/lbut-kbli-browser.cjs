// Run against the existing static server with Playwright installed externally.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const base = process.env.TKBI_BASE_URL || 'http://127.0.0.1:8000';

(async () => {
  const browser = await chromium.launch({ headless: true,
    ...(process.env.PLAYWRIGHT_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE } : {}) });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  // Allow a cached copy of the UI dependency when browser access to the CDN is unavailable.
  if (process.env.TKBI_TAILWIND_PATH) await context.route('https://cdn.tailwindcss.com/**', route =>
    route.fulfill({ path: process.env.TKBI_TAILWIND_PATH, contentType: 'application/javascript' }));
  context.setDefaultNavigationTimeout(60000);
  const errors = [];
  async function rolePage(code) {
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(code => sessionStorage.setItem('tkbi_auth_session', JSON.stringify({
      authenticated: true, groupCode: code, fullName: code + ' Browser Test', email: 'dept1.' + code.toLowerCase() + '@bank.co.id',
    })), code);
    return page;
  }
  const pauseForRender = page => page.waitForFunction(() => document.querySelector('#mkStats strong')?.textContent === '251');
  try {
    const esg = await rolePage('ESG');
    await esg.goto(base + '/halamanESG/kelolaKriteria.html#kbli', { waitUntil: 'domcontentloaded' });
    await pauseForRender(esg);
    assert.equal(await esg.locator('#panel_MASTER_KBLI').isVisible(), true);
    assert.equal(await esg.locator('#criteriaContent').isVisible(), false);
    await esg.locator('#masterNetworkLink').click();
    await esg.locator('#panel_TAB_REGION').waitFor({ state: 'visible' });
    await esg.locator('#masterCriteriaLink').click();
    await esg.locator('#criteriaContent').waitFor({ state: 'visible' });
    await esg.locator('#masterKbliLink').click();
    await esg.locator('#mkSearch').fill('071000');
    assert.equal(await esg.locator('#mkList tbody tr').count(), 2);
    assert.match(await esg.locator('#mkList').innerText(), /07101/);
    await esg.locator('#mkClear').click();
    console.log('PASS: initial navigation and leading-zero search');

    // Create through the actual ESG form and verify it survives a reload.
    await esg.locator('#mkAdd').click();
    await esg.locator('#mkLbut').fill('999999');
    await esg.locator('#mkLbutName').fill('Aktivitas baru untuk pengujian');
    await esg.locator('#mkTarget').fill('35101');
    await esg.locator('#mkReason').fill('Aktivitas pembangkitan pada contoh CIF baru');
    await esg.locator('#mkSave').click();
    await esg.locator('#mkDialog').waitFor({ state: 'hidden' });
    await esg.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await esg.evaluate(() => LbutKbli.resolve({ lbut: '999999' }).mapping.kbli), '35101');
    console.log('PASS: ESG mapping creation and persistence');

    // Business sees the resolved group and cannot select the ambiguous group.
    const business = await rolePage('CB1');
    await business.goto(base + '/halamanBisnis/penilaian.html', { waitUntil: 'domcontentloaded' });
    async function chooseCif(cif) {
      await business.locator('#assessmentDebtorButton').click();
      await business.locator('#debtorSearchInput').fill(cif);
      await business.locator('#debtorOptionsList button').filter({ hasText: '(' + cif + ')' }).first().click();
    }
    await chooseCif('95000001');
    assert.equal(await business.locator('#assessmentFacility option[value="95000002"]').isDisabled(), true);
    assert.match(await business.locator('#assessmentMappingHint').innerText(), /menunggu penetapan/);
    assert.equal(await business.evaluate(async () => {
      try { await LbutKbli.saveMapping({ lbut: '099999' }, null, LbutKbli.read().revision, 'Tidak diizinkan'); return false; }
      catch (e) { return e.message.includes('Hanya ESG'); }
    }), true);

    // A per-account decision must not change the global conversion table.
    await esg.locator('[data-mk-tab="penetapan"]').click();
    await esg.locator('[data-mk-assign="95000002"]').click();
    await esg.locator('#mkAssignment').selectOption('source-351002-35101');
    await esg.locator('#mkReason').fill('Rekening LD95000002 membiayai pembangkitan');
    await esg.locator('#mkSave').click();
    await esg.locator('#mkDialog').waitFor({ state: 'hidden' });
    assert.equal(await esg.evaluate(() => LbutKbli.candidates('351002').length), 4);
    await business.waitForFunction(() => LbutKbli.resolve(debtors.find(r => r.id === '95000002')).status === 'mapped');
    // Storage events refresh other open sessions. Reload also verifies persistence.
    await business.reload({ waitUntil: 'domcontentloaded' });
    await chooseCif('95000001');
    assert.equal(await business.locator('#assessmentFacility option[value="95000002"]').isDisabled(), false);
    assert.match(await business.locator('#assessmentSubsectorProgress').innerText(), /0 dari 2/);
    console.log('PASS: per-account assignment and business access');

    // Complete two assessments, retaining distinct LBUT groups and per-loan snapshots.
    for (const [index, facility] of ['95000001', '95000002'].entries()) {
      await business.locator('#assessmentFacility').selectOption(facility);
      await business.locator('#assessmentEo').selectOption({ index: 1 });
      await business.locator('#caseChoice').selectOption({ label: 'Tenaga surya' });
      await business.locator('#btnStage1Next').click();
      if (index === 0) {
        await business.locator('input[name="hasEmissionRadio"][value="YA"]').check();
        for (const [id, value] of [['emScope1Input', '120'], ['emScope2Input', '60'], ['emScope3Input', '0'], ['emReductionInput', '0']])
          await business.locator('#' + id).fill(value);
        await business.locator('#btnStage2Next').click();
      }
      for (let step = 0; step < 15; step++) {
        const active = await business.evaluate(() => !document.getElementById('stage3CriteriaSection').classList.contains('is-hidden'));
        if (!active) break;
        await business.evaluate(() => {
          for (let i = 0; i < appState.answers.TKBI_STEP.length; i++) setCriterionAnswer('TKBI_STEP', i, 'YA');
          const accuracy = document.getElementById('accuracyCheck');
          if (!accuracy.disabled) accuracy.checked = true;
          handleCriteriaNextStep();
        });
      }
    }
    await business.locator('#btnFinishAssessment').click();
    await business.locator('#confirmFinishModal button[onclick="finalizeAndSaveDebtorAssessment()"]').click();
    const records = await business.evaluate(() => readState().records.filter(r => r.customerCif === '95000001'));
    assert.equal(records.length, 2);
    assert.deepEqual(records.map(r => r.lbut).sort(), ['351001', '351002']);
    assert.ok(records.every(r => r.mappingSnapshot?.kbli === '35101' && r.facilities[0].mappingSnapshot?.kbli === '35101'));

    // Changing mapping must preserve already submitted results and their snapshots.
    const original = JSON.stringify(records);
    await esg.locator('[data-mk-tab="mapping"]').click();
    await esg.locator('#mkSearch').fill('999999');
    await esg.locator('#mkList button[data-mk-edit]').first().click();
    await esg.locator('#mkActive').uncheck();
    await esg.locator('#mkReason').fill('Nonaktifkan aturan contoh');
    await esg.locator('#mkSave').click();
    await esg.locator('#mkDialog').waitFor({ state: 'hidden' });
    assert.equal(await esg.evaluate(() => LbutKbli.resolve({ lbut: '999999' }).status), 'missing');
    assert.equal(await esg.evaluate(() => JSON.stringify(readState().records.filter(r => r.customerCif === '95000001'))), original);
    await esg.locator('[data-mk-tab="riwayat"]').click();
    await esg.waitForFunction(() => document.querySelector('#mkList').textContent.includes('Nonaktifkan aturan contoh'));

    assert.equal(await esg.locator('[data-mk-tab="referensi"]').count(), 0);
    const downloading = esg.waitForEvent('download');
    await esg.locator('#mkExport').click();
    const download = await downloading;
    const bytes = fs.readFileSync(await download.path());
    assert.match(download.suggestedFilename(), /\.xlsx$/);
    assert.ok(bytes.includes(Buffer.from('>071000</t>')));
    assert.ok(bytes.includes(Buffer.from('t="inlineStr"')));

    await esg.locator('#masterKbliLink').click();
    if (process.env.TKBI_SCREENSHOT_DIR) {
      fs.mkdirSync(process.env.TKBI_SCREENSHOT_DIR, { recursive: true });
      await esg.screenshot({ path: path.join(process.env.TKBI_SCREENSHOT_DIR, 'desktop.png'), fullPage: true });
      await esg.locator('#mkList button[data-mk-edit]').first().click();
      await esg.screenshot({ path: path.join(process.env.TKBI_SCREENSHOT_DIR, 'dialog.png') });
      await esg.locator('#mkCancel').click();
    }
    await esg.setViewportSize({ width: 390, height: 844 });
    await esg.waitForFunction(() => document.getElementById('sidebar').getBoundingClientRect().right <= 1);
    const overflow = await esg.evaluate(() => ({ body: document.documentElement.scrollWidth, width: innerWidth }));
    assert.ok(overflow.body <= overflow.width + 1, JSON.stringify(overflow));
    if (process.env.TKBI_SCREENSHOT_DIR) await esg.screenshot({ path: path.join(process.env.TKBI_SCREENSHOT_DIR, 'mobile.png'), fullPage: true });
    assert.deepEqual(errors, []);
    console.log('PASS: ESG CRUD, account assignment, automatic conversion, role restrictions, navigation, two-group submission, snapshots, history, export and mobile width.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
