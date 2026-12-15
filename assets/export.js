'use strict';

const categoryCode = category => categories.includes(category) ? 3 - categories.indexOf(category) : '';
const categoryDisplay = category => categoryCode(category) ? categoryCode(category) + '-' + category : category;
function criteriaSummary(row) {
  const lookup = Object.fromEntries((row.path || []).map(step => [step.key, step]));
  const consumer = row.method === 'Konsumtif';
  const dnsh = lookup.dnshTransition || lookup.dnshGreen;
  const plan = lookup.rmtPlanTransition || lookup.rmtPlanGreen;
  const impact = lookup.rmtImpactTransition || lookup.rmtImpactGreen;
  const social = lookup.socialGreen || lookup.socialTransition;
  const yesNo = step => step ? step.yes ? 'Memenuhi' : 'Tidak Memenuhi' : 'N/A';
  let technical = 'N/A';
  if (consumer && lookup.product3) technical = ['product1', 'product2', 'product3'].every(key => lookup[key]?.yes)
    ? 'Hijau' : lookup.productTransition?.yes ? 'Transisi' : 'Tidak Memenuhi';
  else if (lookup.green) technical = lookup.green.yes ? 'Hijau' : lookup.transition?.yes ? 'Transisi' : 'Tidak Memenuhi';
  let rmt = 'N/A';
  if (dnsh) rmt = dnsh.yes ? 'Tidak Diperlukan' : impact?.yes ? 'Dilaksanakan - Pulih' :
    plan?.yes ? 'Rencana RMT ≤ 5 Tahun' : 'Tidak Memenuhi';
  return { technical, dnsh: yesNo(dnsh), social: yesNo(social), rmt, plan: plan?.plan, duration: plan?.duration };
}
const recapGroups = [
  ['Form Penilaian TKBI', [
    ['No. CIF', r => r.customerCif ?? r.debtorId], ['Nama Debitur', r => r.name], ['No. Loan / Rekening', r => r.loan],
    ['Nama Grup', r => r.group], ['Region', r => r.region || '-'], ['Area', r => r.area || '-'],
    ['Cabang', r => r.branch || '-'], ['Kode LBUT', r => r.lbut], ['Kode KBLI', r => r.kbli?.split(' ')[0]],
    ['Sektor LBUT', r => r.sectorLbut], ['Sektor TKBI', r => r.sector], ['EO Utama', r => r.eo],
  ]],
  ['Perhitungan Emisi GRK Nasabah', [
    ['Emisi Scope 1 (tCO₂e)', r => r.emission?.scope1], ['Emisi Scope 2 (tCO₂e)', r => r.emission?.scope2],
    ['Emisi Scope 3 (tCO₂e)', r => r.emission?.scope3], ['Pengurangan Emisi (tCO₂e)', r => r.emission?.reduction],
    ['Total Emisi Debitur (tCO₂e)', r => r.emission?.total], ['Emisi Pembiayaan (tCO₂e)', r => r.emission?.financed],
    ['Kualitas Data', r => r.emission?.tier], ['Verifikator Eksternal', r => r.emission?.verified],
  ]],
  ['Hasil Pemenuhan Kriteria', [
    ['Metode Penilaian', r => r.method], ['Jenis Produk Konsumtif', r => productData[r.product]?.name || '-'],
    ['Kriteria Teknis EO Utama', r => criteriaSummary(r).technical], ['Status DNSH', r => criteriaSummary(r).dnsh],
    ['Status RMT', r => criteriaSummary(r).rmt], ['Rencana RMT', r => criteriaSummary(r).plan || '-'],
    ['Jangka Waktu RMT (tahun)', r => criteriaSummary(r).duration ?? '-'],
    ['Status Aspek Sosial', r => criteriaSummary(r).social],
  ]],
  ['Hasil Klasifikasi', [
    ['Kategori TKBI Sebelumnya', r => categoryDisplay(r.previous)], ['Kategori TKBI Akhir', r => categoryDisplay(r.result)],
    ['Perubahan Klasifikasi', r => !categoryCode(r.previous) || !categoryCode(r.result) ? '-' :
      r.previous === r.result ? 'Tetap' : categoryCode(r.previous) + ' → ' + categoryCode(r.result)],
    ['Outstanding (OS) Pembiayaan (Rp)', r => r.outstanding],
  ]],
  ['Riwayat Penilaian Nasabah', [
    ['PIC Unit Bisnis', r => r.assessor], ['Tanggal Submit', r => r.createdAt],
    ['PIC Verifikator Financing Risk', r => r.verifier], ['Tanggal Verifikasi', r => r.verifiedAt],
    ['PIC Validator Unit ESG', r => r.approver], ['Tanggal Persetujuan Akhir', r => r.approvedAt],
  ]],
];
const recapFields = recapGroups.flatMap(([, fields]) => fields);
const xml = value => String(value ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
  .replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));
const utf8 = new TextEncoder();
const zipHeader = (length, fields) => {
  const bytes = new Uint8Array(length);
  const data = new DataView(bytes.buffer);
  for (const [offset, value, size] of fields) {
    if (size === 2) data.setUint16(offset, value, true);
    else data.setUint32(offset, value, true);
  }
  return bytes;
};
// OOXML accepts uncompressed ZIP entries, so Excel export works offline.
function zipParts(files) {
  const parts = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [path, content] of Object.entries(files)) {
    const name = utf8.encode(path), bytes = utf8.encode(content);
    let crc = -1;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    crc ^= -1;
    const local = zipHeader(30, [[0, 0x04034b50], [4, 20, 2], [12, 33, 2], [14, crc],
      [18, bytes.length], [22, bytes.length], [26, name.length, 2]]);
    const central = zipHeader(46, [[0, 0x02014b50], [4, 20, 2], [6, 20, 2], [14, 33, 2], [16, crc],
      [20, bytes.length], [24, bytes.length], [28, name.length, 2], [42, offset]]);
    parts.push(local, name, bytes);
    directory.push(central, name);
    offset += local.length + name.length + bytes.length;
    directorySize += central.length + name.length;
  }
  const count = Object.keys(files).length;
  return [...parts, ...directory, zipHeader(22, [[0, 0x06054b50], [8, count, 2], [10, count, 2],
    [12, directorySize], [16, offset]])];
}
function xlsx(rows, watermark) {
  const ns = 'http://schemas.openxmlformats.org';
  const main = ns + '/spreadsheetml/2006/main';
  const rel = ns + '/officeDocument/2006/relationships';
  const pkg = ns + '/package/2006';
  const sheets = watermark.length ? [rows, watermark] : [rows];
  const names = ['Rekapitulasi', 'Watermark'];
  const files = {
    '[Content_Types].xml': '<Types xmlns="' + pkg + '/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      sheets.map((_, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + '</Types>',
    '_rels/.rels': '<Relationships xmlns="' + pkg + '/relationships"><Relationship Id="rId1" Type="' + rel + '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    'xl/workbook.xml': '<workbook xmlns="' + main + '" xmlns:r="' + rel + '"><sheets>' +
      sheets.map((_, i) => '<sheet name="' + names[i] + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>',
    'xl/_rels/workbook.xml.rels': '<Relationships xmlns="' + pkg + '/relationships">' +
      sheets.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + rel + '/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '</Relationships>',
  };
  sheets.forEach((sheet, i) => {
    files['xl/worksheets/sheet' + (i + 1) + '.xml'] = '<worksheet xmlns="' + main + '"><sheetData>' +
      sheet.map((row, j) => '<row r="' + (j + 1) + '">' + row.map(value => typeof value === 'number' && Number.isFinite(value)
        ? '<c><v>' + value + '</v></c>'
        : '<c t="inlineStr"><is><t xml:space="preserve">' + xml(value) + '</t></is></c>').join('') + '</row>').join('') +
      '</sheetData></worksheet>';
  });
  return new Blob(zipParts(files), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function exportRecap(records, account, format) {
  const rows = [recapFields.map(field => field[0]), ...records.map(row => recapFields.map(field => field[1](row)))];
  const watermark = account.role === 'esg' ? [] : [['Nama pengguna', account.name], ['NIP / ID', account.nip], ['Jabatan / Unit Kerja', account.unit]];
  const delimited = (table, separator) => table.map(row => row.map(value => {
    const text = String(value ?? '');
    const safe = typeof value !== 'number' && /^[\s\uFEFF]*[=+\-@\t\r]/.test(text) ? "'" + text : text;
    return '"' + safe.replace(/"/g, '""') + '"';
  }).join(separator)).join('\r\n') + '\r\n';
  const blob = format === 'xlsx' ? xlsx(rows, watermark) : new Blob(
    ['\uFEFF', delimited([...watermark, ...rows], format === 'csv' ? ',' : '\t')],
    { type: format === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Rekapitulasi-TKBI-' + account.code + '-' + localDate().dayKey + '.' + format;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
