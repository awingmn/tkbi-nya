'use strict';

function seedDemo(state) {
  const { year, quarter: currentQuarter } = localDate();
  const previousYear = String(Number(year) - 1);
  const eoFor = row => objectives[row.eoShort === 'Mitigasi Iklim' ? 0 : row.eoShort === 'Adaptasi Iklim' ? 1 :
    row.eoShort === 'Perlindungan Ekosistem' ? 2 : 3];
  for (const legacy of originalMaster.sectors) {
    const eo = eoFor(legacy);
    if (state.criteria.some(item => item.sector === legacy.sektor && item.kbli === legacy.kbli &&
      item.eo === eo && (item.method || 'TSC') === legacy.metode)) continue;
    state.criteria.push({ id: 'master-demo-' + legacy.id, sector: legacy.sektor, kbli: legacy.kbli,
      eo, transitionEo: eo, method: legacy.metode, status: legacy.status, technicalSdt: legacy.sdtItems,
      green: [...legacy.tscItems, ...legacy.sdtItems].map(item => typeof item === 'string' ? item : item.text || item.question).join('\n'),
      transition: legacy.metode === 'TSC' ? 'Rujukan transisi demonstrasi. Cantumkan rencana aksi, tenggat, dan bukti pemenuhan yang berlaku untuk kegiatan ini.' : '' });
  }
  const example = state.criteria.find(row => row.method === 'TSC' && row.kbli === '62019');
  if (example) {
    const key = JSON.stringify([example.sector, example.eo, 'Hijau']);
    const reference = originalMaster.dnsh.find(row => row.scope === 'ENABLING');
    if (!state.mapping[key] && reference) state.mapping[key] = { type: 'Khusus', text: reference.items.join('\n') };
  }
  const routeAnswers = {
    TSC: [
      { green: true, dnshGreen: true, socialGreen: true },
      { green: true, dnshGreen: false, rmtDoneGreen: true, rmtImpactGreen: true, socialGreen: true },
      { green: false, transition: true, dnshTransition: false, rmtDoneTransition: true, rmtImpactTransition: false, rmtPlanTransition: true, socialTransition: true },
      { green: false, transition: true, dnshTransition: false, rmtDoneTransition: false, rmtPlanTransition: false },
    ],
    SDT: [
      { green: true, dnshGreen: true, socialGreen: true },
      { green: true, dnshGreen: false, rmtDoneGreen: true, rmtImpactGreen: false, rmtPlanGreen: true, socialTransition: true },
      { green: true, dnshGreen: false, rmtDoneGreen: false, rmtPlanGreen: false },
    ],
    Konsumtif: [
      { product1: true, product2: true, product3: true },
      { product1: true, product2: false, product3: true, transitionAvailable: true, productTransition: true },
      { product1: false, product2: true, product3: true, transitionAvailable: false },
    ],
  };
  const day = (q, date, selectedYear = year) => selectedYear + '-' + String((q - 1) * 3 + 1).padStart(2, '0') + '-' + date;
  const batches = new Map();
  for (const group of groups) {
    const members = debtors.filter(row => row.group === group && row.id === row.customerCif && !row.newDemoCustomer);
    const risk = riskFor(group);
    const assessor = accounts.find(account => account.code === group).name;
    const verifier = accounts.find(account => account.code === risk).name + ' · ' + risk;
    const approver = accounts.find(account => account.code === 'ESG').name;
    const latest = new Map();
    function add(debtor, q, position, status, variant) {
      const assessmentDate = day(q, status === 'approved' ? '01' : '02', status === 'approved' && q > currentQuarter ? previousYear : year);
      const createdAt = assessmentDate + 'T02:10:00.000Z';
      const method = depthFor(group) === 3 ? 'Konsumtif' : ['SMG', 'MBG'].includes(group) ||
        commercialMethod(debtor.kategoriUsaha) === 'SDT' ? 'SDT' : 'TSC';
      const tier = (position + q - 1) % 4 + 1;
      const scale = (groups.indexOf(group) + 1) * (position + 2);
      const product = debtor.product || 'housing';
      const lbut = method === 'Konsumtif' ? Object.keys(productData[product].codes)[position % Object.keys(productData[product].codes).length] : debtor.kbli.slice(0, 5);
      const record = { ...debtor, demo: true, id: 'demo-' + group + '-' + q + '-' + status + '-' + position,
        debtorId: debtor.id, assessmentDate, createdAt, method, assessor, status, product: method === 'Konsumtif' ? product : '',
        lbut, sectorLbut: method === 'Konsumtif' ? productData[product].name : debtor.sector,
        kbli: method === 'Konsumtif' ? lbut : debtor.kbli, sector: method === 'Konsumtif' ? productData[product].sector : debtor.sector,
        previous: latest.get(debtor.id) || debtor.previous || categories[(position + 2) % 3],
        emission: calculateEmission({ ...blankEmission(), scope1: scale * 7, scope2: scale * 11,
          scope3: scale * 13, reduction: scale * 2, tier: 'Tier ' + tier, verified: tier < 3 ? 'Ya' : 'Tidak', share: 15 + scale % 25 }),
      };
      record.criteriaDetail = criterionSnapshot(state, record);
      if (method === 'Konsumtif') record.criteriaDetail.transition = 'Rujukan transisi produk untuk skenario demonstrasi.';
      const original = originalPortfolio.recap.find(item => item.loan === debtor.loan);
      const historic = originalPortfolio.history.find(item => item.id === debtor.id &&
        comparableName(item.name) === comparableName(debtor.name))?.quarters?.find(item => item.q === q);
      const snapshot = status === 'approved' && q === currentQuarter ? original : null;
      if (snapshot && [snapshot.scope1, snapshot.scope2, snapshot.scope3, snapshot.reduction].every(Number.isFinite)) {
        const { scope1, scope2, scope3, reduction, tier, verified } = snapshot;
        record.emission = calculateEmission({ ...record.emission, scope1, scope2, scope3, reduction, tier: tier || record.emission.tier, verified });
      }
      if (status === 'approved' && historic?.bakiDebet) record.outstanding = historic.bakiDebet;
      const paths = routeAnswers[method];
      const target = status === 'approved' && (historic?.status || snapshot?.result);
      const pathsByResult = { TSC: [0, 2, 3], SDT: [0, 1, 2], Konsumtif: [0, 1, 2] };
      const choice = categories.includes(target) ? pathsByResult[method][categories.indexOf(target)] : variant % paths.length;
      const answers = paths[choice];
      const details = stepDefinitions(record);
      record.answers = Object.fromEntries(Object.entries(answers).map(([key, yes]) => {
        const step = details[key];
        const items = criterionItems(step.help).map((text, index) => ({ text, yes: yes || index > 0 }));
        return [key, { yes, items, evidence: 'Dokumen pendukung demonstrasi ' + debtor.loan,
          ...(step.plan && yes ? { plan: 'Perbaiki pengendalian dampak dan laporkan hasil audit berkala.', duration: 4 } : {}) }];
      }));
      const { path, result } = walk(record, record.answers);
      Object.assign(record, { path, result, events: [{ at: createdAt, actor: assessor + ' · ' + group,
        title: 'Penilaian dikirim ke ' + risk, note: 'Penilaian contoh diselesaikan Unit Bisnis.' }] });
      if (status !== 'risk') {
        record.verifiedAt = assessmentDate + 'T04:15:00.000Z';
        record.verifier = verifier;
        record.events.push({ at: record.verifiedAt, actor: verifier, title: 'Diverifikasi dan diteruskan ke ESG',
          note: historic?.note || 'Bukti kriteria dan data emisi telah diperiksa.' });
      }
      if (status === 'approved') {
        record.approvedAt = assessmentDate + 'T09:10:00.000Z';
        record.approver = approver;
        record.events.push({ at: record.approvedAt, actor: approver, title: 'Disetujui final dan masuk Rekapitulasi' });
        latest.set(debtor.id, result);
        batches.set(risk, (batches.get(risk) || 0) + 1);
      }
      if (status === 'returned') {
        const note = 'Lengkapi bukti sumber Scope 3 dan konfirmasi catatan pemenuhan kriteria.';
        const at = assessmentDate + 'T09:10:00.000Z';
        record.events.push({ at, actor: approver, title: 'Dikembalikan ke ' + risk, note });
        notify(state, risk, 'Unit ESG', 'Revisi penilaian · ' + record.name, note, at, record);
      }
      state.records.push(record);
      return record;
    }
    const quarters = [1,2,3,4].sort((a,b) => Number(a <= currentQuarter) - Number(b <= currentQuarter) || a-b);
    for (const q of quarters) {
      members.forEach((debtor, index) => add(debtor, q, index, 'approved', index + q - 1));
    }
    const waiting = add(members[0], currentQuarter, 0, 'risk', 1);
    add(members[1] || members[0], currentQuarter, 1, 'esg', 2);
    add(members[2] || members[0], currentQuarter, 2, 'returned', 0);
    notify(state, group, 'Sistem TKBI', 'Penilaian masuk antrean verifikasi', waiting.name + ' telah masuk antrean ' + risk + '.', waiting.createdAt, waiting);
    notify(state, risk, 'Sistem TKBI', 'Penilaian baru', waiting.name + ' · ' + group + ' siap diverifikasi.', waiting.createdAt, waiting);
  }
  for (const [code, count] of batches) {
    notify(state, 'ESG', 'Financing Risk · ' + code, 'Rekap pengiriman terjadwal pukul 16.00 WIB',
      count + ' hasil verifikasi dalam riwayat data demo.', day(currentQuarter, '01') + 'T09:00:00.000Z');
  }
  notify(state, 'ESG', 'Sistem TKBI', 'Hasil final tersedia', 'Hasil penilaian yang disetujui tersedia di Rekapitulasi.',
    day(currentQuarter, '01') + 'T09:15:00.000Z');
  state.inbox.sort((a, b) => b.at.localeCompare(a.at));
  state.records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  state.demoSeeded = true;
  return state;
}
