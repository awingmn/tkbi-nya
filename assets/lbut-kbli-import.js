'use strict';

const LbutKbliExcel = (() => {
  const headers = ['ID Pemetaan', 'Kode LBUT', 'Nama LBUT', 'Kode KBLI', 'Nama KBLI', 'Aktif', 'Berlaku mulai', 'Berlaku sampai'];
  const all = (node, tag) => [...node.getElementsByTagNameNS('*', tag)];
  const normalized = value => String(value).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  async function read(file) {
    if (!/\.xlsx$/i.test(file.name) || file.size > 20000000 || !file.size)
      throw Error('Gunakan berkas Excel .xlsx dengan ukuran maksimal 20 MB.');
    const bytes = new Uint8Array(await file.arrayBuffer()), view = new DataView(bytes.buffer), decoder = new TextDecoder();
    const u16 = i => view.getUint16(i, true), u32 = i => view.getUint32(i, true);
    let end = bytes.length - 22;
    for (; end >= Math.max(0, bytes.length - 65557); end--) if (u32(end) === 0x06054b50) break;
    if (end < Math.max(0, bytes.length - 65557) || u16(end + 4) || u16(end + 6)) throw Error('Struktur Excel tidak didukung.');
    const entries = new Map();
    let offset = u32(end + 16);
    if (u16(end + 10) > 10000) throw Error('Berkas memuat terlalu banyak bagian.');
    for (let count = u16(end + 10); count--; ) {
      if (u32(offset) !== 0x02014b50) throw Error('Direktori Excel tidak valid.');
      const name = decoder.decode(bytes.slice(offset + 46, offset + 46 + u16(offset + 28)));
      if (entries.has(name)) throw Error('Berkas memiliki bagian ganda.');
      entries.set(name, { method: u16(offset + 10), flags: u16(offset + 8), size: u32(offset + 24),
        compressed: u32(offset + 20), local: u32(offset + 42) });
      offset += 46 + u16(offset + 28) + u16(offset + 30) + u16(offset + 32);
    }
    let expanded = 0;
    async function xml(path) {
      const e = entries.get(path);
      if (!e || e.size > 32000000 || e.flags & 1 || ![0, 8].includes(e.method)) throw Error('Bagian Excel tidak tersedia, terenkripsi, atau terlalu besar.');
      if (u32(e.local) !== 0x04034b50) throw Error('Struktur bagian Excel tidak valid.');
      const start = e.local + 30 + u16(e.local + 26) + u16(e.local + 28);
      if (start + e.compressed > bytes.length) throw Error('Berkas Excel tidak lengkap.');
      let stream = new Blob([bytes.slice(start, start + e.compressed)]).stream();
      if (e.method === 8) stream = stream.pipeThrough(new DecompressionStream('deflate-raw'));
      const reader = stream.getReader(), parts = [];
      let size = 0;
      while (true) {
        const { value, done } = await reader.read(); if (done) break;
        size += value.length; expanded += value.length;
        if (size > 32000000 || expanded > 64000000) { await reader.cancel(); throw Error('Isi Excel melebihi batas pemrosesan.'); }
        parts.push(value);
      }
      const text = await new Blob(parts).text();
      if (/<!DOCTYPE|<!ENTITY/i.test(text)) throw Error('Format XML Excel tidak didukung.');
      const doc = new DOMParser().parseFromString(text, 'application/xml');
      if (doc.querySelector('parsererror')) throw Error('XML pada berkas Excel rusak.');
      return doc;
    }
    const workbook = await xml('xl/workbook.xml'), sheets = all(workbook, 'sheet');
    const relationships = all(await xml('xl/_rels/workbook.xml.rels'), 'Relationship');
    const sourceSheet = sheets.find(s => s.getAttribute('name').trim().toUpperCase() === 'KBLI OJK');
    const sheet = sourceSheet || sheets.find(s => /^(MASTER LBUT KBLI|PEMETAAN LBUT KBLI)$/i.test(s.getAttribute('name'))) || sheets[0];
    if (!sheet) throw Error('Berkas tidak memiliki lembar data.');
    const relation = relationships.find(r => r.getAttribute('Id') === sheet.getAttribute('r:id'));
    if (!relation || relation.getAttribute('TargetMode') === 'External') throw Error('Lembar Excel tidak valid.');
    const target = relation.getAttribute('Target');
    const sheetPath = new URL(target, 'https://xlsx.local/xl/workbook.xml').pathname.slice(1);
    const strings = entries.has('xl/sharedStrings.xml') ? all(await xml('xl/sharedStrings.xml'), 'si').map(n => all(n, 't').map(t => t.textContent).join('')) : [];
    const value = cell => {
      if (!cell) return '';
      const raw = all(cell, 'v')[0]?.textContent || '', type = cell.getAttribute('t');
      return (type === 's' ? strings[Number(raw)] || '' : type === 'inlineStr' ? all(cell, 't').map(t => t.textContent).join('') : raw).trim();
    };
    const fields = { IDPEMETAAN: 'id', KODELBUT: 'lbut', NAMALBUT: 'lbutName', KODEKBLI: 'kbli', NAMAKBLI: 'kbliName',
      AKTIF: 'active', BERLAKUMULAI: 'validFrom', BERLAKUSAMPAI: 'validTo', VERSIKBLI: 'version' };
    const rows = [], errors = [], skipped = [], warnings = [];
    const sourcePairs = new Map();
    let columns, duplicates = 0, numericCodes = 0;
    const is1904 = ['1', 'true'].includes(all(workbook, 'workbookPr')[0]?.getAttribute('date1904'));
    function code(cell, width) {
      const raw = value(cell);
      if (cell && (!cell.getAttribute('t') || cell.getAttribute('t') === 'n') && /^\d+$/.test(raw) && raw.length < width) {
        numericCodes++; return raw.padStart(width, '0');
      }
      return raw;
    }
    function date(cell) {
      const raw = value(cell);
      if (!raw) return '';
      if ((!cell.getAttribute('t') || cell.getAttribute('t') === 'n') && /^\d+(?:\.\d+)?$/.test(raw)) {
        const serial = Number(raw);
        if (serial < 1 || serial > 2958465) throw Error('Tanggal Excel tidak valid.');
        return new Date(Date.UTC(is1904 ? 1904 : 1899, is1904 ? 0 : 11, is1904 ? 1 : 30) + Math.floor(serial) * 86400000).toISOString().slice(0, 10);
      }
      if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
      throw Error('Gunakan tanggal Excel atau teks YYYY-MM-DD.');
    }
    function column(index) {
      let name = '';
      for (index++; index; index = Math.floor((index - 1) / 26)) name = String.fromCharCode(65 + (index - 1) % 26) + name;
      return name;
    }
    for (const row of all(await xml(sheetPath), 'row')) {
      const line = row.getAttribute('r');
      const cells = new Map(all(row, 'c').map((c, i) => [(c.getAttribute('r') || column(i)).replace(/[0-9]/g, ''), c]));
      if (sourceSheet && Number(line) < 4) continue;
      if (!sourceSheet && !columns) {
        const found = new Map([...cells].map(([col, c]) => [normalized(value(c)), col]));
        if (!found.has('KODELBUT') || !found.has('KODEKBLI')) continue;
        const names = [...cells.values()].map(c => normalized(value(c))).filter(name => fields[name]);
        if (new Set(names).size !== names.length) throw Error('Header kolom pemetaan muncul lebih dari sekali. Gunakan Template Excel.');
        if (!found.has('NAMALBUT') || !found.has('NAMAKBLI')) throw Error('Kolom wajib: Kode LBUT, Nama LBUT, Kode KBLI, Nama KBLI. Gunakan Template Excel.');
        columns = Object.fromEntries([...found].filter(([name]) => fields[name]).map(([name, col]) => [fields[name], col]));
        continue;
      }
      if (![...cells.values()].some(c => value(c))) continue;
      try {
        const selected = sourceSheet ? { lbut: 'E', lbutName: 'F', kbli: 'C', kbliName: 'D' } : columns;
        if (!selected) continue;
        if (sourceSheet && !/^\d{5}$/.test(code(cells.get('C'), 5))) continue;
        if (sourceSheet && ['', '#N/A'].includes(value(cells.get('E')))) {
          skipped.push({ line, message: 'LBUT belum tersedia untuk KBLI ' + value(cells.get('C')) }); continue;
        }
        const item = { line };
        for (const [field, col] of Object.entries(selected)) {
          const cell = cells.get(col);
          if (cell && (all(cell, 'f').length || cell.getAttribute('t') === 'e')) throw Error('Kolom pemetaan mengandung rumus atau kesalahan Excel. Gunakan nilai biasa.');
          if (field === 'lbut' || field === 'kbli') item[field] = code(cell, field === 'lbut' ? 6 : 5);
          else if (field === 'validFrom' || field === 'validTo') item[field] = date(cell);
          else if (field === 'active') {
            const v = normalized(value(cell));
            if (!['YA', 'TIDAK', 'AKTIF', 'NONAKTIF', 'TRUE', 'FALSE', '1', '0', ''].includes(v)) throw Error('Status Aktif harus Ya atau Tidak.');
            if (v) item.active = ['YA', 'AKTIF', 'TRUE', '1'].includes(v);
          } else item[field] = value(cell);
        }
        if (!/^\d{6}$/.test(item.lbut) || !/^\d{5}$/.test(item.kbli)) throw Error('Kode LBUT harus enam digit dan KBLI lima digit.');
        if (sourceSheet) {
          item.sourceRows = [Number(line)];
          item.contexts = [{ sector: value(cells.get('G')), table: value(cells.get('K')), book: value(cells.get('M')), page: value(cells.get('L')) }];
          const key = item.lbut + ':' + item.kbli, prior = sourcePairs.get(key);
          if (prior) {
            prior.sourceRows.push(Number(line));
            if (!prior.contexts.some(c => JSON.stringify(c) === JSON.stringify(item.contexts[0]))) prior.contexts.push(item.contexts[0]);
            duplicates++; continue;
          }
          sourcePairs.set(key, item);
        }
        rows.push(item);
        if (rows.length > 5000) throw Error('Berkas melebihi 5.000 pasangan pemetaan.');
      } catch (error) { errors.push({ line, message: error.message }); }
      if (rows.length > 5000) break;
    }
    if (!sourceSheet && !columns) throw Error('Header pemetaan tidak ditemukan. Gunakan Template Excel atau lembar KBLI OJK.');
    if (!rows.length && !errors.length) throw Error('Tidak ada pasangan konversi yang dapat dibaca.');
    if (numericCodes) warnings.push(numericCodes + ' kode numerik dilengkapi nol di depan sesuai panjang kode.');
    if (duplicates) warnings.push(duplicates + ' baris pasangan berulang pada KBLI OJK digabung; seluruh konteks sumber dipertahankan.');
    return { rows, errors, skipped, warnings, sheet: sheet.getAttribute('name'), source: file.name };
  }
  return { read, headers };
})();
