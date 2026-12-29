# Modul konversi LBUT ke KBLI

Modul ini mengikuti pembagian tugas pada kode partner. Website menggunakan data bawaan yang sudah tersedia. Skrip Python hanya diperlukan jika pengembang ingin membuat ulang data bawaan dari buku kerja sumber.

| Berkas | Fungsi |
|---|---|
| `scripts/build-lbut-kbli-seed.py` | Skrip Python asli untuk membaca lembar KBLI OJK |
| `assets/lbut-kbli-data.js` | Data awal dari partner, berisi 669 pasangan LBUT–KBLI dan katalog 711 KBLI |
| `assets/lbut-kbli.js` | Memilih konversi aktif, menyimpan penetapan ESG, dan memeriksa versi |
| `assets/lbut-kbli-admin.js` | Tampilan Master KBLI untuk ESG |
| `assets/lbut-kbli-import.js` | Pengolahan berkas Excel dari menu ESG |
| `assets/lbut-kbli.css` | Tampilan modul yang mengikuti Lato dari website |
| `tests/` | Pengujian logika, alur browser, dan impor Excel |

## Memperbarui data

Untuk penggunaan sehari-hari, gunakan Kelola Kriteria → Master KBLI. Perubahan lewat menu disimpan dalam profil browser. Data tersimpan tersebut tetap didahulukan jika data awal di berkas JavaScript diganti.

Untuk menyiapkan data awal baru, jalankan perintah berikut dari folder utama TKBI_Assessment_2. Ganti nama contoh dengan lokasi berkas sumber.

```sh
python modules/lbut-kbli/scripts/build-lbut-kbli-seed.py "sumber.xlsx" --output "pratinjau-kbli.js"
```

Di Windows, perintah `py` juga bisa digunakan. Skrip menggunakan pustaka standar Python 3. Hasil pratinjau disimpan terpisah agar data aktif aman. Periksa jumlah kode, pasangan, dan baris yang dikecualikan. Setelah sesuai, cadangkan berkas lama lalu salin hasil ke `modules/lbut-kbli/assets/lbut-kbli-data.js`. Uji di profil browser baru agar tidak menghapus penyimpanan pengguna.

Buku kerja sumber asli tidak disertakan dalam ZIP partner. Skrip membaca lembar `KBLI OJK` mulai baris 4. Kolom C dan D berisi kode serta nama KBLI, E dan F kode serta nama LBUT, G sektor, K tabel, L halaman, dan M buku. Simpan kode sebagai teks agar nol awal tetap terbaca. Skrip asli memerlukan `xl/sharedStrings.xml` di dalam XLSX dan memakai label versi KBLI 2017. Templat impor dari menu ESG memiliki format tersendiri.

## Integrasi dan pengujian

Pertahankan lokasi folder modul di dalam proyek. Halaman HTML memuat data dan layanan konversi setelah model utama. Di luar folder modul, `assets/model.js` mengelompokkan fasilitas, `assets/assessment-bridge.js` menghubungkan hasil konversi ke penilaian, dan `assets/territory-admin.js` mengatur navigasi submenu.

Jalankan uji data bawaan dari folder utama menggunakan Node.js. Pengujian ini mengacu pada data contoh partner.

```sh
node --test modules/lbut-kbli/tests/lbut-kbli.test.cjs
```

Untuk dua pengujian browser, gunakan Playwright dan Chromium dengan server lokal pada port 8000 serta profil uji terpisah.

```sh
node modules/lbut-kbli/tests/lbut-kbli-browser.cjs
node modules/lbut-kbli/tests/lbut-kbli-import-browser.cjs
```
