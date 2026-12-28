'use strict';

(() => {
  if (TKBI.user?.role !== 'esg' || TKBI.session.authenticated !== true) return;
  const M = LbutKbli, { html: h, byId: $ } = TKBI;
  const panel = $('panel_MASTER_KBLI');
  const labels = { mapped: 'Terpetakan', ambiguous: 'Beberapa kandidat', missing: 'Belum dipetakan', review: 'Perlu ditetapkan ulang' };
  let state = M.read(), page = 0, tab = 'mapping', filteredMappings = [];
  const when = value => value ? new Date(value).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB' : '—';
  const badge = (text, type = '') => '<span class="mk-badge ' + type + '">' + h(text) + '</span>';
  const table = (headers, rows) => '<div class="mk-table"><table><thead><tr>' + headers.map(c => '<th scope="col">' + c + '</th>').join('') +
    '</tr></thead><tbody>' + (rows.length ? rows.map(row => '<tr>' + row.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') :
      '<tr><td colspan="' + headers.length + '" class="mk-empty">Tidak ada data yang sesuai.</td></tr>') + '</tbody></table></div>';
  panel.innerHTML = `<article class="mk-intro"><div class="mk-heading"><div><p class="mk-eyebrow">Parameter penilaian</p><h2>Master KBLI</h2>
    <p>Kelola konversi kode LBUT ke KBLI 2017 untuk penilaian nasabah.</p></div><div class="mk-actions"><button id="mkExport">Unduh Excel</button><button id="mkTemplate">Template Excel</button><button id="mkUpload" class="mk-primary">Unggah Excel</button><button id="mkAdd">+ Tambah Pemetaan</button><input id="mkFile" type="file" accept=".xlsx" hidden></div></div>
    <div id="mkStats" class="mk-stats"></div><p id="mkSource" class="mk-source"></p>
    <p class="mk-note">Pemetaan tunggal diterapkan otomatis. Untuk LBUT dengan beberapa kandidat, ESG menetapkan KBLI per rekening sesuai aktivitas yang dibiayai.</p></article>
    <article id="mkImportPreview" hidden aria-label="Pratinjau unggahan Excel" aria-live="polite"></article>
    <article><nav class="mk-tabs" aria-label="Data Master KBLI">
      <a href="#kbli" data-mk-tab="mapping">Daftar Pemetaan</a>
      <a href="#kbli-penetapan" data-mk-tab="penetapan">Penetapan ESG <span id="mkPendingCount"></span></a><a href="#kbli-riwayat" data-mk-tab="riwayat">Riwayat Perubahan</a></nav>
      <div id="mkMessage" role="status" aria-live="polite"></div>
      <div class="mk-toolbar"><label class="mk-search"><span class="mk-sr">Cari data master</span><input id="mkSearch" type="search" placeholder="Cari kode, nama LBUT atau KBLI…"></label>
        <select id="mkFilter" aria-label="Filter status pemetaan"><option value="">Semua status</option><option value="active">Berlaku saat ini</option><option value="inactive">Nonaktif</option><option value="scheduled">Terjadwal / berakhir</option><option value="ambiguous">Beberapa kandidat</option></select>
        <select id="mkQueueFilter" aria-label="Filter penetapan" hidden><option value="pending">Perlu penetapan ESG</option><option value="all">Semua rekening LBUT enam digit</option></select>
        <button id="mkClear">Reset Filter</button></div>
      <div id="mkList"></div><div class="mk-pagination"><span id="mkCount"></span><div><button id="mkPrev">← Sebelumnya</button><span id="mkPage"></span><button id="mkNext">Berikutnya →</button></div></div>
    </article>
    <dialog id="mkDialog" aria-labelledby="mkDialogTitle"><form id="mkForm"><div class="mk-dialog-heading"><div><p class="mk-eyebrow">Pengelolaan ESG</p><h2 id="mkDialogTitle"></h2></div><button type="button" id="mkClose" aria-label="Tutup formulir">✕</button></div>
      <div id="mkFields"></div><p id="mkFormError" role="alert"></p><div class="mk-dialog-footer"><button type="button" id="mkCancel">Batal</button><button type="submit" id="mkSave" class="mk-primary">Simpan</button></div></form></dialog>`;
  const dialog = $('mkDialog');
  $('mkClose').onclick = $('mkCancel').onclick = () => dialog.close();
  const notify = message => { $('mkMessage').textContent = message; };
  function realFacilities() { return M.facilities().filter(row => /^\d{6}$/.test(row.lbut || '') && !row.product); }
  function mappingStatus(m) {
    if (!m.active) return badge('Nonaktif', 'muted');
    if (!M.active(m)) return badge(m.validFrom > M.today() ? 'Terjadwal' : 'Berakhir', 'muted');
    const count = new Set(M.candidates(m.lbut, state).map(c => c.kbli)).size;
    return badge('Aktif', 'success') + (count > 1 ? '<br>' + badge(count + ' kandidat', 'warning') : '');
  }
  function render() {
    state = M.read();
    const facilities = realFacilities(), pending = facilities.filter(row => M.resolve(row, state).status !== 'mapped');
    $('mkSource').textContent = state.lastImport ? 'Unggahan terakhir: ' + state.lastImport.source + ' • ' + when(state.lastImport.at) : 'Data awal: ' + LBUT_KBLI_SEED.source;
    $('mkStats').innerHTML = [[new Set(state.mappings.map(m => m.lbut)).size, 'Kode LBUT'], [new Set(state.mappings.map(m => m.kbli)).size, 'Kode KBLI'],
      [state.mappings.filter(m => M.active(m)).length, 'Pasangan berlaku'], [pending.length, 'Rekening perlu ESG']]
      .map(([value, label], i) => '<div' + (i === 3 ? ' class="mk-stat-warning"' : '') + '><strong>' + value + '</strong><span>' + label + '</span></div>').join('');
    $('mkPendingCount').textContent = pending.length || '';
    panel.querySelectorAll('[data-mk-tab]').forEach(link => {
      if (link.dataset.mkTab === tab) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    $('mkFilter').hidden = tab !== 'mapping'; $('mkQueueFilter').hidden = tab !== 'penetapan';
    $('mkSearch').placeholder = tab === 'riwayat' ? 'Cari pengguna, kode atau alasan perubahan…' : 'Cari kode, nama LBUT atau KBLI…';
    const q = $('mkSearch').value.trim().toLocaleLowerCase('id-ID');
    const match = values => values.join(' ').toLocaleLowerCase('id-ID').includes(q);
    let headers, rows, intro = '';
    if (tab === 'mapping') {
      const filter = $('mkFilter').value;
      filteredMappings = state.mappings.filter(m => {
        const c = M.reference(m, state);
        return match([m.lbut, m.lbutName, m.kbli, c?.name || '']) &&
          (!filter || filter === 'active' && M.active(m) || filter === 'inactive' && !m.active ||
           filter === 'scheduled' && m.active && !M.active(m) || filter === 'ambiguous' && M.active(m) &&
             new Set(M.candidates(m.lbut, state).map(c => c.kbli)).size > 1);
      });
      headers = ['LBUT sumber', 'KBLI tujuan', 'Masa berlaku', 'Status', 'Aksi'];
      rows = filteredMappings.map(m => [
        '<code>' + h(m.lbut) + '</code><span class="mk-cell-note">' + h(m.lbutName) + '</span>',
        '<code>' + h(m.kbli) + '</code><span class="mk-cell-note">' + h(M.reference(m, state)?.name || '') + '</span>',
        h(m.validFrom || 'Tanpa batas awal') + '<span class="mk-cell-note">s.d. ' + h(m.validTo || 'tanpa batas akhir') + '</span>',
        mappingStatus(m), '<button data-mk-edit="' + h(m.id) + '">Ubah</button>'
      ]);
    } else if (tab === 'penetapan') {
      headers = ['CIF / Nasabah', 'Rekening', 'LBUT', 'KBLI hasil', 'Status', 'Aksi'];
      rows = facilities.filter(row => ($('mkQueueFilter').value === 'all' || M.resolve(row, state).status !== 'mapped') &&
        match([row.customerCif, row.name, row.loan, row.lbut])).map(row => {
        const r = M.resolve(row, state);
        return [h(row.customerCif) + '<span class="mk-cell-note">' + h(row.name) + '</span>', '<code>' + h(row.loan) + '</code>',
          '<code>' + h(row.lbut) + '</code>', r.mapping ? h(r.mapping.kbli) : '—', badge(labels[r.status] || r.status, r.status === 'mapped' ? 'success' : 'warning'),
          '<button data-mk-assign="' + h(row.id) + '">' + (r.candidates.length ? 'Tetapkan KBLI' : 'Tambah mapping') + '</button>'];
      });
      intro = '<p class="mk-note">Penetapan berlaku hanya untuk rekening yang dipilih. Rekening dengan LBUT sama dapat memiliki KBLI berbeda sesuai aktivitasnya. ' +
        'Data simulasi lama memakai kode lima digit; coba CIF 95000001 untuk konversi otomatis dan beberapa kandidat, atau CIF 95000003 untuk mapping yang belum tersedia.</p>';
    } else {
      headers = ['Waktu', 'Pengelola', 'Perubahan', 'Alasan / Rincian'];
      const summary = value => !value ? 'Belum ada' : value.lbut ?
        value.lbut + ' ' + value.lbutName + ' → ' + value.kbli + ' ' + (M.reference(value, state)?.name || '') + ' / ' + (value.active ? 'Aktif' : 'Nonaktif') + ' / ' + (value.validFrom || 'tanpa batas awal') + ' s.d. ' + (value.validTo || 'tanpa batas akhir') :
        value.kbli ? 'KBLI ' + value.kbli : value.code + ' — ' + value.name;
      rows = state.history.filter(r => match([r.actor, r.action, r.reason, r.subject])).map(r => [when(r.at), h(r.actor), h(r.action) + '<span class="mk-cell-note">' + h(r.subject) + '</span>',
        h(r.reason) + '<details><summary>Rincian perubahan</summary>' + (r.changes ? '<p>' + r.counts.new + ' baru, ' + r.counts.updated + ' diperbarui.</p>' +
          r.changes.map(c => '<p>' + h(summary(c.before)) + ' → ' + h(summary(c.after)) + '</p>').join('') :
          '<p>Sebelum: ' + h(summary(r.before)) + '</p><p>Sesudah: ' + h(summary(r.after)) + '</p>') + '</details>']);
    }
    const pages = Math.max(1, Math.ceil(rows.length / 15)); page = Math.min(page, pages - 1);
    $('mkList').innerHTML = intro + table(headers, rows.slice(page * 15, (page + 1) * 15));
    $('mkCount').textContent = rows.length + ' data'; $('mkPage').textContent = (page + 1) + ' / ' + pages;
    $('mkPrev').disabled = page === 0; $('mkNext').disabled = page === pages - 1;
  }
  const field = (id, label, value = '', attrs = '') => '<label for="' + id + '">' + label +
    '<input id="' + id + '" value="' + h(value) + '" ' + attrs + '></label>';
  const reasonField = '<label for="mkReason">Alasan perubahan<textarea id="mkReason" required maxlength="1000" rows="3" placeholder="Jelaskan dasar atau aktivitas yang mendukung perubahan ini"></textarea></label>';
  function openForm(title, fields, operation) {
    $('mkDialogTitle').textContent = title; $('mkFields').innerHTML = fields + reasonField;
    $('mkFormError').textContent = ''; $('mkSave').disabled = false;
    const revision = state.revision;
    $('mkForm').onsubmit = async event => {
      event.preventDefault(); $('mkSave').disabled = true; $('mkFormError').textContent = '';
      try {
        await operation(revision, $('mkReason').value);
        dialog.close(); render(); notify('Perubahan berhasil disimpan. Konversi menggunakan mapping yang berlaku; hasil penilaian historis tetap tersimpan.');
      } catch (error) { $('mkFormError').textContent = error.message; }
      finally { $('mkSave').disabled = false; }
    };
    dialog.showModal();
  }
  function editMapping(id, facility) {
    const m = state.mappings.find(m => m.id === id) || { lbut: facility?.lbut || '', lbutName: facility?.sectorLbut || '', active: true, validFrom: M.today() };
    const value = id => $(id).value;
    openForm(id ? 'Ubah Pemetaan LBUT → KBLI' : 'Tambah Pemetaan LBUT → KBLI',
      '<div class="mk-form-grid">' + field('mkLbut', 'Kode LBUT sumber', m.lbut, 'required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" placeholder="Contoh: 351002"') +
      field('mkLbutName', 'Nama sektor LBUT', m.lbutName, 'required maxlength="200"') +
      field('mkTarget', 'Kode KBLI tujuan', m.kbli, 'required pattern="[0-9]{5}" maxlength="5" inputmode="numeric" placeholder="Contoh: 35101"') +
      field('mkTargetName', 'Nama aktivitas KBLI', M.reference(m, state)?.name, 'required maxlength="500"') + field('mkFrom', 'Berlaku mulai (opsional)', m.validFrom, 'type="date"') +
      field('mkTo', 'Berlaku sampai (opsional)', m.validTo, 'type="date"') + '</div>' +
      '<label class="mk-checkbox"><input type="checkbox" id="mkActive" ' + (m.active ? 'checked' : '') + '> Aktifkan pasangan konversi</label>' +
      '<p class="mk-note">Jika satu LBUT memiliki beberapa KBLI, ESG memilih KBLI untuk setiap rekening. Perubahan pemetaan berlaku untuk semua rekening terkait.</p>',
      (revision, reason) => M.saveMapping({ lbut: value('mkLbut'), lbutName: value('mkLbutName'), kbli: value('mkTarget'),
        kbliName: value('mkTargetName'), validFrom: value('mkFrom'), validTo: value('mkTo'), active: $('mkActive').checked }, id, revision, reason));
    $('mkTarget').oninput = () => {
      const existing = state.mappings.find(row => row.kbli === value('mkTarget'));
      $('mkTargetName').value = M.reference(existing || { kbli: value('mkTarget'), version: '2017' }, state)?.name || '';
    };
  }
  function assignFacility(id) {
    const row = realFacilities().find(r => r.id === id); if (!row) return;
    const result = M.resolve(row, state);
    if (!result.candidates.length) { editMapping(null, row); return; }
    openForm('Tetapkan KBLI per Rekening', '<p class="mk-note"><b>' + h(row.name) + '</b><br>CIF ' + h(row.customerCif) + ' / ' + h(row.loan) + ' / LBUT ' + h(row.lbut) + '</p>' +
      '<label for="mkAssignment">KBLI sesuai aktivitas yang dibiayai<select id="mkAssignment" required><option value="">Pilih KBLI</option>' +
      result.candidates.map(m => '<option value="' + h(m.id) + '">' + h(m.kbli + ' — ' + (M.reference(m, state)?.name || '')) + '</option>').join('') + '</select></label>' +
      '<p class="mk-note">Hanya rekening ini yang diperbarui. Cantumkan aktivitas dan dasar penetapan pada alasan.</p>',
      (revision, reason) => M.assign(row, $('mkAssignment').value, revision, reason));
    if (result.assignment) $('mkAssignment').value = result.mapping.id;
  }
  $('mkAdd').onclick = () => editMapping();
  $('mkList').onclick = event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.dataset.mkEdit) editMapping(button.dataset.mkEdit);
    if (button.dataset.mkAssign) assignFacility(button.dataset.mkAssign);
  };
  for (const id of ['mkSearch', 'mkFilter', 'mkQueueFilter']) $(id).addEventListener('input', () => { page = 0; render(); });
  $('mkClear').onclick = () => { $('mkSearch').value = $('mkFilter').value = ''; $('mkQueueFilter').value = 'pending'; page = 0; render(); };
  $('mkPrev').onclick = () => { page--; render(); }; $('mkNext').onclick = () => { page++; render(); };
  $('mkExport').onclick = () => {
    const data = M.read();
    const rows = [LbutKbliExcel.headers, ...data.mappings.map(m => [m.id, m.lbut, m.lbutName, m.kbli, M.reference(m, data)?.name || '',
      m.active ? 'Ya' : 'Tidak', m.validFrom, m.validTo])];
    downloadFile(xlsx(rows, [], 'Master LBUT KBLI'), 'Master_LBUT_KBLI_' + M.today() + '.xlsx');
  };
  $('mkTemplate').onclick = () => downloadFile(xlsx([LbutKbliExcel.headers,
    ['', '071000', 'Pertambangan pasir besi dan bijih besi', '07101', 'Pertambangan Pasir Besi', 'Ya', '', '']], [], 'Pemetaan LBUT KBLI'), 'Template_Pemetaan_LBUT_KBLI.xlsx');
  $('mkUpload').onclick = () => $('mkFile').click();
  $('mkFile').onchange = async event => {
    const file = event.target.files[0]; if (!file) return;
    event.target.value = ''; $('mkUpload').disabled = true;
    const preview = $('mkImportPreview');
    preview.hidden = false; preview.textContent = 'Membaca dan memeriksa berkas Excel…';
    try {
      const parsed = await LbutKbliExcel.read(file), base = M.read();
      const revision = base.revision, plan = M.previewImport(parsed.rows, base, file.name);
      const errors = [...parsed.errors, ...plan.errors], counts = plan.counts;
      const changed = (counts.new || 0) + (counts.updated || 0);
      const mappingCell = m => !m ? 'Belum ada' : '<code>' + h(m.lbut) + ' → ' + h(m.kbli) + '</code>' +
        '<span class="mk-cell-note">' + h(m.lbutName) + '</span><span class="mk-cell-note">' + h(M.reference(m, base)?.name || '') + '</span>' +
        badge(m.active ? 'Aktif' : 'Nonaktif', m.active ? 'success' : 'muted') +
        '<small>' + h(m.validFrom || 'Tanpa batas awal') + ' s.d. ' + h(m.validTo || 'tanpa batas akhir') + '</small>';
      preview.innerHTML = '<h2>Pratinjau Unggahan Excel</h2><p>' + h(file.name) + ' • Lembar ' + h(parsed.sheet) + '</p>' +
        '<p><b>' + (counts.new || 0) + ' baru</b> · <b>' + (counts.updated || 0) + ' diperbarui</b> · ' + (counts.unchanged || 0) + ' tetap</p>' +
        '<p class="mk-note">Unggahan menambah atau memperbarui pasangan yang tercantum. Pasangan lainnya tetap tersimpan. Untuk mengubah kode pada pasangan yang sudah ada, pertahankan ID Pemetaan dari Unduh Excel. ID kosong digunakan untuk menambah atau mencocokkan pasangan LBUT–KBLI.</p>' +
        parsed.warnings.map(w => '<p class="mk-note">' + h(w) + '</p>').join('') +
        (parsed.skipped.length ? '<details class="mk-import-warning"><summary>' + parsed.skipped.length + ' baris sumber dilewati karena LBUT belum tersedia</summary>' +
          table(['Baris Excel', 'Keterangan'], parsed.skipped.map(e => [h(e.line), h(e.message)])) + '</details>' : '') +
        (errors.length ? '<div class="mk-import-error"><b>' + errors.length + ' masalah harus diperbaiki sebelum data diterapkan.</b>' +
          table(['Baris Excel', 'Masalah'], errors.slice(0, 30).map(e => [h(e.line), h(e.message)])) + '</div>' : '') +
        table(['Baris', 'Pemetaan sebelum', 'Pemetaan sesudah', 'Status perubahan'], [...plan.operations].sort((a, b) =>
          Number(a.kind === 'unchanged') - Number(b.kind === 'unchanged')).slice(0, 20).map(o => [
          h(o.line), mappingCell(o.before), mappingCell(o.after),
          badge({ new: 'Baru', updated: 'Diperbarui', unchanged: 'Tetap' }[o.kind], o.kind === 'unchanged' ? 'muted' : 'success')])) +
        (plan.operations.length > 20 ? '<p>Menampilkan 20 dari ' + plan.operations.length + ' pasangan.</p>' : '') +
        (!changed && !errors.length ? '<p>Tidak ada perubahan untuk diterapkan.</p>' : '') +
        '<label class="mk-import-reason" for="mkImportReason">Alasan pembaruan<textarea id="mkImportReason" rows="2" maxlength="1000" placeholder="Contoh: Pembaruan mapping periode berjalan"></textarea></label>' +
        '<p id="mkImportError" role="alert"></p><div class="mk-actions"><button id="mkImportCancel">Batal</button><button id="mkImportApply" class="mk-primary" ' +
        (errors.length || !changed ? 'disabled' : '') + '>Terapkan ' + changed + ' Perubahan</button></div>';
      $('mkImportCancel').onclick = () => { preview.hidden = true; preview.replaceChildren(); };
      $('mkImportApply').onclick = async () => {
        $('mkImportApply').disabled = true; $('mkImportError').textContent = '';
        try {
          await M.importMappings(parsed.rows, revision, $('mkImportReason').value, file.name);
          preview.hidden = true; preview.replaceChildren(); page = 0; render();
          notify('Unggahan berhasil diterapkan: ' + counts.new + ' pasangan baru dan ' + counts.updated + ' diperbarui.');
        } catch (error) { $('mkImportError').textContent = error.message; $('mkImportApply').disabled = false; }
      };
    } catch (error) {
      preview.innerHTML = '<h2>Unggahan belum dapat diproses</h2><p class="mk-import-error">' +
        h(['RangeError', 'TypeError'].includes(error.name) ? 'Berkas .xlsx tidak valid atau rusak. Gunakan Template Excel.' : error.message) +
        '</p><p>Data master belum berubah.</p><button id="mkImportCancel">Tutup</button>';
      $('mkImportCancel').onclick = () => { preview.hidden = true; preview.replaceChildren(); };
    } finally { $('mkUpload').disabled = false; }
    preview.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  function route() {
    if (location.hash === '#kbli-referensi') { history.replaceState(null, '', '#kbli'); tab = 'mapping'; }
    const match = /^#kbli(?:-(penetapan|riwayat))?$/.exec(location.hash);
    if (!match) return;
    const next = match[1] || 'mapping';
    if (next !== tab) { tab = next; page = 0; $('mkSearch').value = ''; }
    render();
  }
  window.addEventListener('hashchange', route); route(); render();
})();
