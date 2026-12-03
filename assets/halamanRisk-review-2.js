const CURRENT_REVIEWER = {
            name: 'Budi Santoso',
            unitLabel: 'Financing Risk • CRR',
            actorLabel: 'Budi Santoso (Financing Risk • CRR)'
        };

        // -------------------------------------------------------------------------
        // 1. DEFAULT CRITERIA TEMPLATE FOR DEBTOR DETAIL VIEW
        // -------------------------------------------------------------------------
        function buildStandardCriteriaSet(tsc3Status = 'TIDAK MEMENUHI', dnsh1Status = 'MEMENUHI') {
            return {
                TSC: [
                    {
                        id: 'tsc-1',
                        num: 1,
                        text: 'Memperoleh sertifikasi di tingkat nasional atau internasional yang selaras dengan standar yang diakui secara internasional',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'tsc-2',
                        num: 2,
                        text: 'Menyediakan IFMP yang menjelaskan bentuk penerapan semua praktik inti yang berlaku dan relevan, atau sebanyak mungkin yang dapat diterapkan, untuk memastikan keselarasan dengan sertifikasi yang menjadi proksi. Penerapan praktik non-inti bersifat opsional;',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'tsc-3',
                        num: 3,
                        text: 'Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK di aktivitas pertanian tanaman semusim dan tahunan, mengikuti standar akuntansi karbon nasional maupun internasional untuk akuntansi karbon berbasis proyek atau berbasis organisasi. Penilaian GRK tidak perlu diverifikasi oleh pihak ketiga atau eksternal. Kriteria 3 dianggap terpenuhi jika penilaian GRK telah tercakup dalam IFMP sebagaimana dimaksud pada Kriteria 2, atau dalam sertifikasi sebagaimana dimaksud pada Kriteria 1.',
                        status: tsc3Status
                    }
                ],
                DNSH: [
                    {
                        id: 'dnsh-1',
                        num: 1,
                        text: 'Jika Aktivitas memiliki potensi dampak negatif yang terkait dengan penggunaan sumber daya air, maka Aktivitas perlu mengelola risiko yang berpotensi menurunkan kualitas air dan mengganggu kuantitas air dengan melakukan konsumsi air pada tingkat yang wajar serta memiliki rencana penggunaan air dan pengelolaan konservasi sesuai dengan ketentuan yang berlaku.',
                        status: dnsh1Status
                    },
                    {
                        id: 'dnsh-2',
                        num: 2,
                        text: 'Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas udara, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas udara sesuai dengan ketentuan yang berlaku.',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'dnsh-3',
                        num: 3,
                        text: 'Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas tanah, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas tanah sesuai dengan ketentuan yang berlaku.',
                        status: 'MEMENUHI'
                    }
                ],
                RMT: [
                    {
                        id: 'rmt-1',
                        groupHeader: 'RMT 2a - Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian',
                        num: 1,
                        text: 'Apakah aktivitas ekonomi memulihkan dampak negatif melalui berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain untuk mengurangi dampak negatif yang timbul?',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'rmt-2',
                        num: 2,
                        text: 'Apakah tindakan yang dilakukan berkontribusi terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'rmt-3',
                        num: 3,
                        text: 'Jika aktivitas ekonomi tersebut baru dan belum dimulai, apakah telah terdapat rencana upaya perbaikan dalam mengatasi potensi kerugian/dampak negatif yang mungkin timbul ke depan?',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'rmt-4',
                        groupHeader: 'RMT 2b - Tidak lagi menimbulkan kerugian/dampak negatif yang signifikan bagi EO lain pada saat dilakukan penilaian',
                        num: 1,
                        text: 'Apakah hasil pemantauan independen atau dokumen verifikasi lingkungan membuktikan bahwa dampak negatif sebelumnya telah dipulihkan sepenuhnya dan tidak lagi menimbulkan kerugian signifikan bagi Environmental Objective (EO) lainnya?',
                        status: 'MEMENUHI'
                    }
                ],
                SOCIAL: [
                    {
                        id: 'soc-1',
                        groupHeader: 'Kriteria Aspek Sosial - Perlindungan dan Penghormatan Hak Asasi Manusia',
                        num: 1,
                        text: 'Kebebasan berserikat dan pengakuan efektif atas hak untuk berunding bersama.',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-2',
                        num: 2,
                        text: 'Penghapusan segala bentuk kerja paksa atau kerja wajib*.',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-3',
                        num: 3,
                        text: 'Penghapusan efektif pekerja anak*.',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-4',
                        num: 4,
                        text: 'Penghapusan diskriminasi dalam pekerjaan dan jabatan*.',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-5',
                        num: 5,
                        text: 'Lingkungan kerja yang aman, selamat dan sehat*.',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-6',
                        groupHeader: 'Kriteria Aspek Sosial - Ketenagakerjaan & K3',
                        num: 1,
                        text: 'Pemenuhan Norma Keselamatan dan Kesehatan Kerja (K3) dan/atau Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-7',
                        num: 2,
                        text: 'Setiap pekerja yang mengalami Kecelakaan Kerja (KK) atau Penyakit Akibat Kerja (PAK) maupun penyakit lainnya mendapatkan pelayanan kesehatan secara memadai (sesuai ketentuan).',
                        status: 'MEMENUHI'
                    },
                    {
                        id: 'soc-8',
                        num: 3,
                        text: 'Setiap pekerja yang menjadi korban KK atau PAK mendapatkan kompensasi berupa pelayanan kesehatan maupun kompensasi lainnya sesuai peraturan perundang-undangan.',
                        status: 'MEMENUHI'
                    }
                ]
            };
        }

        // -------------------------------------------------------------------------
        // 2. QUEUE DEBTORS DATASET (DILENGKAPI DATA PERHITUNGAN EMISI & REVIEW STATUS)
        // -------------------------------------------------------------------------
        let reviewQueueList = [
            {
                cif: '50000805',
                namaDebitur: 'PT Bangsa Bunga',
                noRekening: '0021-8834-1102',
                group: 'CB1G',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                kbli: '01111 - Pertanian Jagung',
                eoUtama: 'EO 2',
                metode: 'TSC',
                pic: 'Asyrafi Malik Wardana',
                tanggalPenilaian: 'Rabu, 30 September 2026',
                initialCategory: '2-Transisi',
                currentCategory: '2-Transisi',
                reviewedStatus: 'PENDING', // 'PENDING' | 'DONE'
                selected: false,
                emission: {
                    hasDebtorData: 'YA',
                    sourceLabel: 'Data Debitur Real-Time (Input Unit Bisnis)',
                    scope1: 120,
                    scope2: 450,
                    scope3: 630,
                    reduction: 80,
                    totalDebtor: 1120,
                    financedEmission: 336,
                    verifier: 'YA',
                    tier: 'Tier 1',
                    reviewStatus: 'SESUAI',
                    reviewNote: 'Angka Scope 1-3 dan pengurangan emisi sesuai laporan inventarisasi GRK terlampir.'
                },
                criteria: buildStandardCriteriaSet('TIDAK MEMENUHI', 'MEMENUHI'),
                auditTrail: [
                    {
                        timestamp: '30 Sep 2026 • 14:20 WIB',
                        actor: 'Asyrafi Malik Wardana (CB1 • Unit Bisnis)',
                        criterionLabel: 'Submit Penilaian Awal & Emisi GRK',
                        changeText: 'Draft -> 2-Transisi (Total Emisi: 1.120 tCO2e)',
                        note: 'Pengajuan penilaian awal selesai. Kriteria TSC #3 ditandai Tidak Memenuhi karena lampiran GRK mandiri belum diverifikasi terpisah.'
                    },
                    {
                        timestamp: '01 Okt 2026 • 09:05 WIB',
                        actor: 'Sistem TKBI EOD',
                        criterionLabel: 'Antrean Verifikasi CRR',
                        changeText: 'Masuk Antrean Financing Risk',
                        note: 'Menunggu review perhitungan emisi GRK & kriteria oleh lini kedua (Financing Risk • CRR).'
                    }
                ]
            },
            {
                cif: '50000912',
                namaDebitur: 'PT Surya Nusantara Energi',
                noRekening: '0021-9910-4418',
                group: 'CB2G',
                sektor: 'Energi dan Ketenagalistrikan',
                kbli: '35101 - Pembangkitan Tenaga Listrik PLTS',
                eoUtama: 'EO 1',
                metode: 'TSC',
                pic: 'Dina Maharani',
                tanggalPenilaian: 'Kamis, 01 Oktober 2026',
                initialCategory: '3-Hijau',
                currentCategory: '3-Hijau',
                reviewedStatus: 'PENDING',
                selected: false,
                emission: {
                    hasDebtorData: 'YA',
                    sourceLabel: 'Data Debitur Real-Time (Input Unit Bisnis)',
                    scope1: 15,
                    scope2: 40,
                    scope3: 95,
                    reduction: 50,
                    totalDebtor: 100,
                    financedEmission: 30,
                    verifier: 'YA',
                    tier: 'Tier 1',
                    reviewStatus: 'SESUAI',
                    reviewNote: 'Terverifikasi laporan keberlanjutan (Sustainability Report) 2026.'
                },
                criteria: buildStandardCriteriaSet('MEMENUHI', 'MEMENUHI'),
                auditTrail: [
                    {
                        timestamp: '01 Okt 2026 • 11:10 WIB',
                        actor: 'Dina Maharani (CB2 • Unit Bisnis)',
                        criterionLabel: 'Submit Penilaian Awal TKBI',
                        changeText: 'Draft -> 3-Hijau (Total Emisi: 100 tCO2e)',
                        note: 'Seluruh kriteria TSC, DNSH, RMT, dan Aspek Sosial terpenuhi dengan sertifikat kelayakan emisi.'
                    }
                ]
            },
            {
                cif: '50001044',
                namaDebitur: 'PT Agro Lestari Makmur',
                noRekening: '0021-7741-2209',
                group: 'CB1G',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                kbli: '01262 - Perkebunan Kelapa Sawit',
                eoUtama: 'EO 3',
                metode: 'TSC',
                pic: 'Rendra Pratama',
                tanggalPenilaian: 'Jumat, 02 Oktober 2026',
                initialCategory: '1-Tidak Memenuhi',
                currentCategory: '1-Tidak Memenuhi',
                reviewedStatus: 'PENDING',
                selected: false,
                emission: {
                    hasDebtorData: 'TIDAK',
                    sourceLabel: 'Proyeksi Otomatis ESG (Tier 4)',
                    scope1: 310,
                    scope2: 520,
                    scope3: 890,
                    reduction: 60,
                    totalDebtor: 1660,
                    financedEmission: 498,
                    verifier: 'Tidak',
                    tier: 'Tier 4',
                    reviewStatus: 'PERLU PERBAIKAN',
                    reviewNote: 'Debitur belum menyampaikan data emisi aktual; menggunakan proyeksi sektoral Tier 4.'
                },
                criteria: buildStandardCriteriaSet('MEMENUHI', 'TIDAK MEMENUHI'),
                auditTrail: [
                    {
                        timestamp: '02 Okt 2026 • 16:40 WIB',
                        actor: 'Rendra Pratama (CB1 • Unit Bisnis)',
                        criterionLabel: 'Submit Penilaian Awal TKBI',
                        changeText: 'Draft -> 1-Tidak Memenuhi (Emisi Tier 4: 1.660 tCO2e)',
                        note: 'Dokumen rencana pengelolaan konservasi sumber daya air (DNSH #1) belum memenuhi baku mutu.'
                    }
                ]
            },
            {
                cif: '50001128',
                namaDebitur: 'PT Graha Konstruksi Hijau',
                noRekening: '0021-6652-8831',
                group: 'EBG',
                sektor: 'Konstruksi dan Real Estate',
                kbli: '41011 - Konstruksi Gedung Hunian',
                eoUtama: 'EO 1',
                metode: 'SDT',
                pic: 'Nadia Kusuma',
                tanggalPenilaian: 'Senin, 05 Oktober 2026',
                initialCategory: '2-Transisi',
                currentCategory: '2-Transisi',
                reviewedStatus: 'PENDING',
                selected: false,
                emission: {
                    hasDebtorData: 'YA',
                    sourceLabel: 'Data Debitur Real-Time (Input Unit Bisnis)',
                    scope1: 95,
                    scope2: 210,
                    scope3: 340,
                    reduction: 45,
                    totalDebtor: 600,
                    financedEmission: 180,
                    verifier: 'TIDAK',
                    tier: 'Tier 2',
                    reviewStatus: 'SESUAI',
                    reviewNote: 'Perhitungan emisi berbasis laporan operasional proyek konstruksi.'
                },
                criteria: buildStandardCriteriaSet('TIDAK MEMENUHI', 'MEMENUHI'),
                auditTrail: [
                    {
                        timestamp: '05 Okt 2026 • 10:15 WIB',
                        actor: 'Nadia Kusuma (EBG • Unit Bisnis)',
                        criterionLabel: 'Submit Penilaian Awal TKBI (SDT)',
                        changeText: 'Draft -> 2-Transisi (Total Emisi: 600 tCO2e)',
                        note: 'Sertifikasi bangunan hijau EDGE masih dalam tahap audit akhir.'
                    }
                ]
            },
            {
                cif: '50001209',
                namaDebitur: 'PT Cakrawala Data Indonesia',
                noRekening: '0021-5519-7704',
                group: 'CB2G',
                sektor: 'Information and Communication (IC)',
                kbli: '62019 - Aktivitas Pemrograman Lainnya',
                eoUtama: 'EO 1',
                metode: 'TSC',
                pic: 'Fajar Nugroho',
                tanggalPenilaian: 'Selasa, 06 Oktober 2026',
                initialCategory: '3-Hijau',
                currentCategory: '3-Hijau',
                reviewedStatus: 'PENDING',
                selected: false,
                emission: {
                    hasDebtorData: 'YA',
                    sourceLabel: 'Data Debitur Real-Time (Input Unit Bisnis)',
                    scope1: 12,
                    scope2: 185,
                    scope3: 75,
                    reduction: 32,
                    totalDebtor: 240,
                    financedEmission: 72,
                    verifier: 'YA',
                    tier: 'Tier 1',
                    reviewStatus: 'SESUAI',
                    reviewNote: 'Konsumsi energi pusat data terverifikasi PUE dan sertifikat REC.'
                },
                criteria: buildStandardCriteriaSet('MEMENUHI', 'MEMENUHI'),
                auditTrail: [
                    {
                        timestamp: '06 Okt 2026 • 13:50 WIB',
                        actor: 'Fajar Nugroho (CB2 • Unit Bisnis)',
                        criterionLabel: 'Submit Penilaian Awal TKBI',
                        changeText: 'Draft -> 3-Hijau (Total Emisi: 240 tCO2e)',
                        note: 'Solusi analitik efisiensi energi memenuhi kriteria enabling ICT dan DNSH E-Waste.'
                    }
                ]
            },
            {
                cif: '50001377',
                namaDebitur: 'CV Baja Mandiri Presisi',
                noRekening: '0021-4402-9012',
                group: 'SME',
                sektor: 'Manufaktur',
                kbli: '24101 - Industri Besi dan Baja Dasar',
                eoUtama: 'EO 1',
                metode: 'SDT',
                pic: 'Bagus Santoso',
                tanggalPenilaian: 'Rabu, 07 Oktober 2026',
                initialCategory: '2-Transisi',
                currentCategory: '2-Transisi',
                reviewedStatus: 'PENDING',
                selected: false,
                emission: {
                    hasDebtorData: 'TIDAK',
                    sourceLabel: 'Proyeksi Otomatis ESG (Tier 4)',
                    scope1: 180,
                    scope2: 390,
                    scope3: 510,
                    reduction: 40,
                    totalDebtor: 1040,
                    financedEmission: 312,
                    verifier: 'Tidak',
                    tier: 'Tier 4',
                    reviewStatus: 'SESUAI',
                    reviewNote: 'Estimasi sektoral Tier 4 untuk segmen UMKM manufaktur logam.'
                },
                criteria: buildStandardCriteriaSet('TIDAK MEMENUHI', 'MEMENUHI'),
                auditTrail: [
                    {
                        timestamp: '07 Okt 2026 • 15:05 WIB',
                        actor: 'Bagus Santoso (SME • Unit Bisnis)',
                        criterionLabel: 'Submit Penilaian Awal TKBI (SDT)',
                        changeText: 'Draft -> 2-Transisi (Emisi Tier 4: 1.040 tCO2e)',
                        note: 'Peta jalan dekarbonisasi tungku industri sedang dalam proses finalisasi.'
                    }
                ]
            }
        ];

        // -------------------------------------------------------------------------
        // 3. APPLICATION STATE FOR ACTIVE DEBTOR & FOCUSED PENCIL EDIT MODE
        // -------------------------------------------------------------------------
        let activeDebtorCif = '50000805';
        let focusedEditState = null;
        let isEditingEmission = false;
        let pendingDecisionType = '';

        function getActiveDebtor() {
            return reviewQueueList.find(d => d.cif === activeDebtorCif) || reviewQueueList[0];
        }

        function getCategoryRank(catStr) {
            if (catStr.startsWith('3')) return '3';
            if (catStr.startsWith('2')) return '2';
            return '1';
        }

        function getTransitionCode(debtor) {
            return `${getCategoryRank(debtor.initialCategory)} -> ${getCategoryRank(debtor.currentCategory)}`;
        }

        // -------------------------------------------------------------------------
        // 4. QUEUE TABLE RENDERING & FILTERING (TAMPILAN 1)
        // -------------------------------------------------------------------------
        function getReadyToSendEsgDebtors() {
            return reviewQueueList.filter(d => d.reviewedStatus === 'DONE' || d.selected);
        }

        function updateQueueKpis() {
            const reviewedCount = reviewQueueList.filter(d => d.reviewedStatus === 'DONE').length;
            const readyCount = getReadyToSendEsgDebtors().length;

            document.getElementById('kpiQueueTotal').textContent = reviewQueueList.length;
            document.getElementById('kpiQueueReviewed').textContent = reviewedCount;
            document.getElementById('kpiQueueHijau').textContent = reviewQueueList.filter(d => d.currentCategory === '3-Hijau').length;
            document.getElementById('kpiQueueTransisi').textContent = reviewQueueList.filter(d => d.currentCategory === '2-Transisi').length;
            document.getElementById('kpiQueueTidak').textContent = reviewQueueList.filter(d => d.currentCategory === '1-Tidak Memenuhi').length;

            document.getElementById('readyEsgCountBadge').textContent = readyCount;
            document.getElementById('navReviewCountBadge').textContent = reviewQueueList.length;
        }

        function getFilteredQueue() {
            const search = (document.getElementById('queueSearchInput').value || '').trim().toLowerCase();
            const groupFilter = document.getElementById('queueGroupFilter').value;
            const catFilter = document.getElementById('queueCategoryFilter').value;
            const reviewFilter = document.getElementById('queueReviewStatusFilter').value;
            const transFilter = document.getElementById('queueTransitionFilter').value;

            return reviewQueueList.filter(d => {
                if (groupFilter !== 'ALL' && d.group !== groupFilter) return false;
                if (catFilter !== 'ALL' && d.currentCategory !== catFilter) return false;
                if (reviewFilter !== 'ALL' && d.reviewedStatus !== reviewFilter) return false;

                const code = getTransitionCode(d);
                if (transFilter === 'CHANGED_ANY') {
                    if (d.initialCategory === d.currentCategory) return false;
                } else if (transFilter !== 'ALL') {
                    if (code !== transFilter) return false;
                }

                if (search) {
                    const hay = `${d.cif} ${d.namaDebitur} ${d.noRekening} ${d.group} ${d.sektor} ${d.kbli} ${d.currentCategory} ${d.emission.tier} ${d.emission.totalDebtor}`.toLowerCase();
                    if (!hay.includes(search)) return false;
                }
                return true;
            });
        }

        function renderCategoryPillHTML(cat) {
            if (cat === '3-Hijau') {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold whitespace-nowrap">3-Hijau</span>`;
            }
            if (cat === '2-Transisi') {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lime-200 text-lime-950 border border-lime-300 text-xs font-extrabold whitespace-nowrap">2-Transisi</span>`;
            }
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-xs font-extrabold whitespace-nowrap">1-Tidak Memenuhi</span>`;
        }

        function renderReviewStatusPillHTML(status) {
            if (status === 'DONE') {
                return `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[11px] font-extrabold whitespace-nowrap">&#10003; Selesai Direview</span>`;
            }
            return `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[11px] font-bold whitespace-nowrap">Belum Direview</span>`;
        }

        function renderQueueTable() {
            updateQueueKpis();

            const search = (document.getElementById('queueSearchInput').value || '').trim();
            const groupFilter = document.getElementById('queueGroupFilter').value;
            const catFilter = document.getElementById('queueCategoryFilter').value;
            const reviewFilter = document.getElementById('queueReviewStatusFilter').value;
            const transFilter = document.getElementById('queueTransitionFilter').value;
            const banner = document.getElementById('queueFilterBanner');

            const parts = [];
            if (groupFilter !== 'ALL') parts.push(`Group: ${groupFilter}`);
            if (catFilter !== 'ALL') parts.push(`Kategori: ${catFilter}`);
            if (reviewFilter !== 'ALL') parts.push(`Status Review: ${reviewFilter === 'DONE' ? 'Selesai Direview' : 'Belum Direview'}`);
            if (transFilter !== 'ALL') parts.push(`Perubahan: ${transFilter === 'CHANGED_ANY' ? 'Semua yang Berubah' : transFilter}`);
            if (search) parts.push(`Pencarian: "${search}"`);

            if (parts.length > 0) {
                document.getElementById('queueFilterBannerText').textContent = `Filter Aktif: ${parts.join('  •  ')}`;
                banner.classList.remove('is-hidden');
            } else {
                banner.classList.add('is-hidden');
            }

            const maxRows = Number(document.getElementById('queueRowsSelect').value || 10);
            const filtered = getFilteredQueue();
            const visible = filtered.slice(0, maxRows);
            const tbody = document.getElementById('queueTableBody');

            if (visible.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="13" class="py-12 px-4 text-center text-slate-500 font-medium">
              Tidak ditemukan data debitur pada antrean verifikasi yang sesuai dengan filter.
            </td>
          </tr>
        `;
                document.getElementById('queueShowingText').textContent = 'Show 0 of 0 entries';
                return;
            }

            tbody.innerHTML = visible.map((d, idx) => {
                const isDone = d.reviewedStatus === 'DONE';
                const rowBg = isDone ? 'bg-emerald-50/40' : (idx % 2 === 1 ? 'bg-slate-50' : 'bg-white');
                const emStatusColor = d.emission.reviewStatus === 'SESUAI' ? 'text-emerald-700' : 'text-amber-700';

                return `
          <tr class="${rowBg} hover:bg-teal-50/60 transition-colors">
            <td class="sticky-col-check ${rowBg} py-3.5 px-3 text-center">
              <input type="checkbox" ${d.selected ? 'checked' : ''} onchange="toggleQueueRowSelect('${d.cif}', this.checked)" aria-label="Pilih ${d.namaDebitur}" class="w-4 h-4 rounded cursor-pointer accent-[#006072]" />
            </td>
            <td class="sticky-col-cif ${rowBg} py-3.5 px-3 font-mono text-xs font-extrabold text-slate-800">${d.cif}</td>
            <td class="sticky-col-name ${rowBg} py-3.5 px-4 font-bold text-slate-900">
              <div>${d.namaDebitur}</div>
              ${d.cif === '50000805' ? `<span class="text-[10px] font-bold text-[#006072]">Debitur Prioritas Review</span>` : ''}
            </td>
            <td class="py-3.5 px-3.5 font-mono text-xs text-slate-700 whitespace-nowrap">${d.noRekening}</td>
            <td class="py-3.5 px-3 text-center">
              <span class="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">${d.group}</span>
            </td>
            <td class="py-3.5 px-4">
              <div class="font-bold text-slate-800 text-xs">${d.sektor}</div>
              <div class="text-[11px] text-slate-500">${d.kbli}</div>
            </td>
            <td class="py-3.5 px-3 text-center whitespace-nowrap">
              <div class="font-mono text-xs font-extrabold text-slate-900">${d.emission.totalDebtor.toLocaleString('id-ID')} tCO2e</div>
              <div class="text-[10px] font-bold ${emStatusColor}">${d.emission.tier} &bull; ${d.emission.reviewStatus}</div>
            </td>
            <td class="py-3.5 px-3 text-center">
              <span class="px-2.5 py-0.5 rounded-full bg-teal-100 text-[#006072] text-xs font-extrabold">${d.metode}</span>
            </td>
            <td class="py-3.5 px-3 text-center">${renderCategoryPillHTML(d.initialCategory)}</td>
            <td class="py-3.5 px-3 text-center">${renderCategoryPillHTML(d.currentCategory)}</td>
            <td class="py-3.5 px-3 text-center">${renderReviewStatusPillHTML(d.reviewedStatus)}</td>
            <td class="py-3.5 px-3.5 text-xs text-slate-700 whitespace-nowrap">${d.tanggalPenilaian}</td>
            <td class="sticky-col-action ${rowBg} py-3.5 px-4 text-center">
              <button type="button" onclick="openDebtorDetail('${d.cif}')" class="btn-teal-primary px-4 py-1.5 text-xs shadow-2xs">
                Detail
              </button>
            </td>
          </tr>
        `;
            }).join('');

            document.getElementById('queueShowingText').textContent = `Show 1 to ${visible.length} of ${reviewQueueList.length} entries`;
        }

        function handleQueueFilterChange() {
            renderQueueTable();
        }

        function quickFilterCategory(cat) {
            document.getElementById('queueCategoryFilter').value = cat;
            document.getElementById('queueTransitionFilter').value = 'ALL';
            document.getElementById('queueReviewStatusFilter').value = 'ALL';
            renderQueueTable();
            showToast(`Menyaring antrean kategori: ${cat}`, 'info');
        }

        function quickFilterReviewedOnly() {
            document.getElementById('queueReviewStatusFilter').value = 'DONE';
            document.getElementById('queueCategoryFilter').value = 'ALL';
            document.getElementById('queueTransitionFilter').value = 'ALL';
            renderQueueTable();
            showToast('Menampilkan debitur yang telah selesai direview oleh CRR.', 'info');
        }

        function resetQueueFilters() {
            document.getElementById('queueSearchInput').value = '';
            document.getElementById('queueGroupFilter').value = 'ALL';
            document.getElementById('queueCategoryFilter').value = 'ALL';
            document.getElementById('queueReviewStatusFilter').value = 'ALL';
            document.getElementById('queueTransitionFilter').value = 'ALL';
            renderQueueTable();
        }

        function toggleQueueRowSelect(cif, checked) {
            const item = reviewQueueList.find(d => d.cif === cif);
            if (item) item.selected = checked;
            updateQueueKpis();
        }

        function toggleSelectAllQueue(masterCb) {
            const visible = getFilteredQueue();
            visible.forEach(d => { d.selected = masterCb.checked; });
            renderQueueTable();
        }

        // -------------------------------------------------------------------------
        // 5. NAVIGATION BETWEEN TAMPILAN 1 (QUEUE) & TAMPILAN 2 (DEBTOR DETAIL)
        // -------------------------------------------------------------------------
        function showQueueView() {
            focusedEditState = null;
            isEditingEmission = false;
            document.getElementById('debtorDetailView').classList.add('is-hidden');
            document.getElementById('queueListView').classList.remove('is-hidden');
            document.getElementById('breadcrumbCurrent').textContent = 'Daftar Antrean Verifikasi';
            renderQueueTable();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function openDebtorDetail(cif) {
            activeDebtorCif = cif;
            focusedEditState = null;
            isEditingEmission = false;

            document.getElementById('queueListView').classList.add('is-hidden');
            document.getElementById('debtorDetailView').classList.remove('is-hidden');
            document.getElementById('breadcrumbCurrent').textContent = 'Detail Penilaian Nasabah';

            switchDetailSubTab('CRITERIA');
            renderDebtorDetail();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function switchDetailSubTab(tabName) {
            const btnCrit = document.getElementById('detailTabBtn_CRITERIA');
            const btnHist = document.getElementById('detailTabBtn_HISTORY');
            const panelCrit = document.getElementById('detailSubTab_CRITERIA');
            const panelHist = document.getElementById('detailSubTab_HISTORY');
            const btnNext = document.getElementById('btnNextToHistory');
            const btnBack = document.getElementById('btnBackToCriteria');

            if (tabName === 'CRITERIA') {
                btnCrit.className = 'px-4 py-2 rounded-xl bg-[#006072] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer transition-colors';
                btnHist.className = 'px-4 py-2 rounded-xl bg-transparent hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold border-0 cursor-pointer transition-colors inline-flex items-center gap-2';
                panelCrit.classList.remove('is-hidden');
                panelHist.classList.add('is-hidden');
                btnNext.classList.remove('is-hidden');
                btnBack.classList.add('is-hidden');
            } else {
                btnHist.className = 'px-4 py-2 rounded-xl bg-[#006072] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer transition-colors inline-flex items-center gap-2';
                btnCrit.className = 'px-4 py-2 rounded-xl bg-transparent hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold border-0 cursor-pointer transition-colors';
                panelHist.classList.remove('is-hidden');
                panelCrit.classList.add('is-hidden');
                btnNext.classList.add('is-hidden');
                btnBack.classList.remove('is-hidden');
                renderAuditTrailTable();
            }
        }

        // -------------------------------------------------------------------------
        // 6. REVIEW PERHITUNGAN EMISI GRK NASABAH (RENDER + PENCIL EDIT MODE)
        // -------------------------------------------------------------------------
        function renderEmissionReviewSection() {
            const d = getActiveDebtor();
            const em = d.emission;

            document.getElementById('emissionSourceBadge').textContent = em.sourceLabel;

            const container = document.getElementById('emissionReviewBody');

            if (isEditingEmission) {
                container.innerHTML = `
          <div class="p-4 rounded-xl bg-slate-50 border border-teal-300 space-y-4 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <span class="font-extrabold text-[#006072] text-xs sm:text-sm">
                Koreksi / Validasi Perhitungan Emisi GRK Nasabah (${d.namaDebitur})
              </span>
              <span class="text-[11px] text-slate-500">Total Emisi &amp; Emisi Pembiayaan akan terhitung otomatis</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label class="block font-bold text-slate-800 mb-1">Emisi Scope 1 (tCO2e)</label>
                <input id="editEmScope1" type="number" min="0" step="any" value="${em.scope1}" oninput="recalcEmissionEditModal()"
                  class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold text-slate-900 focus:border-[#006072] focus:outline-none" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Emisi Scope 2 (tCO2e)</label>
                <input id="editEmScope2" type="number" min="0" step="any" value="${em.scope2}" oninput="recalcEmissionEditModal()"
                  class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold text-slate-900 focus:border-[#006072] focus:outline-none" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Emisi Scope 3 (tCO2e)</label>
                <input id="editEmScope3" type="number" min="0" step="any" value="${em.scope3}" oninput="recalcEmissionEditModal()"
                  class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold text-slate-900 focus:border-[#006072] focus:outline-none" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Pengurangan Emisi (tCO2e)</label>
                <input id="editEmReduction" type="number" min="0" step="any" value="${em.reduction}" oninput="recalcEmissionEditModal()"
                  class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold text-slate-900 focus:border-[#006072] focus:outline-none" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Total Emisi Debitur (Otomatis)</label>
                <div id="editEmTotalPreview" class="px-3 py-2 rounded-lg bg-slate-200 border border-slate-300 font-mono font-extrabold text-slate-900">
                  ${em.totalDebtor} tCO2e
                </div>
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Kualitas Data Emisi (Tier)</label>
                <select id="editEmTier" class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-bold text-slate-900 focus:border-[#006072] focus:outline-none">
                  <option value="Tier 1" ${em.tier === 'Tier 1' ? 'selected' : ''}>Tier 1 (Terverifikasi Pihak Ketiga)</option>
                  <option value="Tier 2" ${em.tier === 'Tier 2' ? 'selected' : ''}>Tier 2 (Laporan Publik / SR)</option>
                  <option value="Tier 3" ${em.tier === 'Tier 3' ? 'selected' : ''}>Tier 3 (Data Aktivitas Fisik)</option>
                  <option value="Tier 4" ${em.tier === 'Tier 4' ? 'selected' : ''}>Tier 4 (Proyeksi Sektoral ESG)</option>
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Verifikator Emisi</label>
                <select id="editEmVerifier" class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-bold text-slate-900 focus:border-[#006072] focus:outline-none">
                  <option value="YA" ${em.verifier.toUpperCase() === 'YA' ? 'selected' : ''}>YA</option>
                  <option value="TIDAK" ${em.verifier.toUpperCase() !== 'YA' ? 'selected' : ''}>TIDAK</option>
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1">Status Hasil Review Emisi</label>
                <select id="editEmReviewStatus" class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-extrabold text-slate-900 focus:border-[#006072] focus:outline-none">
                  <option value="SESUAI" ${em.reviewStatus === 'SESUAI' ? 'selected' : ''}>SESUAI (Tervalidasi)</option>
                  <option value="PERLU PERBAIKAN" ${em.reviewStatus === 'PERLU PERBAIKAN' ? 'selected' : ''}>PERLU PERBAIKAN</option>
                </select>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 border-t border-slate-200">
              <div class="flex-1">
                <label class="block font-bold text-slate-700 mb-1">Catatan Validasi Perhitungan Emisi (Tercatat pada Audit Trail):</label>
                <input id="editEmNote" type="text" value="${em.reviewNote || ''}"
                  class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-[#006072] focus:outline-none"
                  placeholder="Contoh: Angka Scope 2 disesuaikan dengan tagihan kWh PLN terbaru debitur." />
              </div>

              <div class="flex items-center justify-end gap-2 shrink-0">
                <button type="button" onclick="cancelEmissionEdit()"
                  class="px-5 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-300 cursor-pointer">
                  Batal
                </button>
                <button type="button" onclick="saveEmissionEdit()"
                  class="btn-teal-primary px-6 py-2 text-xs uppercase tracking-wide shadow-sm">
                  Simpan Validasi Emisi
                </button>
              </div>
            </div>
          </div>
        `;
                return;
            }

            const statusPill = em.reviewStatus === 'SESUAI'
                ? `<span class="pill-memenuhi">SESUAI</span>`
                : `<span class="pill-tidak-memenuhi">PERLU PERBAIKAN</span>`;

            container.innerHTML = `
        <div class="space-y-3">
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] font-extrabold uppercase text-slate-500 block">Emisi Scope 1</span>
              <span class="font-mono text-sm font-extrabold text-slate-900 mt-0.5 block">${em.scope1.toLocaleString('id-ID')} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] font-extrabold uppercase text-slate-500 block">Emisi Scope 2</span>
              <span class="font-mono text-sm font-extrabold text-slate-900 mt-0.5 block">${em.scope2.toLocaleString('id-ID')} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] font-extrabold uppercase text-slate-500 block">Emisi Scope 3</span>
              <span class="font-mono text-sm font-extrabold text-slate-900 mt-0.5 block">${em.scope3.toLocaleString('id-ID')} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <span class="text-[10px] font-extrabold uppercase text-emerald-800 block">Pengurangan Emisi</span>
              <span class="font-mono text-sm font-extrabold text-emerald-800 mt-0.5 block">-${em.reduction.toLocaleString('id-ID')} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200">
              <span class="text-[10px] font-extrabold uppercase text-[#006072] block">Total Emisi Debitur</span>
              <span class="font-mono text-sm font-black text-[#006072] mt-0.5 block">${em.totalDebtor.toLocaleString('id-ID')} tCO2e</span>
            </div>
            <div class="p-3 rounded-xl bg-indigo-50/80 border border-indigo-200">
              <span class="text-[10px] font-extrabold uppercase text-indigo-800 block">Emisi Pembiayaan</span>
              <span class="font-mono text-sm font-black text-indigo-900 mt-0.5 block">${em.financedEmission.toLocaleString('id-ID')} tCO2e</span>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div class="criterion-grey-box flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="font-extrabold text-slate-900">Kualitas Data: ${em.tier}</span>
                <span class="mx-1.5 text-slate-500">&bull;</span>
                <span class="font-bold text-slate-800">Verifikator Emisi: ${em.verifier}</span>
                <p class="m-0 mt-1 text-xs text-slate-700">
                  <strong>Catatan Review Emisi:</strong> ${em.reviewNote}
                </p>
              </div>
            </div>

            <div class="flex items-center justify-end gap-2 shrink-0">
              ${statusPill}
              <button type="button" onclick="startEmissionEdit()"
                class="p-2 rounded-xl hover:bg-slate-100 text-slate-900 bg-transparent border-0 cursor-pointer transition-colors"
                title="Review / Koreksi Perhitungan Emisi Nasabah">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
        }

        function startEmissionEdit() {
            isEditingEmission = true;
            renderEmissionReviewSection();
        }

        function cancelEmissionEdit() {
            isEditingEmission = false;
            renderEmissionReviewSection();
        }

        function recalcEmissionEditModal() {
            const s1 = Math.max(0, parseFloat(document.getElementById('editEmScope1').value) || 0);
            const s2 = Math.max(0, parseFloat(document.getElementById('editEmScope2').value) || 0);
            const s3 = Math.max(0, parseFloat(document.getElementById('editEmScope3').value) || 0);
            const red = Math.max(0, parseFloat(document.getElementById('editEmReduction').value) || 0);
            const net = Math.max(0, Math.round((s1 + s2 + s3 - red) * 100) / 100);
            document.getElementById('editEmTotalPreview').textContent = `${net.toLocaleString('id-ID')} tCO2e`;
        }

        function saveEmissionEdit() {
            const d = getActiveDebtor();
            const em = d.emission;

            const oldTotal = em.totalDebtor;
            const oldStatus = em.reviewStatus;

            const s1 = Math.max(0, parseFloat(document.getElementById('editEmScope1').value) || 0);
            const s2 = Math.max(0, parseFloat(document.getElementById('editEmScope2').value) || 0);
            const s3 = Math.max(0, parseFloat(document.getElementById('editEmScope3').value) || 0);
            const red = Math.max(0, parseFloat(document.getElementById('editEmReduction').value) || 0);
            const newTotal = Math.max(0, Math.round((s1 + s2 + s3 - red) * 100) / 100);

            em.scope1 = s1;
            em.scope2 = s2;
            em.scope3 = s3;
            em.reduction = red;
            em.totalDebtor = newTotal;
            em.financedEmission = Math.round(newTotal * 0.3 * 100) / 100;
            em.tier = document.getElementById('editEmTier').value;
            em.verifier = document.getElementById('editEmVerifier').value;
            em.reviewStatus = document.getElementById('editEmReviewStatus').value;
            em.reviewNote = (document.getElementById('editEmNote').value || '').trim() || 'Validasi perhitungan emisi GRK diperbarui oleh reviewer.';

            d.auditTrail.unshift({
                timestamp: '27 Nov 2026 • 08:20 WIB',
                actor: CURRENT_REVIEWER.actorLabel,
                criterionLabel: 'Review Perhitungan Emisi GRK',
                changeText: `${oldTotal} tCO2e (${oldStatus}) -> ${newTotal} tCO2e (${em.reviewStatus}, ${em.tier})`,
                note: em.reviewNote
            });

            isEditingEmission = false;
            renderDebtorDetail();
            renderQueueTable();
            showToast(`Validasi perhitungan emisi GRK untuk ${d.namaDebitur} berhasil disimpan.`, 'success');
        }

        // -------------------------------------------------------------------------
        // 7. RECALCULATE CLASSIFICATION & RENDER DETAIL VIEW + PENCIL EDIT MODE
        // -------------------------------------------------------------------------
        function recalculateDebtorClassification(debtor) {
            const dnshFail = debtor.criteria.DNSH.some(i => i.status === 'TIDAK MEMENUHI');
            const socialFail = debtor.criteria.SOCIAL.some(i => i.status === 'TIDAK MEMENUHI');
            const tscFail = debtor.criteria.TSC.some(i => i.status === 'TIDAK MEMENUHI');
            const rmtFail = debtor.criteria.RMT.some(i => i.status === 'TIDAK MEMENUHI');

            if (dnshFail || socialFail) {
                debtor.currentCategory = '1-Tidak Memenuhi';
            } else if (tscFail || rmtFail) {
                debtor.currentCategory = '2-Transisi';
            } else {
                debtor.currentCategory = '3-Hijau';
            }
        }

        function renderDebtorDetail() {
            const d = getActiveDebtor();
            recalculateDebtorClassification(d);

            document.getElementById('detailTopCif').textContent = d.cif;
            document.getElementById('formNamaDebitur').textContent = d.namaDebitur;
            document.getElementById('formNoRekening').textContent = d.noRekening;
            document.getElementById('formEoUtama').textContent = d.eoUtama;
            document.getElementById('formNamaGrup').textContent = d.group;
            document.getElementById('formSektor').textContent = d.sektor;
            document.getElementById('formKodeKbli').textContent = d.kbli;

            const statusBadge = document.getElementById('detailReviewStatusBadge');
            if (d.reviewedStatus === 'DONE') {
                statusBadge.className = 'px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold';
                statusBadge.innerHTML = '&#10003; Status Review: Selesai Direview';
            } else {
                statusBadge.className = 'px-3 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-extrabold';
                statusBadge.textContent = 'Status Review: Belum Direview';
            }

            const badgeEl = document.getElementById('hasilKlasifikasiBadge');
            if (d.currentCategory === '3-Hijau') {
                badgeEl.className = 'badge-klasifikasi-hijau';
                badgeEl.textContent = 'HIJAU';
            } else if (d.currentCategory === '2-Transisi') {
                badgeEl.className = 'badge-klasifikasi-transisi';
                badgeEl.textContent = 'TRANSISI';
            } else {
                badgeEl.className = 'badge-klasifikasi-tidak';
                badgeEl.textContent = 'TIDAK MEMENUHI';
            }

            document.getElementById('hasilKlasifikasiSubtext').innerHTML =
                `Kategori TKBI: <strong class="text-slate-900">${d.currentCategory}</strong> (Awal: ${d.initialCategory})`;

            document.getElementById('metaMetode').textContent = `: ${d.metode}`;
            document.getElementById('metaPic').textContent = `: ${d.pic}`;
            document.getElementById('metaTanggal').textContent = `: ${d.tanggalPenilaian}`;
            document.getElementById('auditCountBadge').textContent = d.auditTrail.length;

            renderEmissionReviewSection();

            ['TSC', 'DNSH', 'RMT', 'SOCIAL'].forEach(secKey => {
                renderCriteriaSection(secKey, d.criteria[secKey]);
            });

            renderAuditTrailTable();
        }

        function renderCriteriaSection(sectionKey, items) {
            const container = document.getElementById(`criteriaList_${sectionKey}`);
            const summaryBadge = document.getElementById(`summaryBadge_${sectionKey}`);

            const passedCount = items.filter(i => i.status === 'MEMENUHI').length;
            summaryBadge.textContent = `${passedCount} / ${items.length} Memenuhi`;

            const isSectionInFocusedEdit = focusedEditState && focusedEditState.section === sectionKey;

            if (isSectionInFocusedEdit) {
                const targetItem = items.find(i => i.id === focusedEditState.itemId);
                if (targetItem) {
                    const isYa = focusedEditState.selectedChoice === 'YA';
                    const isTidak = focusedEditState.selectedChoice === 'TIDAK';

                    const yaBoxInner = isYa
                        ? `<svg class="w-6 h-6 text-[#16A34A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><polyline points="20 6 9 17 4 12" /></svg>`
                        : '';
                    const tidakBoxInner = isTidak
                        ? `<svg class="w-6 h-6 text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>`
                        : '';

                    container.innerHTML = `
            <div class="p-3 sm:p-4 rounded-2xl bg-slate-50/90 border border-teal-200 space-y-4">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="criterion-grey-box">
                  <strong>${targetItem.num}.</strong> ${targetItem.text}
                </div>

                <div class="flex items-center justify-end gap-5 shrink-0 px-2">
                  <div class="flex flex-col items-center gap-1.5">
                    <span class="text-[11px] font-extrabold tracking-wider text-slate-800 uppercase">YA</span>
                    <button type="button" onclick="selectFocusedEditChoice('YA')" class="ya-tidak-box" aria-label="Pilih YA (Memenuhi)">
                      ${yaBoxInner}
                    </button>
                  </div>

                  <div class="flex flex-col items-center gap-1.5">
                    <span class="text-[11px] font-extrabold tracking-wider text-slate-800 uppercase">TIDAK</span>
                    <button type="button" onclick="selectFocusedEditChoice('TIDAK')" class="ya-tidak-box" aria-label="Pilih TIDAK (Tidak Memenuhi)">
                      ${tidakBoxInner}
                    </button>
                  </div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 border-t border-slate-200">
                <div class="flex-1">
                  <label for="focusedEditNoteInput" class="block text-[11px] font-bold text-slate-700 mb-1">
                    Catatan / Justifikasi Perubahan Reviewer (Tercatat pada Audit Trail):
                  </label>
                  <input id="focusedEditNoteInput" type="text" value="${focusedEditState.note}" oninput="focusedEditState.note = this.value" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-[#006072] focus:outline-none" placeholder="Contoh: Bukti laporan perhitungan emisi GRK terlampir pada dokumen IFMP halaman 14." />
                </div>

                <div class="flex items-center justify-end gap-2.5 shrink-0">
                  <button type="button" onclick="cancelFocusedEdit()" class="px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-300 cursor-pointer">
                    Batal
                  </button>
                  <button type="button" onclick="saveFocusedEdit()" class="btn-teal-primary px-6 py-2.5 text-xs sm:text-sm tracking-wide uppercase shadow-sm">
                    SIMPAN PERUBAHAN
                  </button>
                </div>
              </div>
            </div>
          `;
                    return;
                }
            }

            container.innerHTML = items.map(item => {
                const groupHeaderHTML = item.groupHeader
                    ? `<div class="text-xs font-extrabold text-rose-700 pt-1 pb-0.5">${item.groupHeader}</div>`
                    : '';

                const statusBadgeHTML = item.status === 'MEMENUHI'
                    ? `<span class="pill-memenuhi">MEMENUHI</span>`
                    : `<span class="pill-tidak-memenuhi">TIDAK MEMENUHI</span>`;

                return `
          ${groupHeaderHTML}
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="criterion-grey-box">
              <strong>${item.num}.</strong> ${item.text}
            </div>
            <div class="flex items-center justify-end gap-2 shrink-0">
              ${statusBadgeHTML}
              <button type="button" onclick="startFocusedEdit('${sectionKey}', '${item.id}')" class="p-2 rounded-xl hover:bg-slate-100 text-slate-900 bg-transparent border-0 cursor-pointer transition-colors" title="Update / Override Penilaian Kriteria Ini">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                </svg>
              </button>
            </div>
          </div>
        `;
            }).join('');
        }

        function startFocusedEdit(sectionKey, itemId) {
            const d = getActiveDebtor();
            const item = d.criteria[sectionKey].find(i => i.id === itemId);
            if (!item) return;

            focusedEditState = {
                section: sectionKey,
                itemId,
                selectedChoice: item.status === 'MEMENUHI' ? 'YA' : 'TIDAK',
                note: ''
            };

            renderDebtorDetail();
        }

        function selectFocusedEditChoice(choice) {
            if (!focusedEditState) return;
            focusedEditState.selectedChoice = choice;
            renderCriteriaSection(focusedEditState.section, getActiveDebtor().criteria[focusedEditState.section]);
        }

        function cancelFocusedEdit() {
            focusedEditState = null;
            renderDebtorDetail();
        }

        function saveFocusedEdit() {
            if (!focusedEditState) return;
            const d = getActiveDebtor();
            const { section, itemId, selectedChoice, note } = focusedEditState;
            const item = d.criteria[section].find(i => i.id === itemId);
            if (!item) return;

            const oldStatus = item.status;
            const newStatus = selectedChoice === 'YA' ? 'MEMENUHI' : 'TIDAK MEMENUHI';
            const oldCategory = d.currentCategory;

            item.status = newStatus;
            recalculateDebtorClassification(d);
            const newCategory = d.currentCategory;

            d.auditTrail.unshift({
                timestamp: '27 Nov 2026 • 08:20 WIB',
                actor: CURRENT_REVIEWER.actorLabel,
                criterionLabel: `${section} Kriteria #${item.num}`,
                changeText: `${oldStatus} -> ${newStatus} (Klasifikasi: ${oldCategory} -> ${newCategory})`,
                note: (note || '').trim() || `Penyesuaian hasil verifikasi oleh ${CURRENT_REVIEWER.name}.`
            });

            focusedEditState = null;
            renderDebtorDetail();
            renderQueueTable();

            showToast(
                `Perubahan disimpan: ${section} #${item.num} menjadi ${newStatus}. Klasifikasi terkini: ${newCategory}.`,
                'success'
            );
        }

        function renderAuditTrailTable() {
            const d = getActiveDebtor();
            const tbody = document.getElementById('auditTrailTableBody');

            tbody.innerHTML = d.auditTrail.map((log, i) => {
                const bg = i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white';
                return `
          <tr class="${bg}">
            <td class="py-3.5 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">${log.timestamp}</td>
            <td class="py-3.5 px-4 font-bold text-slate-900">${log.actor}</td>
            <td class="py-3.5 px-4 font-semibold text-[#006072]">${log.criterionLabel}</td>
            <td class="py-3.5 px-4">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold">
                ${log.changeText}
              </span>
            </td>
            <td class="py-3.5 px-4 text-slate-700">${log.note}</td>
          </tr>
        `;
            }).join('');
        }

        // -------------------------------------------------------------------------
        // 8. DOCUMENT PREVIEW & WORKFLOW DECISIONS ("SELESAI" vs "SELESAI & KIRIM KE ESG")
        // -------------------------------------------------------------------------
        function openDocPreviewModal(docTitle) {
            const d = getActiveDebtor();
            document.getElementById('docModalTitle').textContent = docTitle;
            document.getElementById('docModalDebtor').textContent = `${d.namaDebitur} • CIF ${d.cif} • Rekening ${d.noRekening}`;

            document.getElementById('docModalBody').innerHTML = `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-slate-900">Status Verifikasi Kelengkapan:</span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">LENGKAP &amp; TERUNGGAH</span>
          </div>
          <p class="m-0 text-xs text-slate-600 leading-relaxed">
            Dokumen <strong>${docTitle}</strong> telah diunggah oleh Unit Bisnis (<strong>${d.pic}</strong>) pada tanggal <strong>${d.tanggalPenilaian}</strong> dan diverifikasi kelengkapannya oleh sistem EOD.
          </p>
          <div class="p-3 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-700">
            Nama Berkas: ${docTitle.replace(/[^a-zA-Z0-9]/g, '_')}_${d.cif}.pdf &bull; Ukuran: 2.4 MB
          </div>
        </div>
      `;
            openModal('docPreviewModal');
        }

        function openSendToEsgModal() {
            const targets = getReadyToSendEsgDebtors();
            if (targets.length === 0) {
                showToast('Belum ada nasabah berstatus "Selesai Direview" atau dicentang untuk dikirim ke ESG.', 'info');
                return;
            }

            pendingDecisionType = 'SEND_ALL_TO_ESG';
            const header = document.getElementById('decisionModalHeader');
            const title = document.getElementById('decisionModalTitle');
            const desc = document.getElementById('decisionModalDesc');
            const listBox = document.getElementById('decisionTargetListBox');
            const note = document.getElementById('decisionModalNote');

            header.className = 'px-6 py-4 bg-emerald-600 text-white flex items-center justify-between';
            title.textContent = `Selesai & Kirim ke ESG (${targets.length} Nasabah)`;
            desc.innerHTML =
                `Anda akan mengirimkan <strong>${targets.length} nasabah yang telah selesai direview</strong> oleh Financing Risk (CRR) ke antrean validasi akhir unit <strong>ESG Validator</strong>:`;

            listBox.classList.remove('is-hidden');
            listBox.innerHTML = targets.map((t, idx) => `
        <div class="flex items-center justify-between py-1 border-b border-emerald-200/70 last:border-0">
          <span><strong>${idx + 1}. ${t.namaDebitur}</strong> (${t.cif})</span>
          <span class="font-extrabold">${t.currentCategory} &bull; ${t.emission.totalDebtor} tCO2e</span>
        </div>
      `).join('');

            note.value = `Hasil review perhitungan emisi GRK dan pemenuhan kriteria TKBI untuk ${targets.length} nasabah telah selesai divalidasi oleh Budi Santoso (Financing Risk • CRR).`;
            openModal('decisionModal');
        }

        function openWorkflowDecisionModal(type) {
            pendingDecisionType = type;
            const d = getActiveDebtor();
            const header = document.getElementById('decisionModalHeader');
            const title = document.getElementById('decisionModalTitle');
            const desc = document.getElementById('decisionModalDesc');
            const listBox = document.getElementById('decisionTargetListBox');
            const note = document.getElementById('decisionModalNote');

            listBox.classList.add('is-hidden');

            if (type === 'RETURN_UB') {
                header.className = 'px-6 py-4 bg-rose-600 text-white flex items-center justify-between';
                title.textContent = 'Kembalikan Penilaian ke Unit Bisnis';
                desc.innerHTML = `Penilaian <strong>${d.namaDebitur}</strong> (CIF ${d.cif}) akan dikembalikan ke Unit Bisnis untuk perbaikan data emisi atau dokumen.`;
                note.value = '';
            } else if (type === 'MARK_REVIEW_DONE') {
                header.className = 'px-6 py-4 bg-emerald-600 text-white flex items-center justify-between';
                title.textContent = 'Selesaikan Review Nasabah';
                desc.innerHTML = `Menandai <strong>${d.namaDebitur}</strong> (CIF ${d.cif}) sebagai <strong>Selesai Direview</strong> dengan klasifikasi <strong>${d.currentCategory}</strong> dan Total Emisi <strong>${d.emission.totalDebtor} tCO2e</strong>. Pengiriman kolektif ke ESG dapat dilakukan melalui tombol <em>Selesai &amp; Kirim ke ESG</em> di halaman utama.`;
                note.value = `Review perhitungan emisi GRK dan kriteria TKBI selesai (${d.currentCategory}).`;
            }

            openModal('decisionModal');
        }

        function executeWorkflowDecision() {
            const noteText = (document.getElementById('decisionModalNote').value || '').trim();

            if (pendingDecisionType === 'SEND_ALL_TO_ESG') {
                const targets = getReadyToSendEsgDebtors();
                const count = targets.length;
                const sentCifs = new Set(targets.map(t => t.cif));

                targets.forEach(t => {
                    t.auditTrail.unshift({
                        timestamp: '27 Nov 2026 • 08:20 WIB',
                        actor: CURRENT_REVIEWER.actorLabel,
                        criterionLabel: 'Kirim Kolektif ke ESG Validator',
                        changeText: `Dikirim ke ESG (${t.currentCategory})`,
                        note: noteText || 'Dikirim ke ESG Validator dari halaman utama menu Review.'
                    });
                });

                reviewQueueList = reviewQueueList.filter(d => !sentCifs.has(d.cif));
                const masterCb = document.getElementById('selectAllQueueCheckbox');
                if (masterCb) masterCb.checked = false;

                closeModal('decisionModal');
                renderQueueTable();
                showToast(`${count} nasabah yang telah selesai direview berhasil dikirim ke unit ESG Validator!`, 'success');
                return;
            }

            const d = getActiveDebtor();

            if (pendingDecisionType === 'MARK_REVIEW_DONE') {
                d.reviewedStatus = 'DONE';
                d.selected = true;
                d.auditTrail.unshift({
                    timestamp: '27 Nov 2026 • 08:20 WIB',
                    actor: CURRENT_REVIEWER.actorLabel,
                    criterionLabel: 'Status Review Nasabah',
                    changeText: `Selesai Direview (${d.currentCategory})`,
                    note: noteText || 'Nasabah ditandai selesai direview dan siap dikirim ke ESG.'
                });

                closeModal('decisionModal');
                showToast(`${d.namaDebitur} ditandai Selesai Direview. Klik "Selesai & Kirim ke ESG" di bawah tabel untuk mengirim ke ESG.`, 'success');
                showQueueView();
                return;
            }

            d.auditTrail.unshift({
                timestamp: '27 Nov 2026 • 08:20 WIB',
                actor: CURRENT_REVIEWER.actorLabel,
                criterionLabel: 'Keputusan Tahap Verifikasi',
                changeText: `Dikembalikan ke Unit Bisnis (${d.currentCategory})`,
                note: noteText || 'Dikembalikan ke Unit Bisnis untuk perbaikan.'
            });

            closeModal('decisionModal');
            showToast(`Penilaian ${d.namaDebitur} dikembalikan ke Unit Bisnis.`, 'info');
            showQueueView();
        }

        // -------------------------------------------------------------------------
        // 9. ACCOUNT DROPDOWN & REDIRECT LOGOUT KE ../index.html
        // -------------------------------------------------------------------------
        function toggleAccountDropdown() {
            const menu = document.getElementById('accountDropdownMenu');
            const chevron = document.getElementById('accountChevronIcon');
            const trigger = document.getElementById('accountTriggerBtn');
            const isHidden = menu.classList.contains('is-hidden');

            document.getElementById('bellDropdown').classList.add('is-hidden');

            if (isHidden) {
                menu.classList.remove('is-hidden');
                if (chevron) chevron.style.transform = 'rotate(180deg)';
                if (trigger) trigger.setAttribute('aria-expanded', 'true');
            } else {
                closeAccountDropdown();
            }
        }

        function closeAccountDropdown() {
            const menu = document.getElementById('accountDropdownMenu');
            const chevron = document.getElementById('accountChevronIcon');
            const trigger = document.getElementById('accountTriggerBtn');

            if (menu) menu.classList.add('is-hidden');
            if (chevron) chevron.style.transform = 'rotate(0deg)';
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }

        function handleLogout(event) {
            if (event) event.preventDefault();
            try {
                sessionStorage.removeItem('tkbi_auth_session');
                localStorage.removeItem('tkbi_auth_session');
                localStorage.removeItem('tkbi_active_session');
                localStorage.removeItem('tkbi_user_role');
            } catch (e) {
                // Abaikan jika browser membatasi akses storage
            }
            window.location.href = '../index.html';
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-open');
            document.getElementById('mobileBackdrop').classList.toggle('is-hidden');
        }

        function toggleBellDropdown() {
            closeAccountDropdown();
            document.getElementById('bellDropdown').classList.toggle('is-hidden');
        }

        function openModal(id) {
            document.getElementById(id).classList.remove('is-hidden');
        }

        function closeModal(id) {
            document.getElementById(id).classList.add('is-hidden');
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

        document.addEventListener('click', function (e) {
            if (!e.target.closest('#bellDropdown') && !e.target.closest('button[aria-label="Notifikasi"]')) {
                document.getElementById('bellDropdown').classList.add('is-hidden');
            }
            if (!e.target.closest('#accountMenuContainer')) {
                closeAccountDropdown();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeAccountDropdown();
                ['docPreviewModal', 'decisionModal', 'guideModal'].forEach(closeModal);
            }
        });

        function initReviewApp() {
            renderQueueTable();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initReviewApp);
        } else {
            initReviewApp();
        }
        window.onload = initReviewApp;
