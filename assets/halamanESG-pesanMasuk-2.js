function encodeInboxMessageId(id) { return JSON.stringify(id).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

// -------------------------------------------------------------------------
        // 0. PROFIL AKUN UNIT ESG YANG SEDANG LOGIN (SINKRON DENGAN OVERVIEW & REVIEW)
        // -------------------------------------------------------------------------
        const ACTIVE_ESG_PROFILE = {
            name: 'Asyrafi M. W.',
            role: 'Supporting Unit • ESG',
            email: 'esg.tkbi@bank.co.id',
            nip: '19880412',
            initials: 'AM'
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
            if (!dropdown) return;

            const isHidden = dropdown.classList.contains('is-hidden');
            const bellDropdown = document.getElementById('headerBellDropdown');
            if (bellDropdown) bellDropdown.classList.add('is-hidden');

            if (isHidden) {
                dropdown.classList.remove('is-hidden');
                if (btn) btn.setAttribute('aria-expanded', 'true');
                if (chevron) chevron.classList.add('rotate-180');
            } else {
                dropdown.classList.add('is-hidden');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                if (chevron) chevron.classList.remove('rotate-180');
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
        // 1. UNIT ESG MESSAGE DATASET
        // -------------------------------------------------------------------------
        const esgInboxMessages = [
            {
                id: 201,
                sender: 'CRR - Financing Risk',
                tag: 'Info',
                category: 'APPROVAL',
                subjectUpper: 'FINAL APPROVAL',
                titleDisplay: 'Antrean Final Approval ESG (18 Fasilitas Lolos Verifikasi Risk)',
                snippet: 'Sebanyak 18 penilaian nasabah telah lolos verifikasi Financing Risk dan menunggu Final Approval Unit ESG...',
                shortTime: '09.14',
                fullDate: '20 November 2026 - 09.14',
                checked: false,
                unread: true,
                starred: true,
                detailType: 'VERIFICATION_OR_APPROVAL',
                introBold: 'Terdapat 18 penilaian nasabah yang telah diverifikasi Financing Risk (CRR) dan siap untuk Final Approval oleh Unit ESG.',
                introRegular: 'Mohon lakukan validasi akhir atas pemenuhan parameter kuesioner TSC, DNSH, RMT, Aspek Sosial, serta pencatatan Kualitas Data Emisi (CRMS):',
                ctaLabel: 'Buka Antrean Review ESG',
                ctaHref: 'review.html',
                ctaToast: 'Membuka halaman Review & Validasi Unit ESG...',
                facilities: [
                    { cif: '50000805', ld: '0021-8834-1102', nama: 'PT BANGSA BUNGA', klasifikasi: 'Hijau', delta: 'Rekomendasi Risk: Upgrade 1 -> 3 (Parameter TSC & DNSH terpenuhi)' },
                    { cif: '61234567', ld: '0021-8834-1209', nama: 'CV SUMBER BENCANA', klasifikasi: 'Hijau', delta: 'Rekomendasi Risk: Upgrade 2 -> 3 (Armada transportasi rendah emisi)' },
                    { cif: '50001212', ld: '0021-8834-1388', nama: 'PT CIANJUR ARTA MAKMUR', klasifikasi: 'Hijau', delta: 'Rekomendasi Risk: Hijau (Data emisi CRMS Tier 1 Verified)' }
                ]
            },
            {
                id: 202,
                sender: 'CRR - Financing Risk',
                tag: 'Info',
                category: 'VERIFIKASI',
                subjectUpper: 'KLARIFIKASI KRITERIA',
                titleDisplay: 'Tanggapan Revisi Parameter DNSH & Emisi Scope 1–2',
                snippet: 'Financing Risk telah memperbarui jawaban parameter DNSH Butir 2 dan mencatat Tier 2 pada CRMS...',
                shortTime: '08.45',
                fullDate: '20 November 2026 - 08.45',
                checked: false,
                unread: true,
                starred: false,
                detailType: 'VERIFICATION_OR_APPROVAL',
                introBold: 'Financing Risk (CRR) telah menindaklanjuti catatan pengembalian penilaian dari Unit ESG.',
                introRegular: 'Hasil pemutakhiran isian parameter kriteria pada form penilaian dan sinkronisasi CRMS / Form T1 untuk fasilitas berikut siap diperiksa kembali:',
                ctaLabel: 'Periksa di Review ESG',
                ctaHref: 'review.html',
                ctaToast: 'Membuka detail penilaian pada halaman Review ESG...',
                facilities: [
                    { cif: '62309876', ld: '0021-8834-1402', nama: 'PT MINERAL ALAM SUTERA', klasifikasi: 'Hijau', delta: 'Revisi DNSH Butir 2: Tidak Memenuhi -> Memenuhi (CRMS Tier 2)' },
                    { cif: '76100211', ld: '0021-8834-1701', nama: 'PT AGRO SAWIT BERKELANJUTAN', klasifikasi: 'Transisi', delta: 'Parameter RMT 2a diperbarui sesuai jadwal mitigasi limbah cair' }
                ]
            },
            {
                id: 203,
                sender: 'Sistem TKBI',
                tag: 'Info',
                category: 'SISTEM',
                subjectUpper: 'INFORMASI PROGRES PENILAIAN',
                titleDisplay: 'Informasi Progres Konsolidasi Nasional TKBI',
                snippet: 'Progres persetujuan nasional mencapai 62% menjelang batas pelaporan APOLO OJK periode November 2026...',
                shortTime: '08.15',
                fullDate: '20 November 2026 - 08.15',
                checked: false,
                unread: true,
                starred: false,
                detailType: 'PROGRESS_REPORT',
                introBold: 'Hasil progress penilaian nasional telah diperbarui setelah sinkronisasi EOD DAS/DDM & CRMS.',
                introRegular: 'Pembaruan data harian sudah diproses. Berikut progres penyelesaian penilaian TKBI lintas seluruh group bisnis per hari ini',
                completionPercent: 62,
                statusBars: [
                    { label: 'Draft', count: 20, color: '#9CA3B8' },
                    { label: 'Submitted', count: 50, color: '#2563EB' },
                    { label: 'Review', count: 70, color: '#D97706' },
                    { label: 'Approved', count: 85, color: '#006072' }
                ],
                alertPrefix: 'Perlu tindakan Unit ESG:',
                alertBody: '18 penilaian berstatus Review telah lolos verifikasi Risk dan menunggu Final Approval ESG.',
                ctaLabel: 'Buka Antrean Validasi ESG',
                ctaHref: 'review.html',
                ctaToast: 'Membuka antrean validasi akhir Unit ESG...'
            },
            {
                id: 204,
                sender: 'Sistem TKBI',
                tag: 'Info',
                category: 'SISTEM',
                subjectUpper: 'INFORMASI HASIL PENILAIAN',
                titleDisplay: 'Rekapitulasi Batch Harian Lolos Verifikasi Risk',
                snippet: 'Sebanyak 27 penilaian harian telah selesai diverifikasi Financing Risk dan masuk ke antrean ESG...',
                shortTime: '19 Nov',
                fullDate: '19 November 2026 - 17.00',
                checked: true,
                unread: false,
                starred: false,
                detailType: 'SUBMISSION_STATS',
                introBold: 'Rekapitulasi batch harian telah diteruskan dari Financing Risk ke antrean validasi Unit ESG (27 penilaian).',
                introRegular: 'Distribusi hasil klasifikasi sementara berdasarkan isian parameter TSC, DNSH, RMT, Sosial, serta pencatatan emisi CRMS:',
                summaryCards: [
                    { label: 'Masuk Antrean ESG', value: '27', accent: '#006072', bg: '#F0FDFA', border: '#99F6E4' },
                    { label: '3-Hijau', value: '19', accent: '#047857', bg: '#ECFDF5', border: '#A7F3D0' },
                    { label: '2-Transisi', value: '6', accent: '#B45309', bg: '#FFFBEB', border: '#FDE68A' },
                    { label: '1-Tidak Memenuhi', value: '2', accent: '#BE123C', bg: '#FFF1F2', border: '#FECDD3' }
                ],
                submittedRows: [
                    { cif: '71004512', ld: '0021-8834-2201', nama: 'PT Bangsa Bunga', sektor: '01111 - Pertanian Jagung', klasifikasi: 'Hijau', tier: 'Tier 2' },
                    { cif: '71008834', ld: '0021-8834-2245', nama: 'PT Agro Nusantara', sektor: '01112 - Pertanian Pangan', klasifikasi: 'Transisi', tier: 'Tier 3' },
                    { cif: '75438902', ld: '0021-8834-1622', nama: 'PT Energi Power Indonesia', sektor: '35101 - Ketenagalistrikan EBT', klasifikasi: 'Hijau', tier: 'Tier 1' }
                ],
                ctaLabel: 'Lihat Rekapitulasi Nasional',
                ctaHref: 'rekap.html',
                ctaToast: 'Membuka halaman Rekapitulasi Nasional TKBI...'
            },
            {
                id: 205,
                sender: 'CRR - Financing Risk',
                tag: 'Info',
                category: 'APPROVAL',
                subjectUpper: 'FINAL APPROVAL',
                titleDisplay: 'Pengajuan Validasi Akhir Portofolio Korporasi CB2G & CM1',
                snippet: 'Terdapat 9 fasilitas korporasi sektor manufaktur dan energi yang membutuhkan persetujuan akhir ESG...',
                shortTime: '16 Nov',
                fullDate: '16 November 2026 - 14.20',
                checked: true,
                unread: false,
                starred: false,
                detailType: 'VERIFICATION_OR_APPROVAL',
                introBold: 'Financing Risk telah menyelesaikan pemeriksaan 9 fasilitas korporasi pada grup bisnis CB2G dan CM1.',
                introRegular: 'Seluruh parameter teknis dan mitigasi dampak lingkungan telah diisi lengkap pada sistem tanpa catatan penyimpangan:',
                ctaLabel: 'Review & Setujui',
                ctaHref: 'review.html',
                ctaToast: 'Membuka antrean persetujuan CB2G & CM1...',
                facilities: [
                    { cif: '61789023', ld: '0021-8834-1315', nama: 'PT BAJA UTAMA', klasifikasi: 'Hijau', delta: 'Konsisten 3 -> 3 (Sektor C&RE Infrastruktur Hijau)' },
                    { cif: '70109080', ld: '0021-8834-1519', nama: 'CV MITRA KONTRUKSI', klasifikasi: 'Hijau', delta: 'Konsisten 3 -> 3 (Material & Konstruksi Berkelanjutan)' }
                ]
            },
            {
                id: 206,
                sender: 'Sistem TKBI',
                tag: 'Info',
                category: 'SISTEM',
                subjectUpper: 'PEMBARUAN MASTER KRITERIA',
                titleDisplay: 'Sinkronisasi Master Parameter KBLI & Kriteria TSC Q4 2026',
                snippet: 'Pembaruan daftar parameter penilaian dari modul Kelola Kriteria ESG telah aktif diterapkan...',
                shortTime: '12 Nov',
                fullDate: '12 November 2026 - 10.05',
                checked: true,
                unread: false,
                starred: false,
                detailType: 'VERIFICATION_OR_APPROVAL',
                introBold: 'Konfigurasi parameter kuesioner TKBI pada modul Kelola Kriteria Unit ESG telah aktif secara nasional.',
                introRegular: 'Seluruh unit bisnis dan Financing Risk kini menggunakan acuan pertanyaan TSC, DNSH, RMT, dan Aspek Sosial versi terbaru:',
                ctaLabel: 'Buka Kelola Kriteria',
                ctaHref: 'kelolaKriteria.html',
                ctaToast: 'Membuka modul Kelola Kriteria Unit ESG...',
                facilities: [
                    { cif: 'KBLI-01111', ld: 'VERSI-2026.4', nama: 'Sektor Pertanian, Kehutanan & Perikanan', klasifikasi: 'Hijau', delta: '3 Butir TSC, 3 Butir DNSH, 4 Butir RMT, 8 Butir Sosial aktif' },
                    { cif: 'KBLI-35101', ld: 'VERSI-2026.4', nama: 'Sektor Energi & Ketenagalistrikan EBT', klasifikasi: 'Hijau', delta: 'Ambang batas emisi GRK disinkronkan dengan CRMS' }
                ]
            },
            {
                id: 207,
                sender: 'CRR - Financing Risk',
                tag: 'Info',
                category: 'VERIFIKASI',
                subjectUpper: 'KLARIFIKASI KRITERIA',
                titleDisplay: 'Konfirmasi Status Tidak Memenuhi Klasifikasi (1 → 1)',
                snippet: 'Financing Risk meneruskan 4 debitur dengan hasil Tidak Memenuhi Klasifikasi untuk pencatatan final...',
                shortTime: '08 Nov',
                fullDate: '8 November 2026 - 11.30',
                checked: true,
                unread: false,
                starred: false,
                detailType: 'VERIFICATION_OR_APPROVAL',
                introBold: 'Sebanyak 4 debitur tidak memenuhi ambang batas TSC maupun persyaratan minimum DNSH pada evaluasi Q4 2026.',
                introRegular: 'Mohon validasi akhir Unit ESG sebelum status klasifikasi dikunci untuk pelaporan rekapitulasi bulanan:',
                ctaLabel: 'Tinjau di Review ESG',
                ctaHref: 'review.html',
                ctaToast: 'Membuka daftar debitur pada halaman Review ESG...',
                facilities: [
                    { cif: '50000812', ld: '0021-8834-1148', nama: 'PT TAMBANG MINERAL SEJAHTERA', klasifikasi: 'Tidak Memenuhi Klasifikasi', delta: 'Tetap 1 -> 1 (TSC Butir 1 & DNSH Butir 1 belum terpenuhi)' },
                    { cif: '78300455', ld: '0021-8834-1910', nama: 'PT TEKSTIL MODERN BANDUNG', klasifikasi: 'Tidak Memenuhi Klasifikasi', delta: 'Downgrade 2 -> 1 (Target RMT belum tercapai)' }
                ]
            },
            {
                id: 208,
                sender: 'Sistem TKBI',
                tag: 'Info',
                category: 'SISTEM',
                subjectUpper: 'INFORMASI PROGRES PENILAIAN',
                titleDisplay: 'Laporan Kesiapan Pelaporan APOLO OJK & SLIK D01',
                snippet: 'Validasi integritas key matching CIF + No. Loan dan kualitas data emisi CRMS selesai 100%...',
                shortTime: '02 Nov',
                fullDate: '2 November 2026 - 09.00',
                checked: true,
                unread: false,
                starred: false,
                detailType: 'PROGRESS_REPORT',
                introBold: 'Pemeriksaan kesiapan data konsolidasi pelaporan APOLO OJK telah selesai dijalankan oleh Sistem TKBI.',
                introRegular: 'Berikut ringkasan status seluruh fasilitas pembiayaan yang telah dipetakan ke kode sektor LBUT dan KBLI',
                completionPercent: 78,
                statusBars: [
                    { label: 'Draft', count: 12, color: '#9CA3B8' },
                    { label: 'Submitted', count: 38, color: '#2563EB' },
                    { label: 'Review', count: 54, color: '#D97706' },
                    { label: 'Approved', count: 78, color: '#006072' }
                ],
                alertPrefix: 'Catatan Konsolidasi:',
                alertBody: 'Pastikan seluruh antrean berstatus Review diselesaikan sebelum tanggal cut-off pelaporan bulanan.',
                ctaLabel: 'Buka Riwayat Validasi',
                ctaHref: 'riwayat.html',
                ctaToast: 'Membuka log audit pada menu Riwayat...'
            }
        ];

        // -------------------------------------------------------------------------
        // 2. STATE MANAGEMENT
        // -------------------------------------------------------------------------
        let activeCategory = 'ALL';
        let currentPage = 1;
        const PAGE_SIZE = 10;
        let activeDetailMessageId = null;

        function getActiveMessages() {
            return esgInboxMessages;
        }

        // -------------------------------------------------------------------------
        // 3. FILTERING & COUNTERS (NULL-SAFE)
        // -------------------------------------------------------------------------
        function getFilteredMessages() {
            const list = getActiveMessages();
            const searchInput = document.getElementById('inboxSearchInput');
            const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

            return list.filter(m => {
                if (activeCategory === 'UNREAD' && !m.unread) return false;
                if (activeCategory === 'VERIFIKASI' && m.category !== 'VERIFIKASI') return false;
                if (activeCategory === 'APPROVAL' && m.category !== 'APPROVAL') return false;
                if (activeCategory === 'SISTEM' && m.category !== 'SISTEM') return false;

                if (query) {
                    const hay = `${m.sender} ${m.subjectUpper} ${m.titleDisplay} ${m.snippet}`.toLowerCase();
                    if (!hay.includes(query)) return false;
                }
                return true;
            });
        }

        function updateCountersAndBell() {
            const list = getActiveMessages();
            const total = list.length;
            const unreadCount = list.filter(m => m.unread).length;

            const countAllEl = document.getElementById('countCatALL');
            const countUnreadEl = document.getElementById('countCatUNREAD');
            if (countAllEl) countAllEl.textContent = total;
            if (countUnreadEl) countUnreadEl.textContent = unreadCount;

            const sbBadge = document.getElementById('sidebarUnreadBadge');
            const bellBadge = document.getElementById('headerBellBadge');

            if (sbBadge) {
                sbBadge.textContent = unreadCount;
                sbBadge.classList.toggle('is-hidden', unreadCount === 0);
            }
            if (bellBadge) {
                bellBadge.textContent = unreadCount;
                bellBadge.classList.toggle('is-hidden', unreadCount === 0);
            }

            // Populate Bell Dropdown
            const bellList = document.getElementById('headerBellList');
            if (bellList) {
                const unreadMsgs = list.filter(m => m.unread);
                if (unreadMsgs.length === 0) {
                    bellList.innerHTML = `<div class="p-4 text-center text-slate-500">Semua pesan telah dibaca.</div>`;
                } else {
                    bellList.innerHTML = unreadMsgs.map(m => `
                      <button type="button" onclick="openMessageDetail(${m.id}); toggleHeaderBellDropdown();" class="w-full p-3.5 text-left hover:bg-slate-50 bg-transparent border-0 cursor-pointer block">
                        <div class="flex items-center justify-between">
                          <span class="font-bold text-[#006072]">${m.sender}</span>
                          <span class="text-[11px] text-slate-400">${m.shortTime}</span>
                        </div>
                        <p class="font-bold text-slate-800 m-0 mt-0.5">${m.subjectUpper}</p>
                        <p class="text-slate-500 truncate m-0 mt-0.5">${m.snippet}</p>
                      </button>
                    `).join('');
                }
            }
        }

        // -------------------------------------------------------------------------
        // 4. RENDER INBOX MESSAGE LIST (VIEW 1)
        // -------------------------------------------------------------------------
        function renderInboxRows() {
            updateCountersAndBell();

            const searchInput = document.getElementById('inboxSearchInput');
            const searchVal = (searchInput ? searchInput.value : '').trim();
            const clearBtn = document.getElementById('clearSearchBtn');
            if (clearBtn) {
                clearBtn.classList.toggle('is-hidden', !searchVal);
            }

            const filtered = getFilteredMessages();
            const container = document.getElementById('inboxRowsContainer');
            const rangeTextEl = document.getElementById('paginationRangeText');
            const prevBtn = document.getElementById('prevPageBtn');
            const nextBtn = document.getElementById('nextPageBtn');

            if (!container) return;

            if (filtered.length === 0) {
                if (rangeTextEl) rangeTextEl.textContent = '0 dari 0';
                if (prevBtn) prevBtn.disabled = true;
                if (nextBtn) nextBtn.disabled = true;
                container.innerHTML = `
                  <div class="py-12 px-6 text-center text-slate-500">
                    <p class="font-semibold text-slate-700 m-0">Tidak ada pesan masuk yang sesuai dengan filter atau pencarian.</p>
                    <button type="button" onclick="setCategoryFilter('ALL'); clearInboxSearch();" class="mt-3 px-4 py-1.5 rounded-full bg-[#006072] text-white text-xs font-bold border-0 cursor-pointer">Tampilkan Semua Pesan</button>
                  </div>
                `;
                return;
            }

            const totalFiltered = filtered.length;
            const maxPage = Math.max(1, Math.ceil(totalFiltered / PAGE_SIZE));
            if (currentPage > maxPage) currentPage = 1;

            const startIdx = (currentPage - 1) * PAGE_SIZE;
            const endIdx = Math.min(totalFiltered, startIdx + PAGE_SIZE);
            const pageItems = filtered.slice(startIdx, endIdx);

            if (rangeTextEl) rangeTextEl.textContent = `${startIdx + 1}-${endIdx} dari ${totalFiltered}`;
            if (prevBtn) prevBtn.disabled = currentPage <= 1;
            if (nextBtn) nextBtn.disabled = endIdx >= totalFiltered;

            // Master checkbox state
            const allChecked = pageItems.length > 0 && pageItems.every(m => m.checked);
            const someChecked = pageItems.some(m => m.checked);
            const masterBox = document.getElementById('masterCheckboxVisual');
            if (masterBox) {
                if (allChecked) {
                    masterBox.className = 'w-4 h-4 rounded-xs border border-emerald-600 bg-emerald-50 flex items-center justify-center text-emerald-600';
                    masterBox.innerHTML = `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg>`;
                } else if (someChecked) {
                    masterBox.className = 'w-4 h-4 rounded-xs border border-[#006072] bg-teal-50 flex items-center justify-center text-[#006072]';
                    masterBox.innerHTML = `<svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="5" y1="12" x2="19" y2="12" /></svg>`;
                } else {
                    masterBox.className = 'w-4 h-4 rounded-xs border border-slate-500 flex items-center justify-center bg-white';
                    masterBox.innerHTML = '';
                }
            }

            // Selected count badge
            const selectedCount = getActiveMessages().filter(m => m.checked).length;
            const selBadge = document.getElementById('selectedCountBadge');
            if (selBadge) {
                if (selectedCount > 0) {
                    selBadge.textContent = `${selectedCount} tercentang`;
                    selBadge.classList.remove('is-hidden');
                } else {
                    selBadge.classList.add('is-hidden');
                }
            }

            // Build rows HTML
            container.innerHTML = pageItems.map(msg => {
                const rowClass = msg.unread ? 'inbox-row row-unread' : 'inbox-row row-read';
                const senderFont = msg.unread ? 'font-bold text-slate-900' : 'font-semibold text-slate-800';
                const subjectFont = msg.unread ? 'font-extrabold text-slate-950' : 'font-bold text-slate-800';

                const checkIcon = msg.checked
                    ? `<svg class="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg>`
                    : `<span class="w-4 h-4 border border-slate-500 rounded-2xs bg-white inline-block"></span>`;

                const starIcon = msg.starred
                    ? `<svg class="w-4 h-4 text-[#F59E0B]" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>`
                    : `<svg class="w-4 h-4 text-slate-500 hover:text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>`;

                return `
                  <div onclick="openMessageDetail(${encodeInboxMessageId(msg.id)})" class="${rowClass}">
                    <!-- Checkbox & Star -->
                    <div class="flex items-center gap-2 shrink-0">
                      <button type="button" onclick="toggleMessageCheck(event, ${encodeInboxMessageId(msg.id)})" class="p-1 rounded-md hover:bg-slate-200/70 bg-transparent border-0 cursor-pointer flex items-center justify-center" aria-label="Pilih Pesan">
                        ${checkIcon}
                      </button>
                      <button type="button" onclick="toggleMessageStar(event, ${encodeInboxMessageId(msg.id)})" class="p-1 rounded-md hover:bg-slate-200/70 bg-transparent border-0 cursor-pointer flex items-center justify-center" aria-label="Tandai Bintang">
                        ${starIcon}
                      </button>
                    </div>

                    <!-- Sender Name -->
                    <div class="w-36 sm:w-44 shrink-0 truncate text-xs sm:text-sm ${senderFont}">
                      ${msg.sender}
                    </div>

                    <!-- Info Badge Pill -->
                    <div class="shrink-0">
                      <span class="badge-info-pill">${msg.tag}</span>
                    </div>

                    <!-- Subject + Teal Snippet -->
                    <div class="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3 text-xs sm:text-sm">
                      <span class="shrink-0 uppercase tracking-tight ${subjectFont}">
                        ${msg.subjectUpper}
                      </span>
                      <span class="truncate font-medium text-[#008C8C]">
                        ${msg.snippet}
                      </span>
                    </div>

                    <!-- Timestamp -->
                    <div class="shrink-0 flex items-center gap-2 text-right">
                      ${msg.unread ? '<span class="w-2 h-2 rounded-full bg-[#006072]" title="Belum dibaca"></span>' : ''}
                      <span class="text-xs sm:text-sm ${msg.unread ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}">
                        ${msg.shortTime}
                      </span>
                    </div>
                  </div>
                `;
            }).join('');
        }

        // -------------------------------------------------------------------------
        // 5. RENDER MESSAGE DETAIL VIEW (VIEW 2)
        // -------------------------------------------------------------------------
        function getKlasifikasiBadgeHTML(status) {
            if (status === 'Hijau') {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold">Hijau</span>`;
            }
            if (status === 'Transisi') {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">Transisi</span>`;
            }
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold">${status}</span>`;
        }

        function handleDetailCtaAction(href, toastMsg) {
            showToast(toastMsg, 'success');
            if (href) {
                setTimeout(() => {
                    window.location.href = href;
                }, 450);
            }
        }

        function openMessageDetail(messageId) {
            const list = getActiveMessages();
            const idx = list.findIndex(m => m.id === messageId);
            if (idx === -1) return;

            const msg = list[idx];
            activeDetailMessageId = messageId;

            if (msg.unread) {
                msg.unread = false;
                updateCountersAndBell();
            }

            const breadcrumbEl = document.getElementById('breadcrumbCurrent');
            if (breadcrumbEl) breadcrumbEl.textContent = 'Detail Pesan';
            document.getElementById('inboxListView').classList.add('is-hidden');

            const detailSection = document.getElementById('messageDetailView');
            detailSection.classList.remove('is-hidden');

            const prevDisabled = idx <= 0 ? 'opacity-35 pointer-events-none' : 'hover:bg-slate-100';
            const nextDisabled = idx >= list.length - 1 ? 'opacity-35 pointer-events-none' : 'hover:bg-slate-100';

            const starDetailSvg = msg.starred
                ? `<svg class="w-5 h-5 text-[#F59E0B]" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>`
                : `<svg class="w-5 h-5 text-slate-600 hover:text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>`;

            let dynamicContentHTML = '';

            if (msg.detailType === 'PROGRESS_REPORT') {
                const barsHTML = msg.statusBars.map(b => `
                  <div class="grid grid-cols-12 items-center gap-3 sm:gap-4">
                    <div class="col-span-3 sm:col-span-2 text-xs sm:text-sm font-medium text-slate-800">
                      ${b.label}
                    </div>
                    <div class="col-span-7 sm:col-span-9">
                      <div class="progress-track">
                        <div class="progress-fill" style="width: ${b.count}%; background-color: ${b.color};"></div>
                      </div>
                    </div>
                    <div class="col-span-2 sm:col-span-1 text-right text-xs sm:text-sm font-semibold text-slate-800">
                      ${b.count}
                    </div>
                  </div>
                `).join('');

                dynamicContentHTML = `
                  <div class="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-3">
                    <div class="flex items-center justify-between gap-4">
                      <h3 class="text-sm sm:text-base font-bold text-slate-900 m-0">
                        Progres Penyelesaian (Status Approved)
                      </h3>
                      <span class="text-3xl sm:text-4xl font-extrabold text-[#006072] tracking-tight">
                        ${msg.completionPercent}%
                      </span>
                    </div>
                    <div class="progress-track" style="height: 16px;">
                      <div class="progress-fill" style="width: ${msg.completionPercent}%; background-color: #006072;"></div>
                    </div>
                  </div>

                  <div class="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
                    <h3 class="text-sm sm:text-base font-bold text-slate-900 m-0">
                      Rincian Status
                    </h3>
                    <div class="space-y-3.5">
                      ${barsHTML}
                    </div>
                  </div>

                  <div class="p-4 sm:p-5 rounded-2xl bg-[#FEF7E6] border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p class="text-sm sm:text-base text-slate-900 m-0">
                      <strong class="font-extrabold">${msg.alertPrefix}</strong> ${msg.alertBody}
                    </p>
                    <button type="button" onclick="handleDetailCtaAction('${msg.ctaHref || ''}', '${msg.ctaToast}')" class="shrink-0 px-4 py-2 rounded-xl bg-[#006072] hover:bg-[#004856] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer">
                      ${msg.ctaLabel}
                    </button>
                  </div>
                `;
            } else if (msg.detailType === 'SUBMISSION_STATS') {
                const cardsHTML = msg.summaryCards.map(c => `
                  <div class="p-4 rounded-2xl border" style="background-color: ${c.bg}; border-color: ${c.border};">
                    <div class="text-xs font-semibold text-slate-600">${c.label}</div>
                    <div class="text-2xl font-extrabold mt-1" style="color: ${c.accent};">${c.value}</div>
                  </div>
                `).join('');

                const tableRowsHTML = msg.submittedRows.map(r => `
                  <tr>
                    <td class="font-mono font-bold text-[#006072]">${r.cif}</td>
                    <td class="font-mono text-slate-700">${r.ld}</td>
                    <td class="font-bold text-slate-900">${r.nama}</td>
                    <td class="text-slate-700">${r.sektor}</td>
                    <td>${getKlasifikasiBadgeHTML(r.klasifikasi)}</td>
                    <td><span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-xs font-bold text-slate-700">${r.tier}</span></td>
                  </tr>
                `).join('');

                dynamicContentHTML = `
                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    ${cardsHTML}
                  </div>

                  <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                    <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Sampel Fasilitas Terkirim dalam Batch Harian
                    </div>
                    <div class="overflow-x-auto">
                      <table class="detail-table">
                        <thead>
                          <tr>
                            <th>NO CIF</th>
                            <th>No. Loan / LD</th>
                            <th>Nama Debitur</th>
                            <th>Sektor KBLI</th>
                            <th>Klasifikasi TKBI</th>
                            <th>Emisi CRMS</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${tableRowsHTML}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div class="p-4 rounded-2xl bg-[#FEF7E6] border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p class="text-xs sm:text-sm text-slate-800 m-0">
                      <strong>Status Pengiriman:</strong> Seluruh penilaian telah tercatat pada antrean validasi akhir Unit ESG dan log audit sistem.
                    </p>
                    <button type="button" onclick="handleDetailCtaAction('${msg.ctaHref || ''}', '${msg.ctaToast}')" class="shrink-0 px-4 py-2 rounded-xl bg-[#006072] hover:bg-[#004856] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer">
                      ${msg.ctaLabel}
                    </button>
                  </div>
                `;
            } else {
                const facRowsHTML = (msg.facilities || []).map(f => `
                  <tr>
                    <td class="font-mono font-bold text-[#006072]">${f.cif}</td>
                    <td class="font-mono text-slate-700">${f.ld}</td>
                    <td class="font-bold text-slate-900">${f.nama}</td>
                    <td>${getKlasifikasiBadgeHTML(f.klasifikasi)}</td>
                    <td class="text-slate-700">${f.delta}</td>
                  </tr>
                `).join('');

                dynamicContentHTML = `
                  <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                    <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                      <span class="text-xs font-extrabold uppercase tracking-wider text-slate-700">Daftar Fasilitas Debitur Terkait</span>
                      <span class="text-xs text-slate-500">Pemetaan CIF &rarr; APOLO OJK / SLIK D01</span>
                    </div>
                    <div class="overflow-x-auto">
                      <table class="detail-table">
                        <thead>
                          <tr>
                            <th>CIF / Kode</th>
                            <th>No. Loan / Versi</th>
                            <th>Nama Debitur / Sektor</th>
                            <th>Klasifikasi</th>
                            <th>Catatan / Audit Delta</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${facRowsHTML}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div class="p-4 sm:p-5 rounded-2xl bg-[#FEF7E6] border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p class="text-xs sm:text-sm text-slate-900 m-0">
                      <strong>Tindak Lanjut Validasi ESG:</strong> Lanjutkan pemeriksaan parameter kriteria atau persetujuan akhir debitur terkait.
                    </p>
                    <button type="button" onclick="handleDetailCtaAction('${msg.ctaHref || ''}', '${msg.ctaToast}')" class="shrink-0 px-4 py-2 rounded-xl bg-[#006072] hover:bg-[#004856] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer">
                      ${msg.ctaLabel}
                    </button>
                  </div>
                `;
            }

            detailSection.innerHTML = `
                <div class="p-5 sm:p-7 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <button type="button" onclick="showInboxListView()" class="p-1.5 rounded-xl hover:bg-slate-100 text-slate-800 bg-transparent border-0 cursor-pointer flex items-center justify-center" title="Kembali ke Pesan Masuk">
                        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                      </button>
                      <h2 class="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight m-0">
                        ${msg.titleDisplay}
                      </h2>
                      <span class="badge-info-pill">${msg.tag}</span>
                    </div>

                    <div class="flex items-center gap-1.5 text-xs">
                      <span class="text-slate-400 mr-1 hidden sm:inline">Pesan ${idx + 1} dari ${list.length}</span>
                      <button type="button" onclick="navigateDetailMessage(-1)" class="p-1.5 rounded-lg border border-slate-200 text-slate-700 bg-white cursor-pointer ${prevDisabled}" title="Pesan Sebelumnya">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6" /></svg>
                      </button>
                      <button type="button" onclick="navigateDetailMessage(1)" class="p-1.5 rounded-lg border border-slate-200 text-slate-700 bg-white cursor-pointer ${nextDisabled}" title="Pesan Berikutnya">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6" /></svg>
                      </button>
                    </div>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <span class="text-sm sm:text-base font-bold text-slate-900">${msg.sender}</span>
                    <div class="flex items-center gap-3">
                      <span class="text-xs sm:text-sm font-semibold text-slate-800">${msg.fullDate}</span>
                      <button type="button" onclick="toggleDetailStar(${encodeInboxMessageId(msg.id)})" class="p-1 rounded-lg hover:bg-slate-100 bg-transparent border-0 cursor-pointer flex items-center justify-center" title="Tandai Bintang">
                        ${starDetailSvg}
                      </button>
                    </div>
                  </div>

                  <div class="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <p class="font-bold text-slate-950 m-0">${msg.introBold}</p>
                    <p class="text-slate-700 m-0">${msg.introRegular}</p>
                  </div>

                  <div class="space-y-4 pt-1">
                    ${dynamicContentHTML}
                  </div>
                </div>
            `;
        }

        function showInboxListView() {
            activeDetailMessageId = null;
            const breadcrumbEl = document.getElementById('breadcrumbCurrent');
            if (breadcrumbEl) breadcrumbEl.textContent = 'Kotak Masuk Notifikasi';
            document.getElementById('messageDetailView').classList.add('is-hidden');
            document.getElementById('inboxListView').classList.remove('is-hidden');
            renderInboxRows();
        }

        function navigateDetailMessage(delta) {
            const list = getActiveMessages();
            const idx = list.findIndex(m => m.id === activeDetailMessageId);
            const nextIdx = idx + delta;
            if (nextIdx >= 0 && nextIdx < list.length) {
                openMessageDetail(list[nextIdx].id);
            }
        }

        // -------------------------------------------------------------------------
        // 6. INTERACTIVE ACTIONS (CHECKBOX, STAR, TABS, BULK, TOAST)
        // -------------------------------------------------------------------------
        function toggleMessageCheck(event, id) {
            event.stopPropagation();
            const msg = getActiveMessages().find(m => m.id === id);
            if (msg) {
                msg.checked = !msg.checked;
                renderInboxRows();
            }
        }

        function toggleMessageStar(event, id) {
            event.stopPropagation();
            const msg = getActiveMessages().find(m => m.id === id);
            if (msg) {
                msg.starred = !msg.starred;
                renderInboxRows();
                showToast(msg.starred ? 'Pesan ditandai berbintang.' : 'Tanda bintang dihapus.', 'info');
            }
        }

        function toggleDetailStar(id) {
            const msg = getActiveMessages().find(m => m.id === id);
            if (msg) {
                msg.starred = !msg.starred;
                openMessageDetail(id);
                showToast(msg.starred ? 'Pesan ditandai berbintang.' : 'Tanda bintang dihapus.', 'info');
            }
        }

        function toggleSelectAllVisible() {
            const filtered = getFilteredMessages();
            const allChecked = filtered.length > 0 && filtered.every(m => m.checked);
            filtered.forEach(m => { m.checked = !allChecked; });
            renderInboxRows();
        }

        function selectByType(type) {
            const menu = document.getElementById('selectMenuDropdown');
            if (menu) menu.classList.add('is-hidden');
            getActiveMessages().forEach(m => {
                if (type === 'ALL') m.checked = true;
                else if (type === 'NONE') m.checked = false;
                else if (type === 'UNREAD') m.checked = m.unread;
                else if (type === 'READ') m.checked = !m.unread;
                else if (type === 'STARRED') m.checked = m.starred;
            });
            renderInboxRows();
        }

        function bulkMarkRead(markRead) {
            const selected = getActiveMessages().filter(m => m.checked);
            if (selected.length === 0) {
                showToast('Centang minimal satu pesan terlebih dahulu.', 'info');
                return;
            }
            selected.forEach(m => { m.unread = !markRead; });
            renderInboxRows();
            showToast(`${selected.length} pesan ditandai sebagai ${markRead ? 'sudah dibaca' : 'belum dibaca'}.`, 'success');
        }

        function markAllAsRead() {
            getActiveMessages().forEach(m => { m.unread = false; });
            renderInboxRows();
            showToast('Seluruh pesan masuk telah ditandai sudah dibaca.', 'success');
        }

        function refreshInbox() {
            renderInboxRows();
            showToast('Kotak masuk Unit ESG berhasil disegarkan (Sync EOD 20 Nov 2026).', 'success');
        }

        function setCategoryFilter(cat) {
            activeCategory = cat;
            currentPage = 1;

            ['ALL', 'UNREAD', 'APPROVAL', 'VERIFIKASI', 'SISTEM'].forEach(t => {
                const btn = document.getElementById(`tabCat${t}`);
                if (!btn) return;
                if (t === cat) {
                    btn.className = 'px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#006072] text-white cursor-pointer border-0';
                } else {
                    btn.className = 'px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 cursor-pointer';
                }
            });

            renderInboxRows();
        }

        function clearInboxSearch() {
            const searchInput = document.getElementById('inboxSearchInput');
            if (searchInput) searchInput.value = '';
            renderInboxRows();
        }

        function changeInboxPage(delta) {
            const totalFiltered = getFilteredMessages().length;
            const maxPage = Math.max(1, Math.ceil(totalFiltered / PAGE_SIZE));
            const next = currentPage + delta;
            if (next >= 1 && next <= maxPage) {
                currentPage = next;
                renderInboxRows();
            }
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-open');
            document.getElementById('mobileBackdrop').classList.toggle('is-hidden');
        }

        function toggleSelectMenuDropdown() {
            document.getElementById('selectMenuDropdown').classList.toggle('is-hidden');
        }

        function toggleHeaderBellDropdown() {
            const accountDropdown = document.getElementById('accountDropdown');
            const accountBtn = document.getElementById('accountMenuBtn');
            const accountChevron = document.getElementById('accountChevronIcon');
            if (accountDropdown) accountDropdown.classList.add('is-hidden');
            if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
            if (accountChevron) accountChevron.classList.remove('rotate-180');

            document.getElementById('headerBellDropdown').classList.toggle('is-hidden');
        }

        function openGuideModal() {
            document.getElementById('guideModal').classList.remove('is-hidden');
        }

        function closeGuideModal() {
            document.getElementById('guideModal').classList.add('is-hidden');
        }

        // Smooth Top-Right Toast Notification
        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            if (!container) return;
            const toast = document.createElement('div');
            const borderColor = type === 'success' ? '#059669' : '#006072';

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
            }, 3200);
        }

        // Close dropdowns on outside click & Escape key support
        document.addEventListener('click', function (e) {
            const selectDrop = document.getElementById('selectMenuDropdown');
            if (selectDrop && !e.target.closest('#selectMenuDropdown') && !e.target.closest('button[onclick="toggleSelectMenuDropdown()"]')) {
                selectDrop.classList.add('is-hidden');
            }
            const bellDrop = document.getElementById('headerBellDropdown');
            if (bellDrop && !e.target.closest('#headerBellDropdown') && !e.target.closest('button[aria-label="Notifikasi Cepat"]')) {
                bellDrop.classList.add('is-hidden');
            }
            const accountWrapper = document.getElementById('accountMenuWrapper');
            const accountDropdown = document.getElementById('accountDropdown');
            const accountBtn = document.getElementById('accountMenuBtn');
            const accountChevron = document.getElementById('accountChevronIcon');
            if (accountWrapper && !accountWrapper.contains(e.target)) {
                if (accountDropdown) accountDropdown.classList.add('is-hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeGuideModal();
                const bellDrop = document.getElementById('headerBellDropdown');
                if (bellDrop) bellDrop.classList.add('is-hidden');
                const accountDropdown = document.getElementById('accountDropdown');
                const accountBtn = document.getElementById('accountMenuBtn');
                const accountChevron = document.getElementById('accountChevronIcon');
                if (accountDropdown) accountDropdown.classList.add('is-hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');

                if (activeDetailMessageId !== null) {
                    showInboxListView();
                }
            }
        });

        // Immediate & Guaranteed Initialization
        function initInboxApp() {
            initEsgSession();
            renderInboxRows();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initInboxApp);
        } else {
            initInboxApp();
        }
