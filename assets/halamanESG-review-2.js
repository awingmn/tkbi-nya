// -------------------------------------------------------------------------
        // 0. PROFIL AKUN UNIT ESG YANG SEDANG LOGIN (SINKRON DENGAN OVERVIEW)
        // -------------------------------------------------------------------------
        const ACTIVE_ESG_PROFILE = {
            name: 'Asyrafi M. W.',
            role: 'Supporting Unit • ESG',
            email: 'esg.tkbi@bank.co.id',
            nip: '19880412',
            initials: 'AM',
            validatorLabel: 'Validator ESG (Asyrafi M. W.)',
            groupLabel: 'Unit ESG'
        };

        function initEsgSession() {
            const avatarEl = document.getElementById('headerUserAvatar');
            const headerNameEl = document.getElementById('headerUserName');
            const headerRoleEl = document.getElementById('headerUserRole');
            const dropdownNameEl = document.getElementById('dropdownUserName');
            const dropdownEmailEl = document.getElementById('dropdownUserEmail');
            const dropdownNipEl = document.getElementById('dropdownUserNip');

            if (avatarEl) avatarEl.textContent = ACTIVE_ESG_PROFILE.initials;
            if (headerNameEl) headerNameEl.textContent = ACTIVE_ESG_PROFILE.name;
            if (headerRoleEl) headerRoleEl.textContent = ACTIVE_ESG_PROFILE.role;
            if (dropdownNameEl) dropdownNameEl.textContent = ACTIVE_ESG_PROFILE.name;
            if (dropdownEmailEl) dropdownEmailEl.textContent = ACTIVE_ESG_PROFILE.email;
            if (dropdownNipEl) dropdownNipEl.textContent = ACTIVE_ESG_PROFILE.nip;
        }

        function toggleAccountMenu() {
            const dropdown = document.getElementById('accountDropdown');
            const btn = document.getElementById('accountMenuBtn');
            const chevron = document.getElementById('accountChevronIcon');
            const isHidden = dropdown.classList.contains('is-hidden');

            document.getElementById('bellDropdown').classList.add('is-hidden');

            if (isHidden) {
                dropdown.classList.remove('is-hidden');
                btn.setAttribute('aria-expanded', 'true');
                chevron.classList.add('rotate-180');
            } else {
                dropdown.classList.add('is-hidden');
                btn.setAttribute('aria-expanded', 'false');
                chevron.classList.remove('rotate-180');
            }
        }

        function handleLogout() {
            const authKeys = [
                'tkbi_auth_session', 'tkbi_sso_role', 'tkbi_sso_user',
                'tkbi_sso_name', 'tkbi_sso_email', 'tkbi_sso_nip',
                'tkbi_access_token', 'tkbi_refresh_token', 'tkbi_auth_token', 'tkbi_session'
            ];
            try {
                authKeys.forEach(key => {
                    localStorage.removeItem(key);
                    sessionStorage.removeItem(key);
                });
            } catch (e) {
                // Ignore storage errors
            }
            showToast('Berhasil keluar dari akun Unit ESG. Mengarahkan ke halaman login...', 'info');
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 650);
        }

        // -------------------------------------------------------------------------
        // 1. MASTER CRITERIA TEMPLATE (READ-ONLY UNTUK UNIT ESG)
        // -------------------------------------------------------------------------
        function createDefaultCriteria() {
            return [
                {
                    id: 'TSC',
                    bannerTitle: 'HASIL PEMENUHAN TSC',
                    groups: [
                        {
                            subtitle: '',
                            items: [
                                {
                                    num: 1,
                                    text: 'Memperoleh sertifikasi di tingkat nasional atau internasional yang selaras dengan standar yang diakui secara internasional',
                                    status: 'MEMENUHI'
                                },
                                {
                                    num: 2,
                                    text: 'Menyediakan IFMP yang menjelaskan bentuk penerapan semua praktik inti yang berlaku dan relevan, atau sebanyak mungkin yang dapat diterapkan, untuk memastikan keselarasan dengan sertifikasi yang menjadi proksi. Penerapan praktik non-inti bersifat opsional;',
                                    status: 'MEMENUHI'
                                },
                                {
                                    num: 3,
                                    text: 'Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK di aktivitas pertanian tanaman semusim dan tahunan, mengikuti standar akuntansi karbon nasional maupun internasional untuk akuntansi karbon berbasis proyek atau berbasis organisasi. Penilaian GRK tidak perlu diverifikasi oleh pihak ketiga atau eksternal. Kriteria 3 dianggap terpenuhi jika penilaian GRK telah tercakup dalam IFMP sebagaimana dimaksud pada Kriteria 2, atau dalam sertifikasi sebagaimana dimaksud pada Kriteria 1.',
                                    status: 'MEMENUHI'
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'DNSH',
                    bannerTitle: 'HASIL PEMENUHAN DNSH',
                    groups: [
                        {
                            subtitle: '',
                            items: [
                                {
                                    num: 1,
                                    text: 'Jika Aktivitas memiliki potensi dampak negatif yang terkait dengan penggunaan sumber daya air, maka Aktivitas perlu mengelola risiko yang berpotensi menurunkan kualitas air dan mengganggu kuantitas air dengan melakukan konsumsi air pada tingkat yang wajar serta memiliki rencana penggunaan air dan pengelolaan konservasi sesuai dengan ketentuan yang berlaku.',
                                    status: 'MEMENUHI'
                                },
                                {
                                    num: 2,
                                    text: 'Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas udara, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas udara sesuai dengan ketentuan yang berlaku.',
                                    status: 'MEMENUHI'
                                },
                                {
                                    num: 3,
                                    text: 'Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas tanah, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas tanah sesuai dengan ketentuan yang berlaku.',
                                    status: 'MEMENUHI'
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'RMT',
                    bannerTitle: 'HASIL PEMENUHAN RMT',
                    groups: [
                        {
                            subtitle: 'RMT 2a - Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian.',
                            items: [
                                {
                                    num: 1,
                                    text: 'Apakah aktivitas ekonomi memulihkan dampak negatif melalui berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain untuk mengurangi dampak negatif yang timbul',
                                    status: 'MEMENUHI'
                                },
                                {
                                    num: 2,
                                    text: 'Apakah tindakan yang dilakukan berkontribusi terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)',
                                    status: 'MEMENUHI'
                                },
                                {
                                    num: 3,
                                    text: 'Jika aktivitas ekonomi tersebut baru dan belum dimulai, apakah telah terdapat rencana upaya perbaikan dalam mengatasi potensi kerugian/dampak negatif yang mungkin timbul ke depan',
                                    status: 'MEMENUHI'
                                }
                            ]
                        },
                        {
                            subtitle: 'RMT 2b - Tidak lagi menimbulkan kerugian/dampak negatif yang signifikan bagi EO lain pada saat dilakukan penilaian.',
                            items: [
                                {
                                    num: 1,
                                    text: 'Kerugian/dampak negatif residual mengacu pada segala kerugian yang masih timbul bahkan setelah melakukan berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain di luar yang telah dipersyaratkan dalam ketentuan',
                                    status: 'MEMENUHI'
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'SOSIAL',
                    bannerTitle: 'HASIL PEMENUHAN ASPEK SOSIAL',
                    groups: [
                        {
                            subtitle: 'Kriteria Aspek Sosial - Perlindungan dan Penghormatan Hak Asasi Manusia',
                            items: [
                                { num: 1, text: 'Kebebasan berserikat dan pengakuan efektif atas hak untuk berunding bersama.', status: 'MEMENUHI' },
                                { num: 2, text: 'Penghapusan segala bentuk kerja paksa atau kerja wajib*.', status: 'MEMENUHI' },
                                { num: 3, text: 'Penghapusan efektif pekerja anak*.', status: 'MEMENUHI' },
                                { num: 4, text: 'Penghapusan diskriminasi dalam pekerjaan dan jabatan*.', status: 'MEMENUHI' },
                                { num: 5, text: 'Lingkungan kerja yang aman, selamat dan sehat*.', status: 'MEMENUHI' }
                            ]
                        },
                        {
                            subtitle: 'Kriteria Aspek Sosial - Ketenagakerjaan mencakup pekerjaan layak, pencegahan kerja paksa, perlindungan terhadap pekerja perempuan dan anak, serta pengembangan sumber daya manusia',
                            items: [
                                { num: 1, text: 'Pemenuhan Norma Keselamatan dan Kesehatan Kerja (K3) dan/atau Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).', status: 'MEMENUHI' },
                                { num: 2, text: 'Setiap pekerja yang mengalami Kecelakaan Kerja (KK) atau Penyakit Akibat Kerja (PAK) maupun penyakit lainnya mendapatkan pelayanan kesehatan secara memadai (sesuai ketentuan).', status: 'MEMENUHI' },
                                { num: 3, text: 'Setiap pekerja yang menjadi korban KK atau PAK mendapatkan kompensasi berupa pelayanan kesehatan maupun kompensasi lainnya sesuai peraturan perundang-undangan.', status: 'MEMENUHI' }
                            ]
                        }
                    ]
                }
            ];
        }

        function createCriteriaForCategory(kat) {
            const sections = createDefaultCriteria();
            if (kat === '1-Tidak Memenuhi Klasifikasi') {
                sections[0].groups[0].items[0].status = 'TIDAK MEMENUHI';
                sections[1].groups[0].items[0].status = 'TIDAK MEMENUHI';
            } else if (kat === '2-Transisi') {
                sections[1].groups[0].items[1].status = 'TIDAK MEMENUHI';
            }
            return sections;
        }

        // -------------------------------------------------------------------------
        // 2. REVIEW QUEUE DATASET (INPUT UNIT BISNIS + SUDAH TERVALIDASI CRR)
        // -------------------------------------------------------------------------
        let reviewDebtors = [
            {
                noCif: '50000805',
                namaDebitur: 'PT Bangsa Bunga',
                grup: 'CB1',
                lbut: '09999',
                kbli: '01111',
                sektorTkbi: 'Pertanian',
                sektorLbut: 'Pertanian Jagung',
                sektorFull: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                noLoan: '0021-8834-1102',
                eoUtama: 'EO 2',
                metode: 'TSC',
                emisiTier: 'Tier 1 (Full Verified)',
                picName: 'Asyrafi Malik Wardana',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Rabu, 30 September 2026',
                kategoriTkbi: '3-Hijau',
                kategoriTerakhir: '1-Tidak Memenuhi Klasifikasi',
                osPembiayaan: 50000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 120,
                    scope2: 450,
                    scope3: 630,
                    reduction: 80,
                    totalDebtor: 1120,
                    financedEmission: 336,
                    tier: 'Tier 1',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Input emisi Scope 1–3 & pengurangan emisi dari Unit Bisnis telah diverifikasi oleh Budi Santoso (Financing Risk • CRR) sesuai laporan inventarisasi GRK debitur.'
                },
                criteriaSections: createCriteriaForCategory('3-Hijau'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi Emisi & Revisi Kriteria',
                        keterangan: 'Emisi GRK 1.120 tCO2e (Tier 1) tervalidasi. DNSH: Tidak Memenuhi &rarr; Memenuhi (Hasil: 1-Tidak Memenuhi &rarr; 3-Hijau). Dikirim ke Unit ESG.',
                        waktu: '30/09/2026 11:19'
                    },
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Verifikasi Lini Kedua',
                        keterangan: 'Penilaian nasabah diverifikasi oleh Financing Risk (CRR)',
                        waktu: '30/09/2026 10:30'
                    },
                    {
                        pic: 'Asyrafi Malik Wardana<br/><span class="text-xs text-slate-500">Unit Bisnis (CB1)</span>',
                        aktivitas: 'Initial Submit',
                        keterangan: 'Pengajuan awal Penilaian Nasabah & input data emisi GRK Scope 1–3.<br/>Hasil Awal: 1-Tidak Memenuhi',
                        waktu: '28/09/2026 14:23'
                    }
                ]
            },
            {
                noCif: '50000812',
                namaDebitur: 'PT Tambang Mineral Sejahtera',
                grup: 'CB2',
                lbut: '123456',
                kbli: '01234',
                sektorTkbi: 'Manufaktur',
                sektorLbut: 'Industri Logam Dasar Besi & Baja',
                sektorFull: 'Industri Pengolahan & Manufaktur (MFG)',
                noLoan: '0021-8834-1148',
                eoUtama: 'EO 1',
                metode: 'TSC',
                emisiTier: 'Tier 3 (Kalkulator Karbon)',
                picName: 'Budi Santoso',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Kamis, 01 Oktober 2026',
                kategoriTkbi: '1-Tidak Memenuhi Klasifikasi',
                kategoriTerakhir: '1-Tidak Memenuhi Klasifikasi',
                osPembiayaan: 100000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 420,
                    scope2: 680,
                    scope3: 950,
                    reduction: 50,
                    totalDebtor: 2000,
                    financedEmission: 600,
                    tier: 'Tier 3',
                    verifier: 'TIDAK',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Perhitungan emisi berbasis kalkulator aktivitas fisik (Tier 3) telah diperiksa oleh CRR; parameter TSC & DNSH belum terpenuhi.'
                },
                criteriaSections: createCriteriaForCategory('1-Tidak Memenuhi Klasifikasi'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 2.000 tCO2e (Tier 3) tervalidasi CRR. Parameter TSC Butir 1 &amp; DNSH Butir 1 belum terpenuhi.',
                        waktu: '01/10/2026 09:45'
                    },
                    {
                        pic: 'Unit Bisnis<br/><span class="text-xs text-slate-500">Grup CB2</span>',
                        aktivitas: 'Initial Submit',
                        keterangan: 'Pengajuan penilaian berkala Q4 2026',
                        waktu: '29/09/2026 16:10'
                    }
                ]
            },
            {
                noCif: '61234567',
                namaDebitur: 'CV Sumber Bencana',
                grup: 'CB1',
                lbut: '432108',
                kbli: '42211',
                sektorTkbi: 'Transportasi',
                sektorLbut: 'Transportasi Darat',
                sektorFull: 'Pengangkutan dan Pergudangan (TRN)',
                noLoan: '0021-8834-1209',
                eoUtama: 'EO 2',
                metode: 'TSC',
                emisiTier: 'Tier 2 (Partial Scope)',
                picName: 'Rina Kartika',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Jumat, 02 Oktober 2026',
                kategoriTkbi: '3-Hijau',
                kategoriTerakhir: '2-Transisi',
                osPembiayaan: 123000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 85,
                    scope2: 190,
                    scope3: 265,
                    reduction: 90,
                    totalDebtor: 450,
                    financedEmission: 135,
                    tier: 'Tier 2',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Pengurangan emisi -90 tCO2e dari konversi armada listrik komersial telah diverifikasi CRR.'
                },
                criteriaSections: createCriteriaForCategory('3-Hijau'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi bersih 450 tCO2e (Tier 2) &amp; RMT 2a tervalidasi (Hasil: 2-Transisi &rarr; 3-Hijau).',
                        waktu: '02/10/2026 13:20'
                    },
                    {
                        pic: 'Rina Kartika<br/><span class="text-xs text-slate-500">Unit Bisnis (CB1)</span>',
                        aktivitas: 'Initial Submit',
                        keterangan: 'Pengajuan peningkatan klasifikasi dari Transisi ke Hijau',
                        waktu: '30/09/2026 11:05'
                    }
                ]
            },
            {
                noCif: '61789023',
                namaDebitur: 'PT Baja Utama',
                grup: 'CB2',
                lbut: '987654',
                kbli: '43211',
                sektorTkbi: 'C&RE',
                sektorLbut: 'Kontruksi Jalan Tol',
                sektorFull: 'Konstruksi & Real Estate Berkelanjutan (C&RE)',
                noLoan: '0021-8834-1315',
                eoUtama: 'EO 1',
                metode: 'TSC',
                emisiTier: 'Tier 1 (Full Verified)',
                picName: 'Dina Marlina',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Sabtu, 03 Oktober 2026',
                kategoriTkbi: '3-Hijau',
                kategoriTerakhir: '3-Hijau',
                osPembiayaan: 120000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 60,
                    scope2: 140,
                    scope3: 220,
                    reduction: 40,
                    totalDebtor: 380,
                    financedEmission: 114,
                    tier: 'Tier 1',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Terverifikasi pihak ketiga independen (Tier 1) dan telah diperiksa CRR.'
                },
                criteriaSections: createCriteriaForCategory('3-Hijau'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 380 tCO2e (Tier 1) &amp; parameter Green Infrastructure tervalidasi.',
                        waktu: '03/10/2026 10:12'
                    }
                ]
            },
            {
                noCif: '62309876',
                namaDebitur: 'PT Mineral Alam Sutera',
                grup: 'CM1',
                lbut: '729580',
                kbli: '24101',
                sektorTkbi: 'C&RE',
                sektorLbut: 'Instalasi Sistem Kelistrikan',
                sektorFull: 'Konstruksi & Infrastruktur Energi (C&RE)',
                noLoan: '0021-8834-1402',
                eoUtama: 'EO 2',
                metode: 'TSC',
                emisiTier: 'Tier 2 (Partial Scope)',
                picName: 'Hendra Gunawan',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Senin, 05 Oktober 2026',
                kategoriTkbi: '3-Hijau',
                kategoriTerakhir: '1-Tidak Memenuhi Klasifikasi',
                osPembiayaan: 150000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 75,
                    scope2: 210,
                    scope3: 305,
                    reduction: 60,
                    totalDebtor: 530,
                    financedEmission: 159,
                    tier: 'Tier 2',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Perhitungan emisi proyek instalasi kelistrikan tervalidasi CRR.'
                },
                criteriaSections: createCriteriaForCategory('3-Hijau'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 530 tCO2e (Tier 2) &amp; TSC/DNSH tervalidasi (Hasil: 1 &rarr; 3-Hijau).',
                        waktu: '05/10/2026 15:40'
                    }
                ]
            },
            {
                noCif: '70109080',
                namaDebitur: 'CV Mitra Kontruksi',
                grup: 'CB3',
                lbut: '312450',
                kbli: '09876',
                sektorTkbi: 'Manufaktur',
                sektorLbut: 'Kontruksi Gedung',
                sektorFull: 'Industri Material & Konstruksi Hijau (MFG)',
                noLoan: '0021-8834-1519',
                eoUtama: 'EO 3',
                metode: 'TSC',
                emisiTier: 'Tier 1 (Full Verified)',
                picName: 'Andi Wijaya',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Selasa, 06 Oktober 2026',
                kategoriTkbi: '3-Hijau',
                kategoriTerakhir: '3-Hijau',
                osPembiayaan: 250000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 50,
                    scope2: 165,
                    scope3: 240,
                    reduction: 55,
                    totalDebtor: 400,
                    financedEmission: 120,
                    tier: 'Tier 1',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Laporan emisi bangunan hijau Greenship Platinum tervalidasi CRR.'
                },
                criteriaSections: createCriteriaForCategory('3-Hijau'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 400 tCO2e (Tier 1) &amp; sertifikasi Greenship Platinum tervalidasi.',
                        waktu: '06/10/2026 11:00'
                    }
                ]
            },
            {
                noCif: '75438902',
                namaDebitur: 'PT Energi Power Indonesia',
                grup: 'CM2',
                lbut: '351002',
                kbli: '05555',
                sektorTkbi: 'Energi',
                sektorLbut: 'Ketenagalistrikan Lainnya',
                sektorFull: 'Pengadaan Listrik, Gas, Uap/Air Panas (ENR)',
                noLoan: '0021-8834-1622',
                eoUtama: 'EO 1',
                metode: 'TSC',
                emisiTier: 'Tier 1 (Full Verified)',
                picName: 'Asyrafi Malik Wardana',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Rabu, 07 Oktober 2026',
                kategoriTkbi: '3-Hijau',
                kategoriTerakhir: '2-Transisi',
                osPembiayaan: 95000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 20,
                    scope2: 55,
                    scope3: 110,
                    reduction: 65,
                    totalDebtor: 120,
                    financedEmission: 36,
                    tier: 'Tier 1',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Pembangkit EBT rendah emisi (120 tCO2e) telah divalidasi oleh CRR.'
                },
                criteriaSections: createCriteriaForCategory('3-Hijau'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 120 tCO2e (Tier 1) &amp; interkoneksi PLN tervalidasi (2-Transisi &rarr; 3-Hijau).',
                        waktu: '07/10/2026 14:15'
                    }
                ]
            },
            {
                noCif: '76100211',
                namaDebitur: 'PT Agro Sawit Berkelanjutan',
                grup: 'CB1',
                lbut: '01262',
                kbli: '01262',
                sektorTkbi: 'Pertanian',
                sektorLbut: 'Perkebunan Kelapa Sawit',
                sektorFull: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                noLoan: '0021-8834-1701',
                eoUtama: 'EO 2',
                metode: 'TSC',
                emisiTier: 'Tier 3 (Kalkulator Karbon)',
                picName: 'Rina Kartika',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Kamis, 08 Oktober 2026',
                kategoriTkbi: '2-Transisi',
                kategoriTerakhir: '1-Tidak Memenuhi Klasifikasi',
                osPembiayaan: 180000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 210,
                    scope2: 340,
                    scope3: 520,
                    reduction: 70,
                    totalDebtor: 1000,
                    financedEmission: 300,
                    tier: 'Tier 3',
                    verifier: 'TIDAK',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Perhitungan emisi berbasis kalkulator karbon (Tier 3) telah direview CRR.'
                },
                criteriaSections: createCriteriaForCategory('2-Transisi'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 1.000 tCO2e (Tier 3) &amp; RMT pengelolaan limbah cair disetujui (1 &rarr; 2).',
                        waktu: '08/10/2026 10:20'
                    }
                ]
            },
            {
                noCif: '77200344',
                namaDebitur: 'PT Logistik Maritim Nusantara',
                grup: 'CF1',
                lbut: '50111',
                kbli: '50111',
                sektorTkbi: 'Transportasi',
                sektorLbut: 'Angkutan Laut Dalam Negeri',
                sektorFull: 'Pengangkutan dan Pergudangan (TRN)',
                noLoan: '0021-8834-1804',
                eoUtama: 'EO 2',
                metode: 'TSC',
                emisiTier: 'Tier 3 (Kalkulator Karbon)',
                picName: 'Budi Santoso',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Jumat, 09 Oktober 2026',
                kategoriTkbi: '2-Transisi',
                kategoriTerakhir: '2-Transisi',
                osPembiayaan: 210000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 310,
                    scope2: 180,
                    scope3: 460,
                    reduction: 50,
                    totalDebtor: 900,
                    financedEmission: 270,
                    tier: 'Tier 3',
                    verifier: 'TIDAK',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Program biodiesel B35 menurunkan emisi sebesar 50 tCO2e/tahun (tervalidasi CRR).'
                },
                criteriaSections: createCriteriaForCategory('2-Transisi'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 900 tCO2e (Tier 3) &amp; program biodiesel B35 tervalidasi (2 &rarr; 2).',
                        waktu: '09/10/2026 11:30'
                    }
                ]
            },
            {
                noCif: '78300455',
                namaDebitur: 'PT Tekstil Modern Bandung',
                grup: 'CB3',
                lbut: '13121',
                kbli: '13121',
                sektorTkbi: 'Manufaktur',
                sektorLbut: 'Industri Pertenunan Tekstil',
                sektorFull: 'Industri Pengolahan & Manufaktur (MFG)',
                noLoan: '0021-8834-1910',
                eoUtama: 'EO 3',
                metode: 'TSC',
                emisiTier: 'Tier 4 (Proxy Sektor)',
                picName: 'Dina Marlina',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Senin, 12 Oktober 2026',
                kategoriTkbi: '1-Tidak Memenuhi Klasifikasi',
                kategoriTerakhir: '2-Transisi',
                osPembiayaan: 85000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 190,
                    scope2: 410,
                    scope3: 540,
                    reduction: 20,
                    totalDebtor: 1120,
                    financedEmission: 336,
                    tier: 'Tier 4',
                    verifier: 'TIDAK',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Menggunakan estimasi proxy sektoral Tier 4; keterlambatan RMT IPAL tercatat CRR.'
                },
                criteriaSections: createCriteriaForCategory('1-Tidak Memenuhi Klasifikasi'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi Tier 4 (1.120 tCO2e) tervalidasi. Downgrade 2 &rarr; 1 akibat keterlambatan RMT IPAL.',
                        waktu: '12/10/2026 16:00'
                    }
                ]
            },
            {
                noCif: '79400566',
                namaDebitur: 'PT Bumi Mineral Sulawesi',
                grup: 'CM2',
                lbut: '85437',
                kbli: '24202',
                sektorTkbi: 'Energi',
                sektorLbut: 'Pengolahan Logam Non-Besi',
                sektorFull: 'Energi & Pengolahan Mineral (ENR)',
                noLoan: '0021-8834-2015',
                eoUtama: 'EO 1',
                metode: 'TSC',
                emisiTier: 'Tier 2 (Partial Scope)',
                picName: 'Budi Santoso',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Selasa, 13 Oktober 2026',
                kategoriTkbi: '2-Transisi',
                kategoriTerakhir: '3-Hijau',
                osPembiayaan: 310000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 280,
                    scope2: 490,
                    scope3: 610,
                    reduction: 80,
                    totalDebtor: 1300,
                    financedEmission: 390,
                    tier: 'Tier 2',
                    verifier: 'YA',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Penyesuaian porsi bauran energi smelter (Tier 2) telah divalidasi CRR.'
                },
                criteriaSections: createCriteriaForCategory('2-Transisi'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi 1.300 tCO2e (Tier 2) tervalidasi (Downgrade 3 &rarr; 2).',
                        waktu: '13/10/2026 14:45'
                    }
                ]
            },
            {
                noCif: '80500677',
                namaDebitur: 'CV Karya Jaya Sejahtera',
                grup: 'SMG',
                lbut: '41011',
                kbli: '41011',
                sektorTkbi: 'C&RE',
                sektorLbut: 'Konstruksi Gedung Hunian',
                sektorFull: 'Konstruksi & Real Estate (C&RE)',
                noLoan: '0021-8834-2120',
                eoUtama: 'EO 3',
                metode: 'TSC',
                emisiTier: 'Tier 4 (Proxy Sektor)',
                picName: 'Andi Wijaya',
                crrReviewer: 'Budi Santoso (Financing Risk • CRR)',
                tanggalPenilaian: 'Rabu, 14 Oktober 2026',
                kategoriTkbi: '1-Tidak Memenuhi Klasifikasi',
                kategoriTerakhir: '3-Hijau',
                osPembiayaan: 65000000,
                checked: false,
                approved: false,
                returnedToRisk: false,
                emission: {
                    scope1: 95,
                    scope2: 210,
                    scope3: 325,
                    reduction: 10,
                    totalDebtor: 620,
                    financedEmission: 186,
                    tier: 'Tier 4',
                    verifier: 'TIDAK',
                    crrStatus: 'TERVALIDASI CRR',
                    note: 'Sertifikasi bangunan hijau kedaluwarsa; emisi menggunakan proxy Tier 4.'
                },
                criteriaSections: createCriteriaForCategory('1-Tidak Memenuhi Klasifikasi'),
                historyLogs: [
                    {
                        pic: 'Budi Santoso<br/><span class="text-xs text-slate-500">Financing Risk • CRR</span>',
                        aktivitas: 'Validasi CRR',
                        keterangan: 'Emisi Tier 4 (620 tCO2e) tervalidasi. Sertifikasi bangunan hijau kedaluwarsa (3 &rarr; 1).',
                        waktu: '14/10/2026 09:50'
                    }
                ]
            }
        ];

        // -------------------------------------------------------------------------
        // 3. STATE MANAGEMENT
        // -------------------------------------------------------------------------
        let currentPage = 1;
        let entriesPerPage = 7;
        let selectedDebtorIndex = 0;
        let currentSubView = 'HISTORY'; // 'HISTORY' or 'CRITERIA'
        let rekapApprovedTotalCount = 63;

        // -------------------------------------------------------------------------
        // 4. HELPER FUNCTIONS (FORMATTING, TRANSITION CODES, BADGES)
        // -------------------------------------------------------------------------
        function formatNumberID(num) {
            return Math.round(num).toLocaleString('id-ID');
        }

        function getCategoryNumber(catStr) {
            if (catStr.startsWith('3')) return '3';
            if (catStr.startsWith('2')) return '2';
            return '1';
        }

        function getTransitionCode(debtor) {
            if (debtor.kategoriTkbi === outsideTkbi) return '—';
            const fromCode = getCategoryNumber(debtor.kategoriTerakhir);
            const toCode = getCategoryNumber(debtor.kategoriTkbi);
            return `${fromCode} → ${toCode}`;
        }

        function getCategoryPillHTML(catStr) {
            if (catStr === outsideTkbi) return '<span class="font-semibold text-slate-600">' + outsideTkbi + '</span>';
            if (catStr.startsWith('3')) {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold">${catStr}</span>`;
            }
            if (catStr.startsWith('2')) {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">${catStr}</span>`;
            }
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold">${catStr}</span>`;
        }

        function getTransitionBadgeHTML(code) {
            if (code === '—') return code;
            const parts = code.split('→').map(s => s.trim());
            const fromNum = Number(parts[0]);
            const toNum = Number(parts[1]);

            if (toNum > fromNum) {
                return `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-xs font-extrabold">${code} &uarr;</span>`;
            }
            if (toNum < fromNum) {
                return `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 font-mono text-xs font-extrabold">${code} &darr;</span>`;
            }
            return `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-300 font-mono text-xs font-bold">${code}</span>`;
        }

        function getApproveTargetDebtors() {
            const eligible = reviewDebtors.filter(d => !d.returnedToRisk);
            const checkedRows = eligible.filter(d => d.checked);
            if (checkedRows.length > 0) return checkedRows;
            return eligible;
        }

        // -------------------------------------------------------------------------
        // 5. FILTERING & RENDERING VIEW 1 (REVIEW QUEUE TABLE)
        // -------------------------------------------------------------------------
        function getFilteredDebtors() {
            const search = (document.getElementById('reviewSearchInput').value || '').trim().toLowerCase();
            const groupVal = document.getElementById('groupFilter').value;
            const katVal = document.getElementById('kategoriFilter').value;
            const perubahanVal = document.getElementById('perubahanFilter').value;

            const followUp = document.getElementById('revisionStatusFilter').value;
            return reviewDebtors.filter(d => {
                if (followUp !== 'ALL' && d.returnedToRisk !== (followUp === 'REVISION')) return false;
                if (groupVal !== 'ALL' && d.grup !== groupVal) return false;
                if (katVal !== 'ALL' && d.kategoriTkbi !== katVal) return false;

                const transCode = getTransitionCode(d);
                if (perubahanVal === 'CHANGED_ONLY') {
                    if (d.kategoriTkbi === d.kategoriTerakhir) return false;
                } else if (perubahanVal !== 'ALL') {
                    if (transCode !== perubahanVal) return false;
                }

                if (search) {
                    const blob = `${d.noCif} ${d.namaDebitur} ${d.grup} ${d.lbut} ${d.kbli} ${d.noLoan} ${d.sektorTkbi} ${d.sektorLbut} ${d.kategoriTkbi} ${d.kategoriTerakhir} ${transCode} ${d.emission.totalDebtor} ${d.emission.tier}`.toLowerCase();
                    if (!blob.includes(search)) return false;
                }
                return true;
            });
        }

        function updateKpiAndApproveButton() {
            const total = reviewDebtors.length;
            const migrasi = reviewDebtors.filter(d => d.kategoriTkbi !== d.kategoriTerakhir).length;
            const hijau = reviewDebtors.filter(d => d.kategoriTkbi.startsWith('3')).length;
            const transisi = reviewDebtors.filter(d => d.kategoriTkbi.startsWith('2')).length;
            const tidak = reviewDebtors.filter(d => d.kategoriTkbi.startsWith('1')).length;

            document.getElementById('kpiTotalAntrean').textContent = total;
            document.getElementById('kpiMigrasiCount').textContent = migrasi;
            document.getElementById('kpiHijauCount').textContent = hijau;
            document.getElementById('kpiTransisiCount').textContent = transisi;
            document.getElementById('kpiTidakCount').textContent = tidak;

            document.getElementById('sidebarRekapBadge').textContent = rekapApprovedTotalCount;

            const targets = getApproveTargetDebtors();
            const checkedCount = reviewDebtors.filter(d => d.checked && !d.returnedToRisk).length;
            const btnLabel = document.getElementById('approveToRekapBtnLabel');
            const btnEl = document.getElementById('btnApproveToRekap');

            if (targets.length === 0) {
                btnLabel.textContent = 'Tidak Ada Antrean Siap Approve (0)';
                btnEl.disabled = true;
                btnEl.classList.add('opacity-50', 'pointer-events-none');
            } else {
                btnEl.disabled = false;
                btnEl.classList.remove('opacity-50', 'pointer-events-none');
                btnLabel.textContent = checkedCount > 0
                    ? `Approve & Masuk ke Rekap (${checkedCount} Dipilih)`
                    : `Approve & Masuk ke Rekap (${targets.length})`;
            }

            const eligibleFiltered = getFilteredDebtors().filter(d => !d.returnedToRisk);
            const selectAllCb = document.getElementById('selectAllCheckbox');
            selectAllCb.checked = eligibleFiltered.length > 0 && eligibleFiltered.every(d => d.checked);
        }

        function updateActiveFilterBanner() {
            const search = (document.getElementById('reviewSearchInput').value || '').trim();
            const groupVal = document.getElementById('groupFilter').value;
            const katVal = document.getElementById('kategoriFilter').value;
            const perubahanVal = document.getElementById('perubahanFilter').value;

            const tags = [];
            if (groupVal !== 'ALL') tags.push(`Group: ${groupVal}`);
            if (katVal !== 'ALL') tags.push(`Kategori TKBI: ${katVal}`);
            if (perubahanVal !== 'ALL') {
                tags.push(`Perubahan Kategori: ${perubahanVal === 'CHANGED_ONLY' ? 'Semua yang Berubah' : perubahanVal}`);
            }
            if (search) tags.push(`Pencarian: "${search}"`);

            const strip = document.getElementById('activeFilterStrip');
            if (tags.length > 0) {
                document.getElementById('activeFilterText').textContent = `Filter Aktif: ${tags.join('  •  ')}`;
                strip.classList.remove('is-hidden');
            } else {
                strip.classList.add('is-hidden');
            }
        }

        function renderReviewTable() {
            updateActiveFilterBanner();
            updateKpiAndApproveButton();

            const filtered = getFilteredDebtors();
            const tbody = document.getElementById('reviewTableBody');

            if (filtered.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="13" class="py-12 px-4 text-center text-slate-500 font-medium">
              ${reviewDebtors.length === 0
                        ? 'Seluruh antrean penilaian telah disetujui final oleh Unit ESG dan masuk ke halaman Rekap.'
                        : 'Tidak ditemukan data debitur yang sesuai dengan kriteria filter atau pencarian saat ini.'}
            </td>
          </tr>
        `;
                document.getElementById('tableShowingText').innerHTML = `Show <strong>0</strong> to <strong>0</strong> of <strong>0</strong> entries`;
                renderPagination(0);
                return;
            }

            const total = filtered.length;
            const maxP = Math.max(1, Math.ceil(total / entriesPerPage));
            if (currentPage > maxP) currentPage = 1;

            const sliceStart = (currentPage - 1) * entriesPerPage;
            const sliceEnd = Math.min(total, sliceStart + entriesPerPage);
            const displayRows = filtered.slice(sliceStart, sliceEnd);

            document.getElementById('tableShowingText').innerHTML =
                `Show <strong class="text-slate-900">${sliceStart + 1}</strong> to <strong class="text-slate-900">${sliceEnd}</strong> of <strong class="text-slate-900">${total}</strong> entries`;

            tbody.innerHTML = displayRows.map((row, idx) => {
                const rowBg = row.returnedToRisk
                    ? 'bg-rose-50/40'
                    : (row.approved ? 'bg-emerald-50/40' : (idx % 2 === 1 ? 'bg-slate-50/75' : 'bg-white'));
                const stickyBg = row.returnedToRisk
                    ? 'bg-rose-50/80'
                    : (row.approved ? 'bg-emerald-50/70' : (idx % 2 === 1 ? 'bg-slate-50' : 'bg-white'));
                const transCode = getTransitionCode(row);

                let statusBadgeHtml = '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-[#006072] border border-teal-200 text-[11px] font-bold">Tervalidasi ' + riskFor(groupCode(row.grup)) + '</span>';
                if (row.returnedToRisk) {
                    statusBadgeHtml = '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 text-[11px] font-extrabold">&larr; Dikembalikan ke RISK</span>';
                } else if (row.approved) {
                    statusBadgeHtml = '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[11px] font-extrabold">&#10003; OK (Siap Rekap)</span>';
                }

                return `
          <tr onclick="openDebtorDetailByCif('${row.recordId || row.noCif}')" class="group ${rowBg} hover:bg-teal-50/70 cursor-pointer transition-colors">
            <!-- Sticky Left 1: Checkbox -->
            <td onclick="event.stopPropagation()" class="${stickyBg} group-hover:bg-teal-50 py-3 px-3 text-center transition-colors">
              <input type="checkbox" ${row.checked ? 'checked' : ''} ${row.returnedToRisk ? 'disabled' : ''} style="display:none!important" onchange="toggleSingleRowCheck('${row.recordId || row.noCif}')" class="w-4 h-4 rounded accent-[#006072] cursor-pointer disabled:opacity-40" aria-label="Pilih ${row.namaDebitur}" />
            </td>

            <!-- Sticky Left 2: NO CIF -->
            <td class="${stickyBg} group-hover:bg-teal-50 py-3 px-3.5 font-mono font-bold text-[#006072] transition-colors">
              ${row.noCif}
            </td>

            <!-- Sticky Left 3 (md+): Nama Debitur -->
            <td class="${stickyBg} group-hover:bg-teal-50 py-3 px-4 font-bold text-slate-900 transition-colors">
              <div class="flex items-center gap-2">
                <span>${row.namaDebitur}</span>
              </div>
            </td>

            <!-- Grup -->
            <td class="py-3 px-3 text-center">
              <span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-xs font-extrabold text-slate-800">${row.grup}</span>
            </td>

            <!-- KBLI -->
            <td class="py-3 px-3 text-center font-mono text-xs text-slate-700">
              <div class="font-bold text-slate-900">${row.kbli}</div>
              <div class="text-[10px] text-slate-500">LD: ${row.noLoan}</div>
            </td>

            <!-- Sektor TKBI -->
            <td class="py-3 px-3.5 text-left">
              <div class="font-bold text-slate-800 text-xs">${row.sektorTkbi}</div>
            </td>

            <!-- Total Emisi & Tier (Validasi CRR) -->
            <td class="py-3 px-3.5 text-center">
              <div class="font-mono text-xs font-extrabold text-slate-900">${formatNumberID(row.emission.totalDebtor)} tCO2e</div>
              <div class="text-[10px] font-bold text-emerald-700">${row.emission.tier} &bull; Tervalidasi ${riskFor(groupCode(row.grup))}</div>
            </td>

            <!-- Kategori TKBI -->
            <td class="py-3 px-4 text-center">${getCategoryPillHTML(row.kategoriTkbi)}</td>

            <!-- Kategori TKBI Terakhir -->
            <td class="py-3 px-4 text-center">${getCategoryPillHTML(row.kategoriTerakhir)}</td>

            <!-- Perubahan -->
            <td class="py-3 px-3 text-center">${getTransitionBadgeHTML(transCode)}</td>

            <!-- OS Pembiayaan -->
            <td class="py-3 px-4 text-right font-mono font-bold text-slate-900">${formatNumberID(row.osPembiayaan)}</td>

            <!-- Status Validasi -->
            <td class="py-3 px-3.5 text-center">${statusBadgeHtml}</td>

            <!-- Sticky Right: Aksi Detail Button -->
            <td class="sticky right-0 z-10 ${stickyBg} group-hover:bg-teal-50 py-3 px-4 text-center sticky-right-shadow transition-colors">
              <button type="button" onclick="event.stopPropagation(); openDebtorDetailByCif('${row.recordId || row.noCif}')" class="px-4 py-1.5 rounded-full bg-[#00A896] hover:bg-[#008C7D] text-white text-xs font-bold shadow-2xs border-0 cursor-pointer transition-colors">
                Detail
              </button>
            </td>
          </tr>
        `;
            }).join('');

            renderPagination(maxP);
        }

        function renderPagination(maxPage) {
            const container = document.getElementById('paginationControls');
            const totalPages = Math.max(1, maxPage || 1);

            const prevDis = currentPage <= 1 ? 'opacity-45 pointer-events-none' : 'hover:bg-[#008C7D]';
            const nextDis = currentPage >= totalPages ? 'opacity-45 pointer-events-none' : 'hover:bg-[#008C7D]';

            let html = `
        <button type="button" onclick="goToPage(${currentPage - 1})" class="px-3.5 py-2 rounded-full bg-[#00A896] text-white text-xs font-bold border-0 cursor-pointer transition-colors ${prevDis}">
          Previous
        </button>
      `;

            for (let p = 1; p <= totalPages; p++) {
                const activeCls = p === currentPage
                    ? 'bg-[#006072] text-white font-extrabold'
                    : 'bg-transparent text-slate-700 hover:bg-slate-200 font-semibold';
                html += `
          <button type="button" onclick="goToPage(${p})" class="w-7 h-7 rounded-full text-xs flex items-center justify-center border-0 cursor-pointer transition-colors ${activeCls}">
            ${p}
          </button>
        `;
            }

            html += `
        <button type="button" onclick="goToPage(${currentPage + 1})" class="px-3.5 py-2 rounded-full bg-[#00A896] text-white text-xs font-bold border-0 cursor-pointer transition-colors ${nextDis}">
          Next
        </button>
      `;

            container.innerHTML = html;
        }

        // -------------------------------------------------------------------------
        // 6. FILTER, SELECTION & "APPROVE & MASUK KE REKAP" WORKFLOW
        // -------------------------------------------------------------------------
        function goToPage(p) {
            const maxP = Math.max(1, Math.ceil(getFilteredDebtors().length / entriesPerPage));
            if (p < 1 || p > maxP) return;
            currentPage = p;
            renderReviewTable();
        }

        function handleEntriesChange() {
            entriesPerPage = Number(document.getElementById('entriesPerPage').value);
            currentPage = 1;
            renderReviewTable();
        }

        function handleFilterChange() {
            currentPage = 1;
            renderReviewTable();
        }

        function applyQuickCategoryFilter(cat) {
            document.getElementById('kategoriFilter').value = cat;
            currentPage = 1;
            renderReviewTable();
            showToast(`Menyaring antrean dengan Kategori TKBI: ${cat}.`, 'info');
        }

        function applyQuickChangedFilter() {
            document.getElementById('perubahanFilter').value = 'CHANGED_ONLY';
            currentPage = 1;
            renderReviewTable();
            showToast('Menampilkan debitur yang mengalami perubahan klasifikasi.', 'info');
        }

        function resetAllFilters() {
            document.getElementById('reviewSearchInput').value = '';
            document.getElementById('groupFilter').value = 'ALL';
            document.getElementById('revisionStatusFilter').value = 'ALL';
            document.getElementById('kategoriFilter').value = 'ALL';
            document.getElementById('perubahanFilter').value = 'ALL';
            currentPage = 1;
            renderReviewTable();
        }

        function toggleSingleRowCheck(noCif) {
            const target = reviewDebtors.find(d => (d.recordId || d.noCif) === noCif);
            if (target && !target.returnedToRisk) {
                target.checked = !target.checked;
                updateKpiAndApproveButton();
            }
        }

        function toggleSelectAllRows() {
            const isChecked = document.getElementById('selectAllCheckbox').checked;
            const filtered = getFilteredDebtors();
            filtered.forEach(d => {
                if (!d.returnedToRisk) d.checked = isChecked;
            });
            renderReviewTable();
        }

        function openApproveToRekapModal() {
            const targets = getApproveTargetDebtors();
            if (targets.length === 0) {
                showToast('Tidak ada penilaian siap approve ke halaman Rekap.', 'info');
                return;
            }

            const checkedCount = reviewDebtors.filter(d => d.checked && !d.returnedToRisk).length;
            document.getElementById('approveToRekapMessage').innerHTML = checkedCount > 0
                ? `Anda akan mengesahkan <strong>${targets.length} penilaian nasabah terpilih</strong> (sudah direview Financing Risk) untuk masuk ke halaman <strong>Rekapitulasi</strong>:`
                : `Anda akan mengesahkan <strong>seluruh ${targets.length} penilaian nasabah</strong> yang telah direview oleh Financing Risk untuk masuk ke halaman <strong>Rekapitulasi</strong>:`;

            document.getElementById('approveToRekapList').innerHTML = targets.map((d, idx) => `
        <div class="flex items-center justify-between gap-2 py-1.5 border-b border-emerald-200/70 last:border-0">
          <div>
            <span class="font-bold text-slate-900">${idx + 1}. ${d.noCif} — ${d.namaDebitur}</span>
            <span class="block text-[11px] text-slate-600">Grup ${d.grup} &bull; Emisi: ${formatNumberID(d.emission.totalDebtor)} tCO2e (${d.emission.tier})</span>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-white border border-emerald-300 font-extrabold text-[#006072] shrink-0">${d.kategoriTkbi}</span>
        </div>
      `).join('');

            document.getElementById('approveToRekapModal').classList.remove('is-hidden');
        }

        function confirmApproveToRekap(redirectToRekap) {
            const targets = getApproveTargetDebtors();
            if (targets.length === 0) return;

            const note = (document.getElementById('approveToRekapNote').value || '').trim();
            const nowStr = '27/11/2026 08:47';
            const approvedBatches = new Set(targets.map(t => t.batchKey || t.noCif));

            try {
                const existingRaw = localStorage.getItem('tkbi_rekap_approved_records');
                const existingList = existingRaw ? JSON.parse(existingRaw) : [];

                targets.forEach(d => {
                    d.approved = true;
                    d.checked = false;
                    d.historyLogs.unshift({
                        pic: `${ACTIVE_ESG_PROFILE.validatorLabel}<br/><span class="text-xs text-slate-500">${ACTIVE_ESG_PROFILE.groupLabel}</span>`,
                        aktivitas: 'Final Approval & Masuk Rekap',
                        keterangan: `Disetujui final oleh Unit ESG (${d.kategoriTkbi}, Emisi ${formatNumberID(d.emission.totalDebtor)} tCO2e) & masuk ke halaman Rekap. ${note ? 'Catatan: ' + note : ''}`,
                        waktu: nowStr
                    });

                    existingList.unshift({
                        noCif: d.noCif,
                        namaDebitur: d.namaDebitur,
                        grup: d.grup,
                        lbut: d.lbut,
                        kbli: d.kbli,
                        sektorTkbi: d.sektorTkbi,
                        sektorLbut: d.sektorLbut,
                        kategoriTkbi: d.kategoriTkbi,
                        kategoriTerakhir: d.kategoriTerakhir,
                        osPembiayaan: d.osPembiayaan,
                        totalEmisi: d.emission.totalDebtor,
                        emisiPembiayaan: d.emission.financedEmission,
                        emisiTier: d.emission.tier,
                        approvedBy: ACTIVE_ESG_PROFILE.name,
                        approvedAt: nowStr
                    });
                });

                localStorage.setItem('tkbi_rekap_approved_records', JSON.stringify(existingList));
            } catch (e) {
                // Ignore storage errors
            }

            const count = targets.length;
            rekapApprovedTotalCount += count;
            reviewDebtors = reviewDebtors.filter(d => !approvedBatches.has(d.batchKey || d.noCif));

            closeModal('approveToRekapModal');
            renderReviewTable();

            if (redirectToRekap) {
                showToast(`${count} penilaian disetujui & masuk ke Rekap. Membuka halaman Rekap...`, 'success');
                setTimeout(() => {
                    window.location.href = 'rekap.html';
                }, 650);
            } else {
                showToast(`${count} penilaian telah disetujui final oleh Unit ESG dan masuk ke halaman Rekap!`, 'success');
            }
        }

        // -------------------------------------------------------------------------
        // 7. VIEW 2: DETAIL REVIEW NASABAH (READ-ONLY EMISSION & CRITERIA)
        // -------------------------------------------------------------------------
        function openDebtorDetailByCif(noCif) {
            const idx = reviewDebtors.findIndex(d => (d.recordId || d.noCif) === noCif);
            if (idx === -1) return;
            selectedDebtorIndex = idx;
            currentSubView = 'HISTORY';

            document.getElementById('breadcrumbCurrent').textContent = 'Detail Penilaian Nasabah';
            document.getElementById('reviewListView').classList.add('is-hidden');
            document.getElementById('reviewDetailView').classList.remove('is-hidden');

            renderDebtorDetail();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function showReviewListView() {
            document.getElementById('breadcrumbCurrent').textContent = 'Daftar Antrean Verifikasi';
            document.getElementById('reviewDetailView').classList.add('is-hidden');
            document.getElementById('reviewListView').classList.remove('is-hidden');
            renderReviewTable();
        }

        function navigateDetailDebtor(delta) {
            const next = selectedDebtorIndex + delta;
            if (next >= 0 && next < reviewDebtors.length) {
                selectedDebtorIndex = next;
                renderDebtorDetail();
            }
        }

        function switchDetailSubView(viewName) {
            currentSubView = viewName;
            const histBtn = document.getElementById('subTabHistoryBtn');
            const critBtn = document.getElementById('subTabCriteriaBtn');
            const histDiv = document.getElementById('detailSubViewHistory');
            const critDiv = document.getElementById('detailSubViewCriteria');

            if (viewName === 'HISTORY') {
                histBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#006072] text-white border-0 cursor-pointer transition-colors';
                critBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 cursor-pointer transition-colors';
                histDiv.classList.remove('is-hidden');
                critDiv.classList.add('is-hidden');
            } else {
                critBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#006072] text-white border-0 cursor-pointer transition-colors';
                histBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 cursor-pointer transition-colors';
                critDiv.classList.remove('is-hidden');
                histDiv.classList.add('is-hidden');
            }
        }

        // Render Read-Only Perhitungan Emisi GRK Nasabah (Tanpa Edit, Bisa Dalam Revisi)
        function renderDetailEmissionSection() {
            const d = reviewDebtors[selectedDebtorIndex];
            const em = d.emission;
            const bodyEl = document.getElementById('detailEmissionReviewBody');

            const statusBadge = d.returnedToRisk
                ? `<span class="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#E11D48] text-white text-xs font-extrabold uppercase tracking-wide whitespace-nowrap">Dikembalikan ke RISK</span>`
                : `<span class="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#34D399] text-white text-xs font-extrabold uppercase tracking-wide whitespace-nowrap">${em.crrStatus} (READ-ONLY)</span>`;

            bodyEl.innerHTML = `
        <div class="space-y-3">
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] font-extrabold uppercase text-slate-500 block">Emisi Scope 1</span>
              <span class="font-mono text-sm font-extrabold text-slate-900 mt-0.5 block">${formatNumberID(em.scope1)} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] font-extrabold uppercase text-slate-500 block">Emisi Scope 2</span>
              <span class="font-mono text-sm font-extrabold text-slate-900 mt-0.5 block">${formatNumberID(em.scope2)} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] font-extrabold uppercase text-slate-500 block">Emisi Scope 3</span>
              <span class="font-mono text-sm font-extrabold text-slate-900 mt-0.5 block">${formatNumberID(em.scope3)} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <span class="text-[10px] font-extrabold uppercase text-emerald-800 block">Pengurangan Emisi</span>
              <span class="font-mono text-sm font-extrabold text-emerald-800 mt-0.5 block">-${formatNumberID(em.reduction)} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200">
              <span class="text-[10px] font-extrabold uppercase text-[#006072] block">Total Emisi Debitur</span>
              <span class="font-mono text-sm font-black text-[#006072] mt-0.5 block">${formatNumberID(em.totalDebtor)} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-indigo-50/80 border border-indigo-200">
              <span class="text-[10px] font-extrabold uppercase text-indigo-800 block">Emisi Pembiayaan</span>
              <span class="font-mono text-sm font-black text-indigo-900 mt-0.5 block">${formatNumberID(em.financedEmission)} tCO2e</span>
            </div>
          </div>

          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div class="criteria-item-box">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-extrabold">${em.crrStatus}</span>
                <span class="font-extrabold text-slate-900">Kualitas Data: ${em.tier}</span>
                <span class="text-slate-500">&bull;</span>
                <span class="font-bold text-slate-800">Verifikator Eksternal: ${em.verifier}</span>
              </div>
              <p class="m-0 mt-1.5 text-xs text-slate-800 leading-relaxed">
                <strong>Catatan Verifikasi Risk:</strong> ${em.note}
              </p>
            </div>

            <div class="flex flex-wrap items-center justify-end gap-2 shrink-0">
              ${statusBadge}
              <button type="button" onclick="openReturnToRiskModal('EMISI')"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-xs font-extrabold cursor-pointer transition-colors"
                title="Kembalikan ke Financing Risk jika perhitungan emisi kurang/salah">
                <span>&larr; Kembalikan Emisi ke RISK</span>
              </button>
            </div>
          </div>
        </div>
      `;
        }

        function renderDebtorDetail() {
            const d = reviewDebtors[selectedDebtorIndex];

            // Prev / Next buttons
            document.getElementById('detailPrevDebtorBtn').disabled = selectedDebtorIndex <= 0;
            document.getElementById('detailNextDebtorBtn').disabled = selectedDebtorIndex >= reviewDebtors.length - 1;
            document.getElementById('detailDebtorPosition').textContent = `Debitur ${selectedDebtorIndex + 1} dari ${reviewDebtors.length}`;

            // Card 1: FORM PENILAIAN TKBI
            document.getElementById('detailNamaDebitur').textContent = d.namaDebitur;
            document.getElementById('detailNoLoan').textContent = d.noLoan;
            document.getElementById('detailEoUtama').textContent = d.eoUtama;
            document.getElementById('detailNamaGrup').textContent = d.grup;
            document.getElementById('detailSektorFull').textContent = d.sektorFull;
            document.getElementById('detailKodeKbli').textContent = d.kbli;

            // Card 2: HASIL KLASIFIKASI SEMENTARA
            const bigBadge = document.getElementById('detailBigClassificationBadge');
            if (d.kategoriTkbi === outsideTkbi) {
                bigBadge.textContent = outsideTkbi;
                bigBadge.className = 'text-base font-bold text-slate-700';
            } else if (d.kategoriTkbi.startsWith('3')) {
                bigBadge.textContent = 'HIJAU';
                bigBadge.className = 'px-8 py-3 rounded-2xl bg-[#34D399] text-white font-display text-base sm:text-lg font-extrabold tracking-wide shadow-xs text-center';
            } else if (d.kategoriTkbi.startsWith('2')) {
                bigBadge.textContent = 'TRANSISI';
                bigBadge.className = 'px-8 py-3 rounded-2xl bg-[#F59E0B] text-slate-950 font-display text-base sm:text-lg font-extrabold tracking-wide shadow-xs text-center';
            } else {
                bigBadge.textContent = 'TIDAK MEMENUHI';
                bigBadge.className = 'px-6 py-3 rounded-2xl bg-[#E11D48] text-white font-display text-sm sm:text-base font-extrabold tracking-wide shadow-xs text-center';
            }

            let statusText = 'Tervalidasi ' + riskFor(groupCode(d.grup)) + ' • Tinjauan Selesai ESG';
            if (d.returnedToRisk) statusText = 'Dikembalikan ke Financing Risk (' + riskFor(groupCode(d.grup)) + ')';
            else if (d.approved) statusText = 'Validasi ESG OK (Siap Masuk Rekap)';

            document.getElementById('detailReviewStatusPill').textContent = statusText;
            document.getElementById('detailMetode').textContent = `: ${d.metode}`;
            document.getElementById('detailPicName').textContent = `: ${d.picName}`;
            document.getElementById('detailCrrValidator').textContent = `: ${d.crrReviewer}`;
            document.getElementById('detailTanggalPenilaian').textContent = `: ${d.tanggalPenilaian}`;

            // Update Right Assessment & Source Reference Checklist
            const kriteriaStatusEl = document.getElementById('detailChecklistKriteriaStatus');
            const dasStatusEl = document.getElementById('detailChecklistDasStatus');
            const emisiStatusEl = document.getElementById('detailChecklistEmisiStatus');

            const totalItems = d.criteriaSections.reduce((sum, s) => sum + s.groups.reduce((gSum, g) => gSum + g.items.length, 0), 0);
            kriteriaStatusEl.textContent = `: Terisi (${totalItems}/${totalItems} Butir)`;
            kriteriaStatusEl.className = 'font-bold text-emerald-700 shrink-0';

            dasStatusEl.textContent = ': Tersinkronisasi';
            dasStatusEl.className = 'font-bold text-emerald-700 shrink-0';

            emisiStatusEl.textContent = `: ${formatNumberID(d.emission.totalDebtor)} tCO2e (${d.emission.tier})`;
            emisiStatusEl.className = 'font-bold text-emerald-700 shrink-0';

            // Render Card 3: Review Perhitungan Emisi GRK Nasabah (Read-Only)
            renderDetailEmissionSection();

            // Render Sub-View A: RIWAYAT PENILAIAN NASABAH
            document.getElementById('detailHistoryTableBody').innerHTML = d.historyLogs.map(log => `
        <tr class="hover:bg-slate-50">
          <td class="py-3.5 px-4 font-semibold text-slate-800 align-middle">${log.pic}</td>
          <td class="py-3.5 px-4 font-bold text-slate-900 align-middle">${log.aktivitas}</td>
          <td class="py-3.5 px-4 font-medium text-slate-800 leading-relaxed align-middle">${log.keterangan}</td>
          <td class="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap align-middle">${log.waktu}</td>
        </tr>
      `).join('');

            // Render Sub-View B: HASIL PEMENUHAN KRITERIA (READ-ONLY BADGES, TANPA EDIT)
            const critContainer = document.getElementById('criteriaSectionsContainer');
            critContainer.innerHTML = d.criteriaSections.map(sec => {
                const groupsHTML = sec.groups.map(grp => {
                    const subTitleHTML = grp.subtitle
                        ? `<p class="text-xs sm:text-sm font-bold text-[#B91C1C] m-0 mb-2.5">${grp.subtitle}</p>`
                        : '';

                    const itemsHTML = grp.items.map(item => {
                        const isPass = item.status === 'MEMENUHI';
                        const badgeClass = isPass
                            ? 'bg-[#34D399] text-white'
                            : 'bg-[#E11D48] text-white';

                        return `
              <div class="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
                <div class="criteria-item-box">
                  ${item.num}. ${item.text}
                </div>
                <span class="shrink-0 w-full sm:w-44 py-2.5 px-4 rounded-full text-xs font-extrabold tracking-wide uppercase text-center shadow-2xs select-none ${badgeClass}">
                  ${item.status}
                </span>
              </div>
            `;
                    }).join('');

                    return `
            <div class="space-y-2.5">
              ${subTitleHTML}
              <div class="space-y-2.5">
                ${itemsHTML}
              </div>
            </div>
          `;
                }).join('');

                return `
          <div class="space-y-3.5">
            <div class="section-teal-banner">
              ${sec.bannerTitle}
            </div>
            <div class="space-y-4 px-1">
              ${groupsHTML}
            </div>
          </div>
        `;
            }).join('');

            switchDetailSubView(currentSubView);
        }

        // -------------------------------------------------------------------------
        // 8. ACTION MODALS (KEMBALIKAN KE RISK, SELESAI & TANDAI OK, REFERENSI)
        // -------------------------------------------------------------------------
        function openReturnToRiskModal(focusArea = 'UMUM') {
            const d = reviewDebtors[selectedDebtorIndex];
            document.getElementById('returnToRiskDebtorSubtitle').textContent = `${d.namaDebitur} (CIF: ${d.noCif})`;

            const scopeSelect = document.getElementById('riskRevisionScope');
            if (focusArea === 'EMISI') {
                scopeSelect.value = 'Perhitungan Emisi GRK';
            } else {
                scopeSelect.value = 'Perhitungan Emisi GRK & Jawaban Penilaian Kriteria';
            }

            document.getElementById('riskNoteInput').value = '';
            document.getElementById('returnToRiskModal').classList.remove('is-hidden');
        }

        function submitReturnToRisk() {
            const d = reviewDebtors[selectedDebtorIndex];
            const scope = document.getElementById('riskRevisionScope').value;
            const note = (document.getElementById('riskNoteInput').value || '').trim() ||
                'Mohon verifikasi ulang perhitungan emisi GRK dan kesesuaian jawaban kriteria penilaian nasabah.';

            d.returnedToRisk = true;
            d.approved = false;
            d.checked = false;

            d.historyLogs.unshift({
                pic: `${ACTIVE_ESG_PROFILE.validatorLabel}<br/><span class="text-xs text-slate-500">${ACTIVE_ESG_PROFILE.groupLabel}</span>`,
                aktivitas: 'Dikembalikan ke RISK',
                keterangan: `<strong>Fokus Revisi (${scope}):</strong> "${note}"`,
                waktu: '27/11/2026 08:47'
            });

            closeModal('returnToRiskModal');
            switchDetailSubView('HISTORY');
            renderDebtorDetail();
            showToast(`Penilaian ${d.namaDebitur} dikembalikan ke Financing Risk (${scope}).`, 'info');
        }

        function openFinalApproveModal() {
            const d = reviewDebtors[selectedDebtorIndex];
            document.getElementById('finalApproveSummary').textContent =
                `Menandai hasil penilaian TKBI & emisi GRK (${formatNumberID(d.emission.totalDebtor)} tCO2e) untuk ${d.namaDebitur} (${d.noCif}) sudah OK dengan klasifikasi ${d.kategoriTkbi}.`;
            document.getElementById('finalApproveModal').classList.remove('is-hidden');
        }

        function confirmFinalApproval() {
            const d = reviewDebtors[selectedDebtorIndex];
            const note = (document.getElementById('finalApproveNote').value || '').trim();

            d.returnedToRisk = false;
            d.approved = true;
            d.checked = true;
            d.historyLogs.unshift({
                pic: `${ACTIVE_ESG_PROFILE.validatorLabel}<br/><span class="text-xs text-slate-500">${ACTIVE_ESG_PROFILE.groupLabel}</span>`,
                aktivitas: 'Validasi ESG OK',
                keterangan: `Penilaian nasabah &amp; emisi GRK ditandai OK (${d.kategoriTkbi}). ${note ? 'Catatan: ' + note : ''}`,
                waktu: '27/11/2026 08:47'
            });

            closeModal('finalApproveModal');
            showToast(`${d.namaDebitur} ditandai OK. Klik "Approve & Masuk ke Rekap" di bawah tabel untuk mengirim ke Rekap.`, 'success');
            showReviewListView();
        }

        function openReferenceModal(refType) {
            const d = reviewDebtors[selectedDebtorIndex];
            let title = 'Ringkasan Referensi Data Penilaian';
            let statusBadge = 'Terverifikasi Sistem';
            let detailHtml = '';

            if (refType === 'KUESIONER') {
                title = 'Kelengkapan Isian Kriteria Penilaian (TSC, DNSH, RMT & Sosial)';
                statusBadge = 'Terisi & Tervalidasi ' + riskFor(groupCode(d.grup));
                const totalItems = d.criteriaSections.reduce((sum, s) => sum + s.groups.reduce((gSum, g) => gSum + g.items.length, 0), 0);
                const passedItems = d.criteriaSections.reduce((sum, s) => sum + s.groups.reduce((gSum, g) => gSum + g.items.filter(i => i.status === 'MEMENUHI').length, 0), 0);
                detailHtml = `
                  <p class="text-slate-700 leading-relaxed m-0 pt-2 border-t border-slate-200">
                    Seluruh <strong>${totalItems} butir parameter kuesioner</strong> (TSC, DNSH, RMT 2a/2b, dan Aspek Sosial) telah diisi oleh Unit Bisnis (<strong>${d.grup}</strong>) dan divalidasi oleh <strong>${d.crrReviewer}</strong> dengan status <strong>${passedItems} Memenuhi</strong> dan <strong>${totalItems - passedItems} Tidak Memenuhi</strong>.
                  </p>
                `;
            } else if (refType === 'DAS_DDM') {
                title = 'Sinkronisasi Data Fasilitas & KBLI (DAS / DDM)';
                statusBadge = 'Tersinkronisasi EOD';
                detailHtml = `
                  <p class="text-slate-700 leading-relaxed m-0 pt-2 border-t border-slate-200">
                    Data pokok fasilitas pembiayaan (Key Matching: <strong>CIF ${d.noCif} + No. Loan ${d.noLoan}</strong>), serta kode <strong>KBLI ${d.kbli}</strong> ditarik otomatis dari snapshot harian <strong>DAS/DDM</strong>.
                  </p>
                `;
            } else {
                title = 'Validasi Perhitungan Emisi GRK Debitur (CRMS / Form T1)';
                statusBadge = `${d.emission.crrStatus} • ${d.emission.tier}`;
                detailHtml = `
                  <p class="text-slate-700 leading-relaxed m-0 pt-2 border-t border-slate-200">
                    Total Emisi Debitur sebesar <strong>${formatNumberID(d.emission.totalDebtor)} tCO2e</strong> (Scope 1: ${formatNumberID(d.emission.scope1)}, Scope 2: ${formatNumberID(d.emission.scope2)}, Scope 3: ${formatNumberID(d.emission.scope3)}, Pengurangan: -${formatNumberID(d.emission.reduction)} tCO2e) telah diinput Unit Bisnis dan diverifikasi oleh <strong>${d.crrReviewer}</strong>.
                  </p>
                `;
            }

            document.getElementById('docPreviewTitle').textContent = title;
            document.getElementById('docPreviewBody').innerHTML = `
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="font-bold text-slate-900">${d.namaDebitur} (CIF: ${d.noCif})</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">${statusBadge}</span>
                </div>
                <p class="text-slate-600 m-0">No. Loan / Rekening: <strong class="font-mono text-slate-900">${d.noLoan}</strong> &bull; Sektor KBLI: <strong>${d.kbli}</strong></p>
                ${detailHtml}
              </div>
            `;
            document.getElementById('docPreviewModal').classList.remove('is-hidden');
        }

        function openGuideModal() {
            document.getElementById('guideModal').classList.remove('is-hidden');
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('is-hidden');
        }

        // -------------------------------------------------------------------------
        // 9. SIDEBAR, BELL & TOAST NOTIFICATIONS
        // -------------------------------------------------------------------------
        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-open');
            document.getElementById('mobileBackdrop').classList.toggle('is-hidden');
        }

        function toggleBellDropdown() {
            document.getElementById('accountDropdown').classList.add('is-hidden');
            const accountBtn = document.getElementById('accountMenuBtn');
            const accountChevron = document.getElementById('accountChevronIcon');
            if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
            if (accountChevron) accountChevron.classList.remove('rotate-180');
            document.getElementById('bellDropdown').classList.toggle('is-hidden');
        }

        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            const borderColor = type === 'success' ? '#16A34A' : '#006072';

            toast.style.borderLeft = `4px solid ${borderColor}`;
            toast.className = 'pointer-events-auto bg-white border border-slate-200 rounded-xl shadow-xl p-3.5 text-xs text-slate-800 flex items-start gap-2.5 transition-all duration-300';
            toast.innerHTML = `
        <svg class="w-4 h-4 shrink-0 mt-0.5" style="color: ${borderColor};" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div class="flex-1 leading-relaxed font-semibold text-slate-800">${message}</div>
      `;

            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3400);
        }

        // Close dropdowns on outside click & Escape key support
        document.addEventListener('click', function (e) {
            if (!e.target.closest('#bellDropdown') && !e.target.closest('button[aria-label="Notifikasi Review"]')) {
                document.getElementById('bellDropdown').classList.add('is-hidden');
            }

            const accountWrapper = document.getElementById('accountMenuWrapper');
            const accountDropdown = document.getElementById('accountDropdown');
            const accountBtn = document.getElementById('accountMenuBtn');
            const accountChevron = document.getElementById('accountChevronIcon');
            if (accountWrapper && !accountWrapper.contains(e.target)) {
                accountDropdown.classList.add('is-hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                ['approveToRekapModal', 'returnToRiskModal', 'finalApproveModal', 'docPreviewModal', 'guideModal'].forEach(closeModal);
                document.getElementById('bellDropdown').classList.add('is-hidden');
                const accountDropdown = document.getElementById('accountDropdown');
                const accountBtn = document.getElementById('accountMenuBtn');
                const accountChevron = document.getElementById('accountChevronIcon');
                if (accountDropdown) accountDropdown.classList.add('is-hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');
            }
        });

        // Immediate & Guaranteed Initialization
        function initReviewApp() {
            initEsgSession();
            renderReviewTable();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initReviewApp);
        } else {
            initReviewApp();
        }
