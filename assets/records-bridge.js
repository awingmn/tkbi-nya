'use strict';

(() => {
  if (!TKBI.user || TKBI.session.authenticated !== true) return;
  const { user, scoped, html, byId, groupLabel, store } = TKBI;
  const page = location.pathname.split('/').at(-1);
  const approved = () => scoped(readState().records).filter(row => row.status === 'approved');
  if (page === 'rekap.html') {
    const original = debtorsData.slice();
    const existingFields = [
      ['Flag Detail','flagDetail'], ['ID Debitur','idDebitur'], ['NPWP/TIN','npwpTin'], ['Jenis Kredit','jenisKredit'],
      ['Tanggal Mulai','tanggalMulai'], ['Tanggal Jatuh Tempo','tanggalJatuhTempo'], ['Kategori Usaha','kategoriUsaha'],
      ['Kategori Portofolio','kategoriPortofolio'], ['Skim Syariah','skimSyariah'], ['Jenis Akad','jenisAkad'],
      ['Metode Bagi Hasil','metodeBagiHasil'], ['Persentase Nisbah','persentaseNisbah'], ['Sifat Kredit','sifatKredit'],
      ['Jenis Penggunaan','jenisPenggunaan'], ['Orientasi Penggunaan','orientasiPenggunaan'], ['Jenis Valuta','jenisValuta'],
      ['Kredit Program Pemerintah','kreditProgramPemerintah'], ['Sektor KUR','sektorKur'], ['Sektor Ekonomi','sektorEkonomi'],
      ['Lokasi Penggunaan','lokasiPenggunaan'], ['Nilai Kontrak','nilaiKontrak'], ['Suku Bunga / Imbalan','sukuBungaImbalan'],
      ['Kualitas','kualitas'], ['Plafon','plafon'], ['Baki Debet','bakiDebet'], ['Realisasi Bulan Berjalan','realisasiBulanBerjalan'],
      ['Pendapatan Bunga / Imbalan','pendapatanBungaImbalan'], ['Jumlah','jumlah'], ['Nilai Agunan Kredit','nilaiAgunanKredit'],
      ['Nilai Agunan Kelonggaran Tarik','nilaiAgunanKelonggaranTarik'],
    ];
    existingFields.forEach(([label, key]) => recapFields.push([label, row => row.detail?.[key]]));
    const tableFields = [
      ['Flag Detail', 'flagDetail'],
      ['Nomor Rekening', 'nomorRekening'],
      ['Nama Debitur', 'namaDebitur'],
      ['ID Debitur', 'idDebitur'],
      ['NPWP/TIN', 'npwpTin'],
      ['Jenis Kredit/Pembiayaan', 'jenisKredit'],
      ['Tanggal Mulai', 'tanggalMulai'],
      ['Tanggal Jatuh Tempo', 'tanggalJatuhTempo'],
      ['Kategori Usaha', 'kategoriUsaha'],
      ['Kategori Portofolio', 'kategoriPortofolio'],
      ['Skim Pembiayaan Syariah', 'skimSyariah'],
      ['Jenis Akad', 'jenisAkad'],
      ['Metode Bagi Hasil', 'metodeBagiHasil'],
      ['Persentase Nisbah', 'persentaseNisbah'],
      ['Sifat Kredit/Pembiayaan', 'sifatKredit'],
      ['Jenis Penggunaan', 'jenisPenggunaan'],
      ['Orientasi Penggunaan', 'orientasiPenggunaan'],
      ['Jenis Valuta', 'jenisValuta'],
      ['Kredit Program Pemerintah', 'kreditProgramPemerintah'],
      ['Sektor Kredit Usaha Rakyat', 'sektorKur'],
      ['Sektor Ekonomi', 'sektorEkonomi'],
      ['Klasifikasi Taksonomi untuk Keuangan Berkelanjutan Indonesia', 'klasifikasiTkbiDetail'],
      ['Lokasi Penggunaan', 'lokasiPenggunaan'],
      ['Nilai Kontrak', 'nilaiKontrak'],
      ['Suku Bunga/Persentase Imbalan pada Bulan Laporan', 'sukuBungaImbalan'],
      ['Kualitas', 'kualitas'],
      ['Plafon', 'plafon'],
      ['Baki Debet', 'bakiDebet'],
      ['Realisasi/Pencairan Bulan Berjalan', 'realisasiBulanBerjalan'],
      ['Pendapatan Bunga/Imbalan yang Akan Diterima', 'pendapatanBungaImbalan'],
      ['Jumlah', 'jumlah'],
      ['Nilai Agunan yang dapat diperhitungkan - Kredit', 'nilaiAgunanKredit'],
      ['Nilai Agunan yang dapat diperhitungkan - Kelonggaran Tarik', 'nilaiAgunanKelonggaranTarik'],
      ['Total Emisi Debitur Scope 1 (Ton CO2e)', 'emisiCakupan1'],
      ['Total Emisi Debitur Scope 2 (Ton CO2e)', 'emisiCakupan2'],
      ['Total Emisi Debitur Scope 3 (Ton CO2e)', 'emisiCakupan3'],
      ['Jumlah Pengurangan Emisi oleh Debitur (Ton CO2e)', 'jumlahPenguranganEmisi'],
      ['Total Emisi Debitur (Ton CO2e)', 'totalEmisi'],
      ['Kualitas Data Emisi Debitur', 'kualitasDataEmisi'],
      ['Total Emisi Pembiayaan Per Rekening/Fasilitas (Ton CO2e)', 'totalEmisiPembiayaanRekening'],
      ['Verifikator Emisi Pembiayaan', 'verifikatorEmisi'],
      ['Aksi', null],
    ];
    function tableValue(key, value) {
      if (value === '' || value == null) return '—';
      if (key === 'verifikatorEmisi') {
        if (value === 'Ya') return '1-Ya';
        if (value === 'Tidak') return '2-Tidak';
      }
      if (key === 'kualitasDataEmisi' && /^Tier [1-4]$/.test(value)) {
        return value.slice(-1) + '-' + value;
      }
      return value;
    }
    const model = row => {
      const detail = original.find(d => String(d.nomorRekening) === row.loan) ||
        ((!row.customerCif || row.customerCif === row.debtorId)
          ? original.find(d => comparableName(d.namaDebitur) === comparableName(row.name)) : null) || {};
      const values = { ...detail, flagDetail: detail.flagDetail || 'D01',
        kategoriUsaha: detail.kategoriUsaha || row.kategoriUsaha, idDebitur: detail.idDebitur || row.customerCif || row.debtorId, nomorRekening: row.loan,
        namaDebitur: row.name, klasifikasiTkbi: row.result === categories[2] ? 'Tidak Memenuhi' : row.result, klasifikasiTkbiDetail: TKBI.category(row.result),
        sektorEkonomi: detail.sektorEkonomi || row.kbli, bakiDebet: row.outstanding,
        emisiCakupan1: row.emission?.scope1, emisiCakupan2: row.emission?.scope2, emisiCakupan3: row.emission?.scope3,
        jumlahPenguranganEmisi: row.emission?.reduction, totalEmisi: row.emission?.total,
        totalEmisiPembiayaanRekening: row.emission?.financed, kualitasDataEmisi: row.emission?.tier,
        verifikatorEmisi: row.emission?.verified };
      return { ...values, source: { ...row, detail: values } };
    };
    const sync = () => {
      const latest = new Map();
      const visible = scoped(readState().records).flatMap(row => row.status === 'approved' ? [row] :
        row.status === 'returned' && row.publishedBeforeRevision ? [{ ...row.publishedBeforeRevision, revisionPending: true }] : []);
      for (const row of visible.flatMap(expandAssessmentFacilities)) {
        const key = JSON.stringify([row.customerCif ?? row.debtorId, row.loan]);
        const prior = latest.get(key);
        if (!prior || (row.assessmentDate || '') > (prior.assessmentDate || '') ||
          (row.assessmentDate === prior.assessmentDate && row.createdAt > prior.createdAt)) latest.set(key, row);
      }
      debtorsData.splice(0, debtorsData.length, ...[...latest.values()].map(model));
    };
    sync();
    const classification = byId('rekapClassFilter');
    const coverage = document.createElement('select');
    coverage.id = 'rekapTkbiCoverageFilter';
    coverage.className = classification.className;
    coverage.setAttribute('aria-label', 'Cakupan TKBI');
    coverage.replaceChildren(new Option('Cakupan TKBI: Semua', 'ALL'),
      new Option('Dalam Cakupan TKBI', 'IN'), new Option(outsideTkbi, 'OUT'));
    classification.parentElement.insertBefore(coverage, classification);
    coverage.addEventListener('change', () => {
      if (coverage.value === 'OUT') classification.value = 'ALL';
      classification.disabled = coverage.value === 'OUT';
      handleSearchOrFilter();
    });
    const oldFilter = getFilteredDebtors;
    getFilteredDebtors = function () {
      sync();
      return oldFilter().filter(item => item.source && (coverage.value === 'ALL' ||
        (coverage.value === 'OUT') === (item.source.tkbiApplicable === false)));
    };
    const body = byId('rekapTableBody');
    const table = body.closest('table');
    table.classList.add('tkbi-recap-wide');
    table.tHead.rows[0].innerHTML = tableFields.map(([label]) =>
      '<th scope="col" class="px-4 py-3 text-left">' + html(label) + '</th>').join('');
    const renderBase = renderRekapTable;
    renderRekapTable = function () {
      renderBase();
      const rows = getFilteredDebtors();
      const start = (currentPage - 1) * entriesPerPage;
      body.innerHTML = rows.length ? rows.slice(start, start + entriesPerPage).map((item, index) => {
        const cells = tableFields.map(([, key]) => {
          const content = key === null
            ? '<button type="button" class="bg-[#006072] text-white rounded-full px-3 py-1 font-semibold" aria-label="Lihat detail ' +
              html(item.namaDebitur) + '" onclick="openDebtorDetail(' + (start + index) + ')">Detail</button>' +
              (item.source.revisionPending ? '<span class="block text-xs text-amber-800 mt-1">Dalam Revisi</span>' : '')
            : html(tableValue(key, item[key]));
          return '<td class="px-4 py-3">' + content + '</td>';
        });
        return '<tr class="hover:bg-teal-50">' + cells.join('') + '</tr>';
      }).join('') : '<tr><td class="p-5" colspan="' + tableFields.length +
        '">Tidak ditemukan data rekening yang sesuai dengan pencarian atau filter.</td></tr>';
    };
    const menu = byId('topExportMenu');
    const save = document.createElement('button');
    save.type = 'button';
    save.className = 'w-full text-left px-4 py-2 text-sm font-semibold hover:bg-teal-50';
    save.textContent = 'Simpan tampilan rekap';
    save.addEventListener('click', () => {
      const category = byId('rekapClassFilter').value, query = byId('rekapSearchInput').value;
      store(state => { state.saved[user.code] = { at: timestamp(), category, query }; });
      menu.classList.add('hidden');
      showToast('Tampilan rekap disimpan untuk akun Anda.', 'success');
    });
    menu.prepend(save);
    const saved = readState().saved[user.code];
    if (saved?.category && [...byId('rekapClassFilter').options].some(option => option.value === saved.category)) {
      byId('rekapClassFilter').value = saved.category;
      byId('rekapSearchInput').value = saved.query;
    }
    triggerExport = function (label) {
      menu.classList.add('hidden');
      const format = /xlsx/i.test(label) ? 'xlsx' : /csv/i.test(label) ? 'csv' : 'txt';
      const rows = getFilteredDebtors().map(row => row.source).filter(row => !row.revisionPending);
      if (!rows.length) return showToast('Tidak ada rekening siap ekspor.', 'info');
      exportRecap(rows, user, format);
    };
    downloadDebtorDetail = function () {
      const row = getFilteredDebtors()[selectedDebtorIndex];
      if (row && !row.source.revisionPending) exportRecap([row.source], user, 'xlsx');
    };
  } else if (page === 'riwayat.html') {
    document.querySelectorAll('button[onclick*="toggleExportDropdown"],button[onclick*="downloadCifAuditReport"],button[onclick*="triggerExport"]')
      .forEach(button => { button.classList.add('hidden'); button.disabled = true; });
      const group = [...document.querySelectorAll('select')].find(select => /group|grup/i.test(select.id));
    if (group) group.replaceChildren(new Option('Semua Grup', 'ALL'), ...scopeFor(user).map(code => new Option(groupLabel(code), groupLabel(code))));
    const searchBox = byId('riwayatSearchInput')?.parentElement;
    const searchRow = searchBox?.parentElement;
    searchRow?.classList.add('tkbi-history-search-row');
    searchBox?.classList.add('tkbi-history-search');
    const filterBar = searchRow?.parentElement;
    filterBar?.classList.add('tkbi-history-filters');
    const exportMenu = document.createElement('details');
    exportMenu.className = 'relative self-start shrink-0 whitespace-nowrap';
    exportMenu.innerHTML = `<summary class="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-teal-800">Unduh Riwayat</summary>
      <div class="absolute right-0 z-20 mt-1 w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
        <button type="button" data-format="xlsx" class="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-teal-50">Excel (.xlsx)</button>
        <button type="button" data-format="pdf" class="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-teal-50">PDF (.pdf)</button>
        <button type="button" data-format="txt" class="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-teal-50">Teks (.txt)</button>
      </div>`;
    searchRow.append(exportMenu);
    const decode = value => {
      const cell = document.createElement('textarea');
      cell.innerHTML = value ?? '';
      return cell.value;
    };
    exportMenu.addEventListener('click', event => {
      const format = event.target.closest('[data-format]')?.dataset.format;
      if (!format) return;
      exportMenu.open = false;
      const filtered = getFilteredDebtors();
      if (!filtered.length) return showToast('Tidak ada riwayat yang sesuai dengan filter.', 'info');
      const rows = [['No. CIF', 'Nama Debitur', 'Grup', 'KBLI', 'Triwulan 1', 'Triwulan 2', 'Triwulan 3', 'Triwulan 4', 'Tren'],
        ...filtered.map(row => [row.noCif, decode(row.namaDebitur), row.grup, decode(row.kbli || row.lbut),
          row.tw1, row.tw2, row.tw3, row.tw4, row.tren])];
      exportTable(rows, user, format, 'Riwayat Klasifikasi');
    });
    const old = getFilteredDebtors;
    getFilteredDebtors = function () {
      const years = new Map();
      const yearMenu = document.querySelector('select[onchange*="handleYearChange"]');
      const selected = yearMenu?.value.match(/20\d{2}/)?.[0] || localDate().year;
      for (const row of approved()) {
        if (row.tkbiApplicable === false) continue;
        const { year, quarter } = localDate(row.assessmentDate || row.createdAt);
        if (year !== selected) continue;
        if (!years.has(row.debtorId)) years.set(row.debtorId, {});
        const bucket = years.get(row.debtorId);
        if (!bucket[quarter] || row.createdAt > bucket[quarter].createdAt) bucket[quarter] = row;
      }
      const rows = [...years.values()].map(bucket => {
        const entries = Object.entries(bucket);
        const first = entries[0][1];
        const last = entries.at(-1)[1];
        const trend = categoryCode(last.result) - categoryCode(first.result);
        return { noCif: last.customerCif ?? last.debtorId, namaDebitur: html(last.name), grup: groupLabel(last.group), lbut: html(last.lbut), kbli: html(last.kbli?.split(' ')[0] || last.lbut),
          sektorLbut: html(last.sectorLbut), tw1: bucket[1]?.result || '-', tw2: bucket[2]?.result || '-',
          tw3: bucket[3]?.result || '-', tw4: bucket[4]?.result || '-', tren: trend > 0 ? 'Meningkat' : trend < 0 ? 'Menurun' : 'Stabil',
          emisiTier: last.emission.tier,
          quarterlyDetails: [1,2,3,4].map(q => ({ q, label: 'Triwulan ' + q, status: bucket[q]?.result || '-',
            date: bucket[q]?.assessmentDate || '-', bakiDebet: bucket[q]?.outstanding || 0,
            reviewer: html(bucket[q]?.verifier), note: html(bucket[q]?.riskNote) })),
          auditLogs: entries.flatMap(([,row]) => row.events).reverse().map(event => ({
            timestamp: event.at, pic: html(event.actor), role: '', activity: html(event.title), delta: html(event.note) })),
          facilities: [{ noRekening: html(last.loan), akad: '-', plafon: last.outstanding, bakiDebet: last.outstanding, status: last.result }] };
      });
      historyDebtors.splice(0, historyDebtors.length, ...rows);
      return old();
    };
  } else {
    const role = user.role === 'business' ? 'CB1' : user.role === 'risk' ? 'CRR' : 'ESG';
    function messageAction(row) {
      if (/riwayat|audit/i.test(row.title)) return ['riwayat.html', 'Buka Riwayat Klasifikasi'];
      if (user.role === 'risk') return ['review.html', 'Buka Verifikasi Penilaian'];
      if (user.role === 'esg' && /kriteria/i.test(row.title)) return ['kelolaKriteria.html', 'Buka Kelola Kriteria'];
      if (user.role === 'esg') {
        return /rekapitulasi/i.test(row.title) ? ['rekap.html', 'Buka Rekapitulasi'] :
          ['review.html', 'Buka Pemantauan Penilaian'];
      }
      return /verifikasi.*selesai|masuk rekapitulasi/i.test(row.title) ? ['rekap.html', 'Buka Rekapitulasi'] :
        ['penilaian.html', 'Buka Penilaian Nasabah'];
    }
    function liveMessages() {
      const snapshot = readState();
      const count = snapshot.pending.length;
      notifyDue(snapshot);
      const data = count === snapshot.pending.length ? snapshot : TKBI.store(() => {});
      return data.inbox.filter(row => row.recipient === user.code && (!depthFor(user.code) || !row.cif || scoped(debtors).some(d=>d.customerCif===row.cif || d.id===row.cif))).map(row => {
        const [actionUrl, actionLabel] = messageAction(row);
        return {
          id: row.id, unread: !row.read, checked: false, starred: false,
          category: user.role === 'business' ? /pengingat/i.test(row.title) ? 'ACTION' : 'INFO' :
            row.sender === 'Sistem TKBI' ? 'SISTEM' : 'VERIFIKASI',
          sender: html(row.sender), subjectUpper: html(row.title), titleDisplay: html(row.title), snippet: html(row.body),
          tag: html(row.sender), shortTime: row.at.slice(11,16), fullDate: row.at.slice(0,10),
          introBold: html(row.debtor ? row.title + ' · CIF ' + row.cif : row.title),
          introRegular: html(row.body), alertBody: html(row.body), detailType: 'VERIFICATION_OR_APPROVAL',
          facilities: [], submittedRows: [], summaryCards: [], statusBars: [],
          ctaLabel: actionLabel, actionLabel, actionUrl,
          senderName: html(row.sender), senderUnit: html(row.sender), cif: html(row.cif), debitur: html(row.debtor), group: user.code, kbli: '-',
          subject: html(row.title), preview: html(row.body), tkbiClass: row.result || '-', time: row.at.replace('T',' ').slice(0,16),
          thread: [{ author: html(row.sender), time: row.at.slice(0,10), body: html(row.body) }],
        };
      });
    }
    if (user.role !== 'business') {
      const sender = user.role === 'risk' ? 'Unit ESG' : 'Financing Risk · CRR';
      store(state => {
        const hasExample = state.inbox.some(row => row.recipient === user.code &&
          (user.role === 'risk' ? row.sender === sender : row.sender.startsWith('Financing Risk')));
        if (hasExample) return;
        const record = user.role === 'risk' ? scoped(state.records).find(row => row.status === 'returned') : null;
        notify(state, user.code, sender, user.role === 'risk' ? 'Contoh: catatan pengembalian verifikasi' :
          'Contoh: pengiriman kolektif hasil verifikasi',
        user.role === 'risk' ? 'Mohon periksa kembali jawaban DNSH dan lengkapi bukti pendukung sebelum mengirim ulang.' :
          'Lima hasil verifikasi dari CRR telah diteruskan untuk ditinjau ESG.', undefined, record);
      });
    }
    let messages = liveMessages();
    window.addEventListener('storage', event => {
      if (event.key === storageKey) { messages = liveMessages(); renderInboxRows(); }
    });
    getActiveMessages = () => messages;
    function saveReads() {
      const changes = new Map(messages.map(item => [item.id, !item.unread]));
      store(state => state.inbox.filter(row => row.recipient === user.code && changes.has(row.id))
        .forEach(row => { row.read = changes.get(row.id); }));
    }
    [openMessageDetail, markAllAsRead, typeof toggleMessageReadStatus === 'function' ? toggleMessageReadStatus : null].forEach((original, index) => {
      if (!original) return;
      const wrapped = (...args) => { const result = original(...args); saveReads(); return result; };
      if (index === 0) openMessageDetail = wrapped;
      if (index === 1) markAllAsRead = wrapped;
      if (index === 2) toggleMessageReadStatus = wrapped;
    });
    if (typeof bulkMarkRead === 'function') {
      const original = bulkMarkRead;
      bulkMarkRead = value => { original(value); saveReads(); };
    }
    if (typeof renderRoleHeaderAndSidebar === 'function') {
    const originalHeader = renderRoleHeaderAndSidebar;
    renderRoleHeaderAndSidebar = function () {
      activeRoleKey = role;
      ROLE_CONFIGS[role].userName = user.name;
      originalHeader();
      ['headerUserRole','accountMenuUnit'].forEach(id => { if (byId(id)) byId(id).textContent = user.unit; });
    };
    }
    if (user.role === 'business') {
      const filter = byId('groupFilterSelect');
      if (filter) [...filter.options].filter(option => !['ALL','SYSTEM'].includes(option.value)).forEach(option => option.remove());
    }
    byId('detailReplyInput')?.closest('form')?.remove();
    document.querySelectorAll('[onclick*="switchRoleContext"]').forEach(el => el.remove());
    setInterval(() => { messages = liveMessages(); renderInboxRows(); }, 60000);
  }
})();
