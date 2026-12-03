// -------------------------------------------------------------------------
        // 1. MANDATORY NULL-SAFE DOM HELPERS (ZERO RUNTIME ERRORS)
        // -------------------------------------------------------------------------
        function setSafeText(id, value) {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = value;
            }
        }

        function setSafeHtml(id, html) {
            const el = document.getElementById(id);
            if (el) {
                el.innerHTML = html;
            }
        }

        // -------------------------------------------------------------------------
        // 2. ROLE CONFIGURATIONS & REALISTIC TKBI INBOX DATASETS (10+ PER ROLE)
        // -------------------------------------------------------------------------
        const ROLE_CONFIGS = {
            CRR: {
                roleCode: 'CRR',
                roleTitle: 'Financing Risk',
                userName: 'Asyrafi Malik',
                userSubtitle: '2nd Line Risk Reviewer',
                initials: 'AM',
                defaultActionUrl: 'review.html',
                defaultActionLabel: 'Buka Halaman Review',
                navItems: [
                    { label: 'Overview', href: 'overview.html', icon: 'grid' },
                    { label: 'Review', href: 'review.html', icon: 'check' },
                    { label: 'Rekap', href: 'rekap.html', icon: 'chart' },
                    { label: 'Riwayat', href: 'riwayat.html', icon: 'clock' },
                    { label: 'Pesan Masuk', href: 'pesanMasuk.html', icon: 'mail', active: true }
                ]
            },
            CB1: {
                roleCode: 'CB1',
                roleTitle: 'Unit Bisnis',
                userName: 'Rendra Pratama',
                userSubtitle: 'Unit Bisnis • CB1G',
                initials: 'RP',
                defaultActionUrl: 'penilaian.html',
                defaultActionLabel: 'Buka Form Penilaian',
                navItems: [
                    { label: 'Overview', href: 'overview.html', icon: 'grid' },
                    { label: 'Penilaian', href: 'penilaian.html', icon: 'edit' },
                    { label: 'Rekap', href: 'rekap.html', icon: 'chart' },
                    { label: 'Riwayat', href: 'riwayat.html', icon: 'clock' },
                    { label: 'Pesan Masuk', href: 'pesanMasuk.html', icon: 'mail', active: true }
                ]
            },
            ESG: {
                roleCode: 'ESG',
                roleTitle: 'Unit ESG',
                userName: 'Dina Maharani',
                userSubtitle: 'ESG Validator & Master Kriteria',
                initials: 'DM',
                defaultActionUrl: 'review.html',
                defaultActionLabel: 'Buka Validasi ESG',
                navItems: [
                    { label: 'Overview', href: 'overview.html', icon: 'grid' },
                    { label: 'Kelola Kriteria', href: 'kelola_kriteria.html', icon: 'sliders' },
                    { label: 'Review', href: 'review.html', icon: 'check' },
                    { label: 'Rekap', href: 'rekap.html', icon: 'chart' },
                    { label: 'Riwayat', href: 'riwayat.html', icon: 'clock' },
                    { label: 'Pesan Masuk', href: 'pesanMasuk.html', icon: 'mail', active: true }
                ]
            }
        };

        const INBOX_DATA_BY_ROLE = {
            CRR: [
                {
                    id: 'CRR-MSG-01',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Rendra Pratama',
                    senderUnit: 'Unit Bisnis CB1G',
                    group: 'CB1G',
                    cif: '50000805',
                    debitur: 'PT Bangsa Bunga',
                    kbli: '01111',
                    tkbiClass: '3-Hijau',
                    subject: 'Pengajuan Review Baru: Asesmen TSC & DNSH PT Bangsa Bunga',
                    preview: 'Mohon verifikasi lini kedua atas pengajuan fasilitas modal kerja pertanian berkelanjutan dengan sertifikasi ISPO/RSPO.',
                    time: '10:24 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Review Asesmen Debitur',
                    thread: [
                        {
                            author: 'Rendra Pratama (Unit Bisnis CB1G)',
                            time: 'Hari ini, 10:24 WIB',
                            body: 'Yth. Tim Financing Risk CRR, kami telah mengirimkan asesmen TKBI untuk PT Bangsa Bunga (CIF 50000805, KBLI 01111). Seluruh kriteria TSC, DNSH keanekaragaman hayati, serta aspek sosial telah dilengkapi dokumen audit lingkungan.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-02',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Dina Maharani',
                    senderUnit: 'Unit ESG Validator',
                    group: 'ESG',
                    cif: '50001124',
                    debitur: 'PT Tambang Mineral Sejahtera',
                    kbli: '07295',
                    tkbiClass: '2-Transisi',
                    subject: 'Eskalasi Validasi ESG: Rencana Dekarbonisasi & RMT Smelter Nikel',
                    preview: 'Unit ESG meminta konfirmasi CRR atas jadwal milestone penurunan intensitas emisi Scope 1 & 2 pada dokumen RMT.',
                    time: '09:50 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Buka Lembar Review ESG',
                    thread: [
                        {
                            author: 'Dina Maharani (Unit ESG)',
                            time: 'Hari ini, 09:50 WIB',
                            body: 'Mohon bantuan konfirmasi dari sisi 2nd Line Risk terkait komitmen target penurunan emisi 2030 pada proyek smelter PT Tambang Mineral Sejahtera agar klasifikasi 2-Transisi dapat difinalisasi.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-03',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Siti Nurhaliza',
                    senderUnit: 'Unit Bisnis CB1G',
                    group: 'CB1G',
                    cif: '50000912',
                    debitur: 'PT Surya Nusantara Energi',
                    kbli: '35111',
                    tkbiClass: '3-Hijau',
                    subject: 'Tanggapan Revisi Dokumen AMDAL & Kapasitas PLTS Terapung 45 MW',
                    preview: 'Dokumen persetujuan lingkungan UKL-UPL terbaru telah diunggah kembali sesuai catatan revisi CRR kemarin.',
                    time: '09:12 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Verifikasi Ulang Dokumen',
                    thread: [
                        {
                            author: 'Asyrafi Malik (Financing Risk CRR)',
                            time: 'Kemarin, 15:40 WIB',
                            body: 'Harap lampirkan surat persetujuan lingkungan terbaru untuk verifikasi kriteria DNSH Pencegahan Polusi.'
                        },
                        {
                            author: 'Siti Nurhaliza (Unit Bisnis CB1G)',
                            time: 'Hari ini, 09:12 WIB',
                            body: 'Terima kasih atas catatannya. Dokumen UKL-UPL yang telah dilegalisasi sudah kami unggah pada tab DNSH.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-04',
                    unread: true,
                    category: 'INFO',
                    senderName: 'Sistem Master TKBI',
                    senderUnit: 'Unit ESG Governance',
                    group: 'ESG',
                    cif: 'MASTER-01111',
                    debitur: 'Pembaruan Master Kriteria KBLI 01111',
                    kbli: '01111',
                    tkbiClass: '3-Hijau',
                    subject: 'Pembaruan Parameter Ambang Batas Emisi Lahan Gambut KBLI 01111',
                    preview: 'Unit ESG telah menerbitkan versi v2.4 kriteria penilaian sektor Pertanian Jagung & Tanaman Pangan.',
                    time: '08:30 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Lihat Daftar Review Aktif',
                    thread: [
                        {
                            author: 'Unit ESG Governance',
                            time: 'Hari ini, 08:30 WIB',
                            body: 'Pemberitahuan kepada seluruh Reviewer CRR: Master Kriteria KBLI 01111 telah diperbarui mengikuti panduan teknis TKBI OJK terbaru.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-05',
                    unread: false,
                    category: 'ACTION',
                    senderName: 'Dedi Kurniawan',
                    senderUnit: 'Unit Bisnis SMG',
                    group: 'SMG',
                    cif: '50002104',
                    debitur: 'CV Agro Makmur Lestari',
                    kbli: '01262',
                    tkbiClass: '2-Transisi',
                    subject: 'Permohonan Review Segmen UMKM: Sertifikasi ISPO Perkebunan Rakyat',
                    preview: 'Pengajuan fasilitas kredit investasi replanting kelapa sawit rakyat dengan pendampingan koperasi.',
                    time: 'Kemarin, 16:45 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Review Debitur SMG',
                    thread: [
                        {
                            author: 'Dedi Kurniawan (Unit Bisnis SMG)',
                            time: 'Kemarin, 16:45 WIB',
                            body: 'Mohon review CRR untuk debitur CV Agro Makmur Lestari yang masuk dalam skema pembiayaan transisi perkebunan rakyat.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-06',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Batch Engine EOD',
                    senderUnit: 'Core Banking & Risk Sync',
                    group: 'CRR',
                    cif: 'BATCH-EOD',
                    debitur: 'Sinkronisasi Data Fasilitas & CIF Harian',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Konfirmasi Batch EOD Berhasil: 148 Rekening Tersinkronisasi',
                    preview: 'Seluruh baki debet dan kolektibilitas debitur portofolio TKBI telah diperbarui per posisi akhir hari.',
                    time: 'Kemarin, 23:15 WIB',
                    actionUrl: 'rekap.html',
                    actionLabel: 'Lihat Rekap Portofolio',
                    thread: [
                        {
                            author: 'Core Banking Batch EOD',
                            time: 'Kemarin, 23:15 WIB',
                            body: 'Proses sinkronisasi EOD selesai tanpa selisih data. 148 fasilitas kredit aktif siap ditinjau pada halaman Rekap.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-07',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Farhan Hakim',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50000419',
                    debitur: 'PT Logistik Maritim Hijau',
                    kbli: '50131',
                    tkbiClass: '3-Hijau',
                    subject: 'Selesai Review: Klasifikasi 3-Hijau Kapal Angkutan Bahan Bakar Nabati',
                    preview: 'Hasil verifikasi CRR telah diteruskan ke Unit ESG untuk validasi akhir.',
                    time: 'Kemarin, 14:10 WIB',
                    actionUrl: 'riwayat.html',
                    actionLabel: 'Lihat Riwayat Keputusan',
                    thread: [
                        {
                            author: 'Farhan Hakim (CRR Dept 1)',
                            time: 'Kemarin, 14:10 WIB',
                            body: 'Asesmen PT Logistik Maritim Hijau dinyatakan memenuhi seluruh parameter TSC & DNSH sehingga direkomendasikan 3-Hijau.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-08',
                    unread: false,
                    category: 'ACTION',
                    senderName: 'Lina Marlina',
                    senderUnit: 'Unit Bisnis SMG',
                    group: 'SMG',
                    cif: '50003381',
                    debitur: 'PT Tekstil Ramah Lingkungan',
                    kbli: '13121',
                    tkbiClass: '1-Tidak Memenuhi',
                    subject: 'Klarifikasi Instalasi IPAL & Ambang Batas Limbah Cair Tekstil',
                    preview: 'Debitur belum memiliki laporan uji laboratorium baku mutu air limbah triwulan berjalan.',
                    time: '2 hari lalu',
                    actionUrl: 'review.html',
                    actionLabel: 'Periksa Catatan DNSH',
                    thread: [
                        {
                            author: 'Lina Marlina (Unit Bisnis SMG)',
                            time: '2 hari lalu, 11:20 WIB',
                            body: 'Mohon arahan apakah fasilitas dapat diklasifikasikan 1-Tidak Memenuhi sementara menunggu hasil uji laboratorium IPAL.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-09',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Rama Aditya',
                    senderUnit: 'Unit ESG Pelaporan',
                    group: 'ESG',
                    cif: 'OJK-Q4',
                    debitur: 'Konsolidasi Laporan Taksonomi OJK Triwulanan',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Jadwal Cut-Off Validasi Portofolio TKBI Periode Berjalan',
                    preview: 'Batas akhir penyelesaian review lini kedua ditetapkan pada hari Jumat pukul 17:00 WIB.',
                    time: '3 hari lalu',
                    actionUrl: 'rekap.html',
                    actionLabel: 'Cek Kesiapan Rekap',
                    thread: [
                        {
                            author: 'Rama Aditya (Unit ESG)',
                            time: '3 hari lalu, 09:00 WIB',
                            body: 'Diinformasikan kepada seluruh tim CRR agar memastikan seluruh tiket review berstatus Submitted telah diproses sebelum cut-off.'
                        }
                    ]
                },
                {
                    id: 'CRR-MSG-10',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Nadia Utami',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50000772',
                    debitur: 'PT Konstruksi Gedung Hijau',
                    kbli: '41011',
                    tkbiClass: '3-Hijau',
                    subject: 'Validasi Sertifikat Greenship Platinum Telah Disetujui ESG',
                    preview: 'Asesmen gedung komersial hemat energi telah berstatus Approved (3-Hijau).',
                    time: '4 hari lalu',
                    actionUrl: 'riwayat.html',
                    actionLabel: 'Buka Riwayat Asesmen',
                    thread: [
                        {
                            author: 'Nadia Utami (CRR Dept 2)',
                            time: '4 hari lalu, 15:05 WIB',
                            body: 'Unit ESG telah menyetujui klasifikasi 3-Hijau untuk PT Konstruksi Gedung Hijau.'
                        }
                    ]
                }
            ],

            CB1: [
                {
                    id: 'CB1-MSG-01',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Asyrafi Malik',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50000805',
                    debitur: 'PT Bangsa Bunga',
                    kbli: '01111',
                    tkbiClass: '3-Hijau',
                    subject: 'Permintaan Klarifikasi Bukti Lahan Bebas Deforestasi (KBLI 01111)',
                    preview: 'Mohon unggah peta poligon koordinat lahan perkebunan pada bagian DNSH Keanekaragaman Hayati.',
                    time: '10:35 WIB',
                    actionUrl: 'penilaian.html',
                    actionLabel: 'Lengkapi Form Penilaian',
                    thread: [
                        {
                            author: 'Asyrafi Malik (Financing Risk CRR)',
                            time: 'Hari ini, 10:35 WIB',
                            body: 'Yth. PIC Unit Bisnis CB1G, untuk melengkapi verifikasi kriteria DNSH PT Bangsa Bunga (CIF 50000805), mohon lampirkan shapefile/peta poligon konsesi lahan.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-02',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Nadia Utami',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50001124',
                    debitur: 'PT Tambang Mineral Sejahtera',
                    kbli: '07295',
                    tkbiClass: '2-Transisi',
                    subject: 'Revisi Target Tahunan Penurunan Emisi pada RMT (2-Transisi)',
                    preview: 'Harap sesuaikan proyeksi intensitas emisi tCO2e/ton produk pada tahun 2027-2030 sesuai surat komitmen debitur.',
                    time: '09:42 WIB',
                    actionUrl: 'penilaian.html',
                    actionLabel: 'Perbarui Data RMT',
                    thread: [
                        {
                            author: 'Nadia Utami (Financing Risk CRR)',
                            time: 'Hari ini, 09:42 WIB',
                            body: 'Terdapat perbedaan angka baseline emisi 2025 antara lembar RMT dengan laporan keberlanjutan debitur. Mohon diperbarui pada form Penilaian.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-03',
                    unread: true,
                    category: 'INFO',
                    senderName: 'Dina Maharani',
                    senderUnit: 'Unit ESG Validator',
                    group: 'ESG',
                    cif: '50000912',
                    debitur: 'PT Surya Nusantara Energi',
                    kbli: '35111',
                    tkbiClass: '3-Hijau',
                    subject: 'Disetujui (Approved): Klasifikasi 3-Hijau Proyek PLTS Terapung',
                    preview: 'Selamat! Pengajuan asesmen TKBI PT Surya Nusantara Energi telah disetujui secara final oleh Unit ESG.',
                    time: '08:55 WIB',
                    actionUrl: 'riwayat.html',
                    actionLabel: 'Lihat Sertifikat Hasil',
                    thread: [
                        {
                            author: 'Dina Maharani (Unit ESG)',
                            time: 'Hari ini, 08:55 WIB',
                            body: 'Asesmen untuk PT Surya Nusantara Energi (CIF 50000912) resmi berstatus Approved dengan klasifikasi akhir 3-Hijau.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-04',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Sistem Master TKBI',
                    senderUnit: 'Unit ESG Governance',
                    group: 'ESG',
                    cif: 'MASTER-01111',
                    debitur: 'Panduan Kuesioner Baru KBLI 01111',
                    kbli: '01111',
                    tkbiClass: '3-Hijau',
                    subject: 'Info Pembaruan Pertanyaan Aspek Sosial & K3 Sektor Pertanian',
                    preview: 'Terdapat 2 pertanyaan tambahan terkait perlindungan tenaga kerja pada form Penilaian KBLI 01111.',
                    time: 'Kemarin, 17:10 WIB',
                    actionUrl: 'penilaian.html',
                    actionLabel: 'Buka Form Penilaian',
                    thread: [
                        {
                            author: 'Sistem Master TKBI',
                            time: 'Kemarin, 17:10 WIB',
                            body: 'Pembaruan kuesioner berlaku efektif untuk pengajuan baru mulai hari ini.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-05',
                    unread: false,
                    category: 'ACTION',
                    senderName: 'Farhan Hakim',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50001488',
                    debitur: 'PT Pelabuhan Samudera Bersih',
                    kbli: '52221',
                    tkbiClass: '2-Transisi',
                    subject: 'Kelengkapan Dokumen Shore Power & Pengelolaan Limbah B3 Pelabuhan',
                    preview: 'Mohon lengkapi izin penyimpanan sementara limbah B3 pelabuhan sebelum diteruskan ke Unit ESG.',
                    time: 'Kemarin, 13:25 WIB',
                    actionUrl: 'penilaian.html',
                    actionLabel: 'Lengkapi Dokumen DNSH',
                    thread: [
                        {
                            author: 'Farhan Hakim (Financing Risk CRR)',
                            time: 'Kemarin, 13:25 WIB',
                            body: 'Silakan unggah dokumen perizinan pengelolaan limbah B3 untuk menyelesaikan tahap Review.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-06',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Batch Engine EOD',
                    senderUnit: 'Core Banking Sync',
                    group: 'CB1G',
                    cif: 'BATCH-CB1G',
                    debitur: 'Sinkronisasi Rekening Baru CB1G Selesai',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: '3 Fasilitas Kredit Baru CB1G Siap Dilakukan Asesmen TKBI',
                    preview: 'Data CIF dan plafon fasilitas kredit baru telah masuk ke daftar antrean penilaian.',
                    time: '2 hari lalu',
                    actionUrl: 'overview.html',
                    actionLabel: 'Lihat Daftar Debitur',
                    thread: [
                        {
                            author: 'Core Banking Sync',
                            time: '2 hari lalu, 06:00 WIB',
                            body: '3 fasilitas kredit korporasi baru pada grup CB1G telah tersedia untuk dilakukan pengisian kuesioner TKBI.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-07',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Bima Sakti',
                    senderUnit: 'Admin Grup CB1G',
                    group: 'CB1G',
                    cif: 'IAM-CB1G',
                    debitur: 'Konfirmasi Penugasan Koordinator PIC Dept 1',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Pembaruan Hak Akses Departemen Wholesale Korporasi (DEPT-01)',
                    preview: 'Akun departemen Anda aktif dan terhubung dengan portofolio debitur CB1G.',
                    time: '3 hari lalu',
                    actionUrl: 'overview.html',
                    actionLabel: 'Ke Halaman Overview',
                    thread: [
                        {
                            author: 'Bima Sakti (Admin Grup CB1G)',
                            time: '3 hari lalu, 09:15 WIB',
                            body: 'Selamat bertugas sebagai PIC Dept 1 CB1G. Silakan gunakan menu Penilaian untuk menginput asesmen debitur baru.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-08',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Eko Prasetyo',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50000630',
                    debitur: 'PT Bioenergi Nusantara',
                    kbli: '35114',
                    tkbiClass: '3-Hijau',
                    subject: 'Review Lini Kedua Selesai: Diteruskan ke Validator ESG',
                    preview: 'Asesmen pembangkit listrik biomassa telah lolos verifikasi CRR.',
                    time: '4 hari lalu',
                    actionUrl: 'riwayat.html',
                    actionLabel: 'Pantau Status Validasi',
                    thread: [
                        {
                            author: 'Eko Prasetyo (CRR)',
                            time: '4 hari lalu, 16:20 WIB',
                            body: 'Pengajuan PT Bioenergi Nusantara telah kami teruskan ke Unit ESG untuk persetujuan final.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-09',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Tara Kusumawardhani',
                    senderUnit: 'Unit ESG Validator',
                    group: 'ESG',
                    cif: '50000511',
                    debitur: 'PT Industri Semen Rendah Karbon',
                    kbli: '23941',
                    tkbiClass: '2-Transisi',
                    subject: 'Validasi Final 2-Transisi: Pembiayaan Kiln Efisiensi Energi',
                    preview: 'Hasil asesmen transisi telah tercatat dalam rekap portofolio berkelanjutan.',
                    time: '5 hari lalu',
                    actionUrl: 'rekap.html',
                    actionLabel: 'Lihat Rekap Unit Bisnis',
                    thread: [
                        {
                            author: 'Tara Kusumawardhani (Unit ESG)',
                            time: '5 hari lalu, 11:45 WIB',
                            body: 'Klasifikasi 2-Transisi disetujui dengan pemantauan tahunan atas penurunan rasio klinker.'
                        }
                    ]
                },
                {
                    id: 'CB1-MSG-10',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Helpdesk TKBI',
                    senderUnit: 'Tim Implementasi TKBI',
                    group: 'CB1G',
                    cif: 'GUIDE-2026',
                    debitur: 'Panduan Perhitungan Emisi Scope 1 & 2 Debitur',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Tersedia Template Kalkulator Faktor Emisi Ketenagalistrikan',
                    preview: 'Gunakan faktor emisi grid regional terbaru saat mengisi data pendukung emisi.',
                    time: '6 hari lalu',
                    actionUrl: 'penilaian.html',
                    actionLabel: 'Buka Form Penilaian',
                    thread: [
                        {
                            author: 'Tim Implementasi TKBI',
                            time: '6 hari lalu, 10:00 WIB',
                            body: 'Faktor emisi jaringan ketenagalistrikan nasional telah diperbarui otomatis di dalam modul Penilaian.'
                        }
                    ]
                }
            ],

            ESG: [
                {
                    id: 'ESG-MSG-01',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Asyrafi Malik',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50000805',
                    debitur: 'PT Bangsa Bunga',
                    kbli: '01111',
                    tkbiClass: '3-Hijau',
                    subject: 'Permohonan Validasi Akhir ESG: PT Bangsa Bunga (KBLI 01111)',
                    preview: 'Seluruh parameter TSC, DNSH, dan aspek sosial telah diverifikasi oleh 2nd Line Risk CRR.',
                    time: '10:40 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Validasi Akhir ESG',
                    thread: [
                        {
                            author: 'Asyrafi Malik (Financing Risk CRR)',
                            time: 'Hari ini, 10:40 WIB',
                            body: 'Yth. Unit ESG, kami meneruskan hasil review PT Bangsa Bunga (CIF 50000805) dengan rekomendasi klasifikasi 3-Hijau untuk persetujuan final.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-02',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Nadia Utami',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50001124',
                    debitur: 'PT Tambang Mineral Sejahtera',
                    kbli: '07295',
                    tkbiClass: '2-Transisi',
                    subject: 'Persetujuan Kriteria RMT & Jalur Transisi Pengolahan Mineral',
                    preview: 'Mohon tinjauan teknis Unit ESG atas kesesuaian peta jalan dekarbonisasi dengan standar TKBI.',
                    time: '09:30 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Tinjau Dokumen RMT',
                    thread: [
                        {
                            author: 'Nadia Utami (Financing Risk CRR)',
                            time: 'Hari ini, 09:30 WIB',
                            body: 'Debitur telah melampirkan komitmen RMT hingga 2030. Mohon validasi akhir dari sisi kriteria transisi TKBI.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-03',
                    unread: true,
                    category: 'ACTION',
                    senderName: 'Rama Aditya',
                    senderUnit: 'Unit ESG Tata Kelola',
                    group: 'ESG',
                    cif: 'MASTER-35111',
                    debitur: 'Usulan Pembaruan Master Kriteria KBLI 35111',
                    kbli: '35111',
                    tkbiClass: '3-Hijau',
                    subject: 'Konfirmasi Publikasi Kriteria Teknis Pembangkit Energi Terbarukan',
                    preview: 'Draft pembaruan ambang batas siklus hidup emisi (<100 gCO2e/kWh) siap diaktifkan.',
                    time: '08:45 WIB',
                    actionUrl: 'kelola_kriteria.html',
                    actionLabel: 'Buka Kelola Kriteria',
                    thread: [
                        {
                            author: 'Rama Aditya (Unit ESG)',
                            time: 'Hari ini, 08:45 WIB',
                            body: 'Mohon persetujuan publikasi versi terbaru Master Kriteria KBLI 35111 agar langsung digunakan oleh Unit Bisnis.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-04',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Farhan Hakim',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50000419',
                    debitur: 'PT Logistik Maritim Hijau',
                    kbli: '50131',
                    tkbiClass: '3-Hijau',
                    subject: 'Antrean Validasi Baru: Transportasi Laut Bahan Bakar Rendah Karbon',
                    preview: 'Telah selesai diverifikasi CRR dan menunggu persetujuan akhir ESG.',
                    time: 'Kemarin, 15:50 WIB',
                    actionUrl: 'review.html',
                    actionLabel: 'Buka Daftar Validasi',
                    thread: [
                        {
                            author: 'Farhan Hakim (Financing Risk CRR)',
                            time: 'Kemarin, 15:50 WIB',
                            body: 'Dokumen spesifikasi mesin dan sertifikasi bahan bakar nabati telah diverifikasi.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-05',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Batch Engine EOD',
                    senderUnit: 'Reporting & OJK Sync',
                    group: 'ESG',
                    cif: 'OJK-SYNC',
                    debitur: 'Rekapitulasi Portofolio Hijau & Transisi Siap Ekspor',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Data Pelaporan Taksonomi Keberlanjutan Terkonsolidasi',
                    preview: 'Total eksposur kategori 3-Hijau dan 2-Transisi telah diperbarui sesuai persetujuan terakhir.',
                    time: 'Kemarin, 23:30 WIB',
                    actionUrl: 'rekap.html',
                    actionLabel: 'Lihat Rekap Portofolio',
                    thread: [
                        {
                            author: 'Reporting Engine',
                            time: 'Kemarin, 23:30 WIB',
                            body: 'Konsolidasi data EOD selesai. Seluruh hasil validasi ESG telah masuk dalam laporan rekap.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-06',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Tara Kusumawardhani',
                    senderUnit: 'Unit ESG Validator',
                    group: 'ESG',
                    cif: '50000772',
                    debitur: 'PT Konstruksi Gedung Hijau',
                    kbli: '41011',
                    tkbiClass: '3-Hijau',
                    subject: 'Validasi Selesai: PT Konstruksi Gedung Hijau (3-Hijau)',
                    preview: 'Keputusan validasi telah dikirimkan kembali ke Unit Bisnis CB1G dan CRR.',
                    time: '2 hari lalu',
                    actionUrl: 'riwayat.html',
                    actionLabel: 'Lihat Riwayat Validasi',
                    thread: [
                        {
                            author: 'Tara Kusumawardhani (Unit ESG)',
                            time: '2 hari lalu, 14:15 WIB',
                            body: 'Sertifikat Greenship Platinum valid dan berlaku hingga 2029.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-07',
                    unread: false,
                    category: 'ACTION',
                    senderName: 'Eko Prasetyo',
                    senderUnit: 'Financing Risk CRR',
                    group: 'CRR',
                    cif: '50003381',
                    debitur: 'PT Tekstil Ramah Lingkungan',
                    kbli: '13121',
                    tkbiClass: '1-Tidak Memenuhi',
                    subject: 'Konfirmasi Penetapan Klasifikasi 1-Tidak Memenuhi (DNSH Air)',
                    preview: 'Debitur belum memenuhi ambang batas baku mutu limbah cair industri tekstil.',
                    time: '3 hari lalu',
                    actionUrl: 'review.html',
                    actionLabel: 'Tinjau Klasifikasi',
                    thread: [
                        {
                            author: 'Eko Prasetyo (Financing Risk CRR)',
                            time: '3 hari lalu, 16:00 WIB',
                            body: 'Mohon validasi penetapan status 1-Tidak Memenuhi hingga debitur melakukan perbaikan IPAL.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-08',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Hendra Wijaya',
                    senderUnit: 'Grup CISO IAM',
                    group: 'ESG',
                    cif: 'IAM-ESG',
                    debitur: 'Audit Hak Akses Pengelola Master Kriteria ESG',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Konfirmasi Otorisasi Modul Kelola Kriteria & Validasi Akhir',
                    preview: 'Hak akses Departemen Validasi Taksonomi & Emisi telah terverifikasi.',
                    time: '4 hari lalu',
                    actionUrl: 'kelola_kriteria.html',
                    actionLabel: 'Kelola Kriteria',
                    thread: [
                        {
                            author: 'Hendra Wijaya (Grup CISO IAM)',
                            time: '4 hari lalu, 10:10 WIB',
                            body: 'Seluruh akun validator Unit ESG aktif dan sesuai matriks wewenang.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-09',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Dedi Kurniawan',
                    senderUnit: 'Unit Bisnis SMG',
                    group: 'SMG',
                    cif: '50002104',
                    debitur: 'CV Agro Makmur Lestari',
                    kbli: '01262',
                    tkbiClass: '2-Transisi',
                    subject: 'Pemberitahuan Rencana Pengajuan Asesmen UMKM Sawit Rakyat',
                    preview: 'Sedang dalam tahap review lini kedua CRR sebelum masuk ke antrean validasi ESG.',
                    time: '5 hari lalu',
                    actionUrl: 'overview.html',
                    actionLabel: 'Lihat Overview ESG',
                    thread: [
                        {
                            author: 'Dedi Kurniawan (Unit Bisnis SMG)',
                            time: '5 hari lalu, 11:00 WIB',
                            body: 'Informasi awal pengajuan pembiayaan transisi sektor perkebunan rakyat segmen UMKM.'
                        }
                    ]
                },
                {
                    id: 'ESG-MSG-10',
                    unread: false,
                    category: 'INFO',
                    senderName: 'Tim Kebijakan OJK',
                    senderUnit: 'Sustainable Finance Desk',
                    group: 'ESG',
                    cif: 'TKBI-V2',
                    debitur: 'Referensi Pemetaan Sektor KBLI Taksonomi Keuangan Berkelanjutan',
                    kbli: 'ALL',
                    tkbiClass: '3-Hijau',
                    subject: 'Arsip Pembaruan Tabel Konversi KBLI 2020 ke Sektor TKBI',
                    kbli: 'ALL',
                    preview: 'Seluruh kode KBLI pada master kriteria telah selaras dengan taksonomi nasional.',
                    time: '6 hari lalu',
                    actionUrl: 'kelola_kriteria.html',
                    actionLabel: 'Buka Master Kriteria',
                    thread: [
                        {
                            author: 'Sustainable Finance Desk',
                            time: '6 hari lalu, 09:30 WIB',
                            body: 'Pemetaan kode KBLI pada master kriteria telah tervalidasi 100%.'
                        }
                    ]
                }
            ]
        };

        // State variables
        let activeRoleKey = 'CB1';
        let activeCategoryFilter = 'ALL';
        let activeDetailMessageId = null;

        // -------------------------------------------------------------------------
        // 3. SESSION HYDRATION & ROLE SWITCHING
        // -------------------------------------------------------------------------
        function hydrateRoleFromSession() {
            try {
                const raw = sessionStorage.getItem('tkbi_auth_session') || localStorage.getItem('tkbi_auth_session');
                if (!raw) {
                    setSafeText('accountMenuName', ROLE_CONFIGS.CB1.userName);
                    setSafeText('accountMenuEmail', 'dept1.cb1g@bank.co.id');
                    setSafeText('accountMenuUnit', 'Unit Bisnis • CB1G');
                    return;
                }
                const session = JSON.parse(raw);
                if (!session) return;

                const rk = (session.roleKey || '').toUpperCase();
                if (rk === 'BISNIS' || rk === 'CB1') {
                    activeRoleKey = 'CB1';
                } else if (rk === 'ESG') {
                    activeRoleKey = 'ESG';
                } else if (rk === 'RISK' || rk === 'CRR') {
                    activeRoleKey = 'CRR';
                }

                if (ROLE_CONFIGS[activeRoleKey] && session.fullName) {
                    const cleanName = session.fullName.replace(/\s*\(.*?\)\s*/g, '').trim();
                    if (cleanName) {
                        ROLE_CONFIGS[activeRoleKey].userName = cleanName;
                        ROLE_CONFIGS[activeRoleKey].initials = cleanName
                            .split(' ')
                            .filter(Boolean)
                            .slice(0, 2)
                            .map(w => w[0].toUpperCase())
                            .join('');
                    }
                }
            } catch (e) {
                activeRoleKey = 'CRR';
            }
        }

        function getActiveMessages() {
            return INBOX_DATA_BY_ROLE[activeRoleKey] || INBOX_DATA_BY_ROLE.CRR;
        }

        function switchRoleContext(newRoleKey) {
            if (!ROLE_CONFIGS[newRoleKey]) return;
            activeRoleKey = newRoleKey;
            activeCategoryFilter = 'ALL';

            const searchEl = document.getElementById('globalSearchInput');
            if (searchEl) searchEl.value = '';

            const groupEl = document.getElementById('groupFilterSelect');
            if (groupEl) groupEl.value = 'ALL';

            renderRoleHeaderAndSidebar();
            setCategoryFilter('ALL');
            showToast(`Konteks peran dialihkan ke ${ROLE_CONFIGS[newRoleKey].roleCode} (${ROLE_CONFIGS[newRoleKey].roleTitle}).`, 'info');
        }


        function toggleAccountMenu() {
            const panel = document.getElementById('accountMenuPanel');
            const button = document.getElementById('accountMenuBtn');
            if (!panel || !button) return;
            const willOpen = panel.hidden;
            panel.hidden = !willOpen;
            button.setAttribute('aria-expanded', String(willOpen));
        }

        function handleLogout() {
            try {
                localStorage.removeItem('tkbi_auth_session');
                sessionStorage.removeItem('tkbi_auth_session');
            } catch (e) {
                // Ignore storage restrictions
            }
            window.location.href = '../index.html';
        }

        // -------------------------------------------------------------------------
        // 4. SIDEBAR & HEADER RENDERING (PRESERVING #sidebarUnreadBadge)
        // -------------------------------------------------------------------------
        function renderRoleHeaderAndSidebar() {
            const cfg = ROLE_CONFIGS[activeRoleKey] || ROLE_CONFIGS.CRR;

            const roleSelect = document.getElementById('roleSwitcherSelect');
            if (roleSelect) roleSelect.value = cfg.roleCode;

            setSafeText('sidebarRoleTitle', cfg.roleTitle);
            setSafeText('sidebarDeptBadge', cfg.roleCode);
            setSafeText('headerAvatarInitials', cfg.initials);
            setSafeText('headerUserTitle', cfg.userName);
            setSafeText('headerUserSubtitle', cfg.userSubtitle);
            setSafeText('accountMenuName', cfg.userName);
            setSafeText('accountMenuUnit', cfg.userSubtitle);

            updateCountersAndBell();
        }

        // -------------------------------------------------------------------------
        // 5. UPDATE COUNTERS & BELL (100% NULL-SAFE VIA setSafeText)
        // -------------------------------------------------------------------------
        function updateCountersAndBell(shownCount) {
            const messages = getActiveMessages();
            const totalCount = messages.length;
            const unreadMessages = messages.filter(m => m.unread);
            const unreadCount = unreadMessages.length;
            const actionCount = messages.filter(m => m.category === 'ACTION').length;
            const infoCount = messages.filter(m => m.category === 'INFO').length;

            // Update every single counter/badge ID safely using setSafeText()
            setSafeText('sidebarUnreadBadge', String(unreadCount));
            setSafeText('bellBadgeCount', String(unreadCount));
            setSafeText('notifDropdownBadge', `${unreadCount} Baru`);
            setSafeText('countAllMsg', String(totalCount));
            setSafeText('countUnreadMsg', String(unreadCount));
            setSafeText('countActionRequired', String(actionCount));
            setSafeText('countInfoOnly', String(infoCount));

            const currentShown = typeof shownCount === 'number' ? shownCount : totalCount;
            setSafeText('inboxSummaryCount', `Menampilkan ${currentShown} dari ${totalCount} pesan`);

            // Populate Notification Bell Dropdown Preview
            const previewItems = (unreadMessages.length > 0 ? unreadMessages : messages).slice(0, 4);
            const popoverHtml = previewItems.map(item => `
        <button
          type="button"
          onclick="openMessageDetail('${item.id}'); toggleBellPopover();"
          class="w-full text-left px-4 py-3 hover:bg-teal-50/70 bg-white border-0 cursor-pointer block transition-colors"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-slate-900 truncate">${item.debitur}</span>
            <span class="text-[10px] font-mono text-slate-500 shrink-0">${item.time}</span>
          </div>
          <div class="text-[11px] font-semibold text-[#006072] truncate mt-0.5">${item.subject}</div>
          <div class="text-[10px] text-slate-500 mt-0.5">CIF ${item.cif} &bull; ${item.senderUnit}</div>
        </button>
      `).join('');

            setSafeHtml('notifPopoverList', popoverHtml);
        }

        // -------------------------------------------------------------------------
        // 6. CATEGORY FILTER & INBOX TABLE RENDERING
        // -------------------------------------------------------------------------
        function setCategoryFilter(category, btnEl) {
            activeCategoryFilter = category || 'ALL';

            // Safely update active pill styling via data-category attribute (works with or without btnEl)
            const allPills = document.querySelectorAll('[data-category]');
            allPills.forEach(pill => {
                const pillCat = pill.getAttribute('data-category');
                if (pillCat === activeCategoryFilter) {
                    pill.classList.add('cat-active');
                } else {
                    pill.classList.remove('cat-active');
                }
            });

            renderInboxRows();
        }

        function getTkbiClassificationBadge(tkbiClass) {
            if (tkbiClass === '3-Hijau') {
                return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold text-[11px] whitespace-nowrap">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          3-Hijau
        </span>`;
            }
            if (tkbiClass === '2-Transisi') {
                return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 font-extrabold text-[11px] whitespace-nowrap">
          <span class="w-2 h-2 rounded-full bg-amber-500"></span>
          2-Transisi
        </span>`;
            }
            return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 font-extrabold text-[11px] whitespace-nowrap">
        <span class="w-2 h-2 rounded-full bg-rose-500"></span>
        1-Tidak Memenuhi
      </span>`;
        }

        function renderInboxRows() {
            const messages = getActiveMessages();
            const searchEl = document.getElementById('globalSearchInput');
            const groupEl = document.getElementById('groupFilterSelect');

            const query = (searchEl ? searchEl.value : '').trim().toLowerCase();
            const groupFilter = groupEl ? groupEl.value : 'ALL';

            const filtered = messages.filter(msg => {
                if (activeCategoryFilter === 'UNREAD' && !msg.unread) return false;
                if (activeCategoryFilter === 'ACTION' && msg.category !== 'ACTION') return false;
                if (activeCategoryFilter === 'INFO' && msg.category !== 'INFO') return false;

                if (groupFilter !== 'ALL') {
                    const sender = (msg.senderUnit || '').toLowerCase();
                    if (groupFilter === 'CRR' && !sender.includes('risk') && !sender.includes('crr')) return false;
                    if (groupFilter === 'ESG' && !sender.includes('esg')) return false;
                    if (groupFilter === 'SYSTEM' && !/(sistem|batch|core banking|helpdesk|tim implementasi)/i.test(sender)) return false;
                    if (groupFilter === 'CB1G' && !/(unit bisnis|admin grup)/i.test(sender)) return false;
                }

                if (query) {
                    const hay = `${msg.senderName} ${msg.senderUnit} ${msg.group} ${msg.cif} ${msg.debitur} ${msg.subject} ${msg.preview} ${msg.tkbiClass}`.toLowerCase();
                    if (!hay.includes(query)) return false;
                }

                return true;
            });

            // Safely update all counters & bell badge
            updateCountersAndBell(filtered.length);

            if (filtered.length === 0) {
                setSafeHtml(
                    'inboxTableBody',
                    `<tr>
            <td colspan="7" class="py-12 px-4 text-center text-slate-500">
              <div class="font-extrabold text-slate-700 text-sm">Tidak ada pesan masuk yang sesuai dengan filter saat ini.</div>
              <div class="text-xs mt-1">Coba ubah kategori filter di atas, pilih <strong>Semua Pengirim</strong>, atau hapus kata kunci pencarian.</div>
            </td>
          </tr>`
                );
                return;
            }

            const rowsHtml = filtered.map(msg => {
                const unreadDot = msg.unread
                    ? `<span class="inline-block w-2.5 h-2.5 rounded-full bg-[#006072]" title="Belum Dibaca"></span>`
                    : `<span class="inline-block w-2.5 h-2.5 rounded-full bg-slate-200" title="Sudah Dibaca"></span>`;

                const categoryPill = msg.category === 'ACTION'
                    ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] whitespace-nowrap">
               Perlu Tindak Lanjut
             </span>`
                    : `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px] whitespace-nowrap">
               Info / Selesai
             </span>`;

                return `
          <tr onclick="openMessageDetail('${msg.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openMessageDetail('${msg.id}');}" tabindex="0" role="button" aria-label="Buka pesan: ${msg.subject}" class="inbox-row ${msg.unread ? 'row-unread' : ''}">
            <td class="py-3.5 px-3.5 text-center">
              ${unreadDot}
            </td>

            <td class="py-3.5 px-3.5">
              <div class="${msg.unread ? 'font-extrabold text-slate-900' : 'font-semibold text-slate-700'}">${msg.senderName}</div>
              <div class="flex items-center gap-1.5 mt-0.5">
                <span class="px-1.5 py-0.2 rounded bg-teal-50 border border-teal-200 text-[#006072] font-mono font-extrabold text-[10px]">${msg.group}</span>
                <span class="text-[11px] text-slate-500 truncate">${msg.senderUnit}</span>
              </div>
            </td>

            <td class="py-3.5 px-3.5">
              <div class="${msg.unread ? 'font-extrabold text-slate-900' : 'font-bold text-slate-800'}">${msg.debitur}</div>
              <div class="text-[11px] font-mono text-slate-500 mt-0.5">CIF ${msg.cif} &bull; KBLI ${msg.kbli}</div>
            </td>

            <td class="py-3.5 px-3.5 max-w-md">
              <div class="${msg.unread ? 'font-extrabold text-[#006072]' : 'font-bold text-slate-800'} line-clamp-1">
                ${msg.subject}
              </div>
              <div class="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                ${msg.preview}
              </div>
            </td>

            <td class="py-3.5 px-3.5 whitespace-nowrap">
              ${getTkbiClassificationBadge(msg.tkbiClass)}
            </td>

            <td class="py-3.5 px-3.5 whitespace-nowrap">
              ${categoryPill}
            </td>

            <td class="py-3.5 px-3.5 text-right font-mono text-[11px] ${msg.unread ? 'font-extrabold text-slate-900' : 'text-slate-500'} whitespace-nowrap">
              ${msg.time}
            </td>
          </tr>
        `;
            }).join('');

            setSafeHtml('inboxTableBody', rowsHtml);
        }

        // -------------------------------------------------------------------------
        // 7. MESSAGE DETAIL MODAL, THREAD & QUICK REPLY
        // -------------------------------------------------------------------------
        function openMessageDetail(msgId) {
            const messages = getActiveMessages();
            const msg = messages.find(m => m.id === msgId);
            if (!msg) return;

            activeDetailMessageId = msgId;

            // Mark as read automatically when opened
            if (msg.unread) {
                msg.unread = false;
            }

            // Populate Modal Header & Metadata
            setSafeText('detailModalCategoryBadge', msg.category === 'ACTION' ? 'Perlu Tindak Lanjut' : 'Info / Selesai');
            setSafeText('detailModalTkbiBadge', msg.tkbiClass);
            setSafeText('detailModalSubject', msg.subject);
            setSafeText('detailModalSenderInfo', `Dari: ${msg.senderName} (${msg.senderUnit}) • ${msg.time}`);
            setSafeText('detailModalCif', msg.cif);
            setSafeText('detailModalDebitur', msg.debitur);
            setSafeText('detailModalGrup', msg.group);
            setSafeText('detailModalKbli', msg.kbli);

            // Update Toggle Read Button Text
            setSafeText('detailToggleReadBtn', msg.unread ? 'Tandai Sudah Dibaca' : 'Tandai Belum Dibaca');

            // Update Direct Action Link
            const actionLink = document.getElementById('detailActionLink');
            if (actionLink) {
                const cfg = ROLE_CONFIGS[activeRoleKey] || ROLE_CONFIGS.CRR;
                actionLink.setAttribute('href', msg.actionUrl || cfg.defaultActionUrl);
                actionLink.innerHTML = `<span>${msg.actionLabel || cfg.defaultActionLabel}</span><span>&rarr;</span>`;
            }

            // Render Thread Messages
            renderDetailThread(msg);

            const replyInput = document.getElementById('detailReplyInput');
            if (replyInput) replyInput.value = '';

            const modalEl = document.getElementById('messageDetailModal');
            if (modalEl) modalEl.classList.remove('is-hidden');

            renderInboxRows();
        }

        function renderDetailThread(msg) {
            const threadHtml = (msg.thread || []).map(entry => `
        <div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-[11px]">
            <span class="font-extrabold text-[#006072]">${entry.author}</span>
            <span class="font-mono text-slate-400">${entry.time}</span>
          </div>
          <p class="m-0 text-xs text-slate-700 leading-relaxed whitespace-pre-line">${entry.body}</p>
        </div>
      `).join('');

            setSafeHtml('detailModalThreadContainer', threadHtml);
        }

        function closeMessageDetail() {
            const modalEl = document.getElementById('messageDetailModal');
            if (modalEl) modalEl.classList.add('is-hidden');
            activeDetailMessageId = null;
        }

        function markAllAsRead() {
            const messages = getActiveMessages();
            messages.forEach(m => {
                m.unread = false;
            });
            renderInboxRows();
            showToast('Semua pesan masuk telah ditandai sebagai sudah dibaca.', 'success');
        }

        function toggleMessageReadStatus() {
            if (!activeDetailMessageId) return;
            const msg = getActiveMessages().find(m => m.id === activeDetailMessageId);
            if (!msg) return;

            msg.unread = !msg.unread;
            setSafeText('detailToggleReadBtn', msg.unread ? 'Tandai Sudah Dibaca' : 'Tandai Belum Dibaca');
            renderInboxRows();
            showToast(msg.unread ? 'Pesan ditandai belum dibaca.' : 'Pesan ditandai sudah dibaca.', 'info');
        }

        function sendReplyOrFollowUp(event) {
            event.preventDefault();
            if (!activeDetailMessageId) return;

            const msg = getActiveMessages().find(m => m.id === activeDetailMessageId);
            if (!msg) return;

            const replyEl = document.getElementById('detailReplyInput');
            const replyText = (replyEl ? replyEl.value : '').trim();
            if (!replyText) return;

            // Balasan Unit Bisnis tidak otomatis menutup permintaan perbaikan.
            // Status tetap menunggu verifikasi Financing Risk.
            const shouldResolve = false;

            const cfg = ROLE_CONFIGS[activeRoleKey] || ROLE_CONFIGS.CRR;
            const now = new Date();
            const hh = String(now.getHours()).padStart(2, '0');
            const mm = String(now.getMinutes()).padStart(2, '0');

            msg.thread.push({
                author: `${cfg.userName} (${cfg.roleTitle} ${cfg.roleCode})`,
                time: `Hari ini, ${hh}:${mm} WIB`,
                body: replyText
            });

            msg.preview = replyText;
            msg.time = `${hh}:${mm} WIB`;
            msg.unread = false;

            if (shouldResolve) {
                msg.category = 'INFO';
                setSafeText('detailModalCategoryBadge', 'Info / Selesai');
            } else if (msg.category === 'ACTION') {
                setSafeText('detailModalCategoryBadge', 'Menunggu Verifikasi Risk');
            }

            if (replyEl) replyEl.value = '';
            renderDetailThread(msg);
            renderInboxRows();
            showToast('Tanggapan berhasil dicatat. Permintaan tetap menunggu verifikasi Financing Risk.', 'success');
        }

        // -------------------------------------------------------------------------
        // 8. NOTIFICATION BELL POPOVER, SIDEBAR TOGGLE & TOAST UTILITIES
        // -------------------------------------------------------------------------
        function toggleBellPopover(event) {
            if (event) event.stopPropagation();
            const pop = document.getElementById('notifDropdownPopover');
            if (pop) {
                pop.classList.toggle('is-hidden');
            }
        }

        function toggleSidebar() {
            const sb = document.getElementById('sidebar');
            const bd = document.getElementById('mobileBackdrop');
            if (sb) sb.classList.toggle('sidebar-open');
            if (bd) bd.classList.toggle('is-hidden');
        }

        function showToast(message, type = 'success') {
            const container = document.getElementById('toastContainer');
            if (!container) return;

            const colors = {
                success: 'bg-emerald-900 border-emerald-400 text-white',
                info: 'bg-[#006072] border-teal-300 text-white',
                warning: 'bg-amber-800 border-amber-400 text-white'
            };

            const toast = document.createElement('div');
            toast.className = `pointer-events-auto px-4 py-3 rounded-xl border-l-4 shadow-xl text-xs font-semibold flex items-center justify-between gap-3 transition-opacity duration-300 ${colors[type] || colors.success}`;
            toast.innerHTML = `<span>${message}</span>`;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3400);
        }

        // Close popover or modal when clicking outside / pressing Escape
        document.addEventListener('click', function (e) {
            const pop = document.getElementById('notifDropdownPopover');
            const bellBtn = document.getElementById('bellButton');
            if (pop && !pop.classList.contains('is-hidden')) {
                if (!pop.contains(e.target) && (!bellBtn || !bellBtn.contains(e.target))) {
                    pop.classList.add('is-hidden');
                    if (bellBtn) bellBtn.setAttribute('aria-expanded', 'false');
                }
            }
            const accountPanel = document.getElementById('accountMenuPanel');
            const accountWrapper = document.getElementById('accountMenuWrapper');
            const accountButton = document.getElementById('accountMenuBtn');
            if (accountPanel && !accountPanel.hidden && accountWrapper && !accountWrapper.contains(e.target)) {
                accountPanel.hidden = true;
                if (accountButton) accountButton.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeMessageDetail();
                const pop = document.getElementById('notifDropdownPopover');
                if (pop) pop.classList.add('is-hidden');
                const accountPanel = document.getElementById('accountMenuPanel');
                const accountButton = document.getElementById('accountMenuBtn');
                if (accountPanel) accountPanel.hidden = true;
                if (accountButton) accountButton.setAttribute('aria-expanded', 'false');
            }
        });

        // Explicitly bind all event handlers to window
        window.setSafeText = setSafeText;
        window.setSafeHtml = setSafeHtml;
        window.setCategoryFilter = setCategoryFilter;
        window.renderInboxRows = renderInboxRows;
        window.updateCountersAndBell = updateCountersAndBell;
        window.openMessageDetail = openMessageDetail;
        window.closeMessageDetail = closeMessageDetail;
        window.markAllAsRead = markAllAsRead;
        window.toggleMessageReadStatus = toggleMessageReadStatus;
        window.sendReplyOrFollowUp = sendReplyOrFollowUp;
        window.switchRoleContext = switchRoleContext;
        window.toggleBellPopover = toggleBellPopover;
        window.toggleAccountMenu = toggleAccountMenu;
        window.toggleSidebar = toggleSidebar;
        window.handleLogout = handleLogout;

        // Initialize cleanly on DOMContentLoaded
        window.addEventListener('DOMContentLoaded', () => {
            hydrateRoleFromSession();
            renderRoleHeaderAndSidebar();
            setCategoryFilter('ALL');
        });
