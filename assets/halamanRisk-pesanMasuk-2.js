function encodeInboxMessageId(id) { return JSON.stringify(id).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

// -------------------------------------------------------------------------
        // 0. PROFIL AKUN FINANCING RISK (CRR) YANG SEDANG LOGIN & LOGOUT
        // -------------------------------------------------------------------------
        const ACTIVE_RISK_PROFILE = {
            name: 'Budi Santoso',
            role: 'Financing Risk • CRR',
            email: 'crr.tkbi@bank.co.id',
            nip: '19890715',
            initials: 'BS'
        };

        function getInitialsFromName(fullName) {
            const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
            if (parts.length === 0) return 'BS';
            if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }

        function initRiskSession() {
            let userName = ACTIVE_RISK_PROFILE.name;
            let userRole = ACTIVE_RISK_PROFILE.role;
            let userEmail = ACTIVE_RISK_PROFILE.email;
            let userNip = ACTIVE_RISK_PROFILE.nip;

            try {
                const storedName = sessionStorage.getItem('tkbi_sso_name') || localStorage.getItem('tkbi_sso_name');
                const storedEmail = sessionStorage.getItem('tkbi_sso_email') || localStorage.getItem('tkbi_sso_email');
                const storedNip = sessionStorage.getItem('tkbi_sso_nip') || localStorage.getItem('tkbi_sso_nip');
                if (storedName) userName = storedName;
                if (storedEmail) userEmail = storedEmail;
                if (storedNip) userNip = storedNip;
            } catch (e) {
                // Abaikan error akses storage
            }

            const avatarEl = document.getElementById('headerUserAvatar');
            const headerNameEl = document.getElementById('headerUserName');
            const headerRoleEl = document.getElementById('headerUserRole');
            const dropdownNameEl = document.getElementById('dropdownUserName');
            const dropdownEmailEl = document.getElementById('dropdownUserEmail');
            const dropdownNipEl = document.getElementById('dropdownUserNip');

            if (avatarEl) avatarEl.textContent = getInitialsFromName(userName);
            if (headerNameEl) headerNameEl.textContent = userName;
            if (headerRoleEl) headerRoleEl.textContent = userRole;
            if (dropdownNameEl) dropdownNameEl.textContent = userName;
            if (dropdownEmailEl) dropdownEmailEl.textContent = userEmail;
            if (dropdownNipEl) dropdownNipEl.textContent = userNip;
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
                // Abaikan error akses storage
            }
            showToast('Berhasil keluar dari akun Financing Risk (CRR). Mengarahkan ke halaman login...', 'info');
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 650);
        }

        // -------------------------------------------------------------------------
        // 1. MESSAGE DATASET (FINANCING RISK - CRR)
        // -------------------------------------------------------------------------
        const roleDatasets = {
            CRR: [
                {
                    id: 1,
                    sender: 'Unit Bisnis - CB1',
                    tag: 'Info',
                    category: 'VERIFIKASI',
                    subjectUpper: 'PERLU VERIFIKASI LANJUTAN',
                    titleDisplay: 'Perlu Verifikasi Lanjutan Penilaian Group CB1',
                    snippet: 'Beberapa hasil penilaian perlu verifikasi lanjutan dari Financing Risk (12 fasilitas baru)...',
                    shortTime: '09.14',
                    fullDate: '20 November 2026 - 09.14',
                    checked: false,
                    unread: true,
                    starred: false,
                    detailType: 'VERIFICATION_OR_APPROVAL',
                    introBold: 'Terdapat 12 fasilitas baru dari Unit Bisnis - CB1 yang memerlukan verifikasi lanjutan oleh Financing Risk (CRR).',
                    introRegular: 'Unit Bisnis telah melengkapi kuesioner Technical Screening Criteria (TSC) dan mengunggah bukti pendukung lingkungan. Mohon lakukan pengecekan kesesuaian klasifikasi sebelum diteruskan ke Unit ESG:',
                    ctaLabel: 'Claim & Review Sekarang',
                    ctaToast: 'Berhasil mengklaim 12 fasilitas Group CB1 ke antrean Review CRR.',
                    facilities: [
                        { cif: '61900002', ld: 'LD26019001', nama: 'WIDYA TIRTA SELARAS', klasifikasi: 'Hijau', delta: 'TSC Pertanian Berkelanjutan terpenuhi (Tier 1 Verified)' },
                        { cif: '83006782', ld: 'LD26083044', nama: 'PT LOGISTIK MARITIM NUSANTARA', klasifikasi: 'Transisi', delta: 'Roadmap konversi Biodiesel B35 & retrofit mesin diajukan' },
                        { cif: '50000805', ld: 'LD26050012', nama: 'PT CIMANGGIS CIBITUNG TOLLWAYS', klasifikasi: 'Tidak Memenuhi Klasifikasi', delta: 'Belum melampirkan dokumen RMT penurunan emisi' }
                    ]
                },
                {
                    id: 2,
                    sender: 'ESG',
                    tag: 'Info',
                    category: 'APPROVAL',
                    subjectUpper: 'FINAL APPROVAL',
                    titleDisplay: 'Final Approval Hasil Penilaian oleh Unit ESG',
                    snippet: 'Beberapa hasil penilaian sudah disetujui oleh Unit ESG (8 fasilitas Hijau & Transisi)...',
                    shortTime: '09.14',
                    fullDate: '20 November 2026 - 09.14',
                    checked: false,
                    unread: true,
                    starred: false,
                    detailType: 'VERIFICATION_OR_APPROVAL',
                    introBold: 'Unit ESG telah memberikan persetujuan akhir (Final Approval) untuk 8 fasilitas Hijau & Transisi.',
                    introRegular: 'Klasifikasi akhir dan Kualitas Data Emisi telah terkunci untuk pelaporan OJK TKBI dan SLIK D01 periode November 2026:',
                    ctaLabel: 'Lihat Riwayat',
                    ctaToast: 'Membuka log Riwayat untuk 8 fasilitas yang telah disetujui ESG.',
                    facilities: [
                        { cif: '50001212', ld: 'LD26050188', nama: 'CIANJUR ARTA MAKMUR', klasifikasi: 'Hijau', delta: 'Upgrade Transisi -> Hijau setelah sertifikasi IPAL & Biogas' },
                        { cif: '61372468', ld: 'LD26061392', nama: 'KRAKATAU SARANA INFRASTRUKTUR', klasifikasi: 'Hijau', delta: 'Memenuhi ambang intensitas emisi ISO 14064 (Tier 1)' },
                        { cif: '65432101', ld: 'LD26065410', nama: 'SAHUNG BRANTAS ENERGI', klasifikasi: 'Hijau', delta: 'Pembangkit Minihidro EBT terverifikasi penuh' }
                    ]
                },
                {
                    id: 3,
                    sender: 'Sistem TKBI',
                    tag: 'Info',
                    category: 'SISTEM',
                    subjectUpper: 'INFORMASI HASIL PENILAIAN',
                    titleDisplay: 'Informasi Hasil Penilaian Harian',
                    snippet: 'Hasil penilaian hari ini sudah terkirim. Menunggu review dari Financing Risk (27 penilaian)...',
                    shortTime: '09.14',
                    fullDate: '20 November 2026 - 09.14',
                    checked: false,
                    unread: true,
                    starred: false,
                    detailType: 'SUBMISSION_STATS',
                    introBold: 'Hasil penilaian hari ini sudah terkirim. Menunggu review dari Financing Risk (27 penilaian).',
                    introRegular: 'Rekapitulasi batch harian pukul 09.00 WIB telah diproses otomatis oleh Sistem TKBI dengan distribusi hasil klasifikasi sementara sebagai berikut:',
                    summaryCards: [
                        { label: 'Penilaian dikirim', value: '27', accent: '#006072', bg: '#F0FDFA', border: '#99F6E4' },
                        { label: 'Hijau', value: '19', accent: '#047857', bg: '#ECFDF5', border: '#A7F3D0' },
                        { label: 'Transisi', value: '6', accent: '#B45309', bg: '#FFFBEB', border: '#FDE68A' },
                        { label: 'Tidak Memenuhi Klasifikasi', value: '2', accent: '#BE123C', bg: '#FFF1F2', border: '#FECDD3' }
                    ],
                    submittedRows: [
                        { cif: '71004512', ld: 'LD26071001', nama: 'PT Bangsa Bunga', sektor: '01199 - Budidaya Tanaman Tahunan', klasifikasi: 'Hijau', tier: 'Tier 1' },
                        { cif: '71008834', ld: 'LD26071045', nama: 'PT Agro Nusantara', sektor: '01112 - Pertanian Jagung & Pangan', klasifikasi: 'Transisi', tier: 'Tier 2' },
                        { cif: '71009921', ld: 'LD26071089', nama: 'CV Energi Mandiri', sektor: '35101 - Pembangkit Listrik EBT', klasifikasi: 'Hijau', tier: 'Tier 1' }
                    ],
                    ctaLabel: 'Pantau Status di Riwayat',
                    ctaToast: 'Membuka pelacakan status 27 penilaian pada menu Riwayat...'
                },
                {
                    id: 4,
                    sender: 'Sistem TKBI',
                    tag: 'Info',
                    category: 'SISTEM',
                    subjectUpper: 'INFORMASI PROGRES PENILAIAN',
                    titleDisplay: 'Informasi Progres Penilaian',
                    snippet: 'Hasil progress penilaian sudah diperbarui. Silakan lanjutkan penilaian yang belum selesai (62%)...',
                    shortTime: '09.14',
                    fullDate: '14 November 2026 - 09.14',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'PROGRESS_REPORT',
                    introBold: 'Hasil progress penilaian sudah diperbarui. Silakan lanjutkan penilaian yang belum selesai.',
                    introRegular: 'Pembaruan data harian sudah diproses. Berikut progres penilaian TKBI untuk group bisnis CB1 per hari ini',
                    completionPercent: 62,
                    statusBars: [
                        { label: 'Draft', count: 20, color: '#9CA3B8' },
                        { label: 'Submitted', count: 50, color: '#2563EB' },
                        { label: 'Review', count: 70, color: '#D97706' },
                        { label: 'Approved', count: 85, color: '#006072' }
                    ],
                    alertPrefix: 'Perlu tindakan Anda:',
                    alertBody: '20 penilaian nasabah masih berstatus Draft. Ayo selesaikan sekarang',
                    ctaLabel: 'Buka Daftar Draft',
                    ctaToast: 'Membuka daftar 20 penilaian nasabah berstatus Draft pada menu Penilaian...'
                },
                {
                    id: 5,
                    sender: 'Unit Bisnis - CB1',
                    tag: 'Info',
                    category: 'VERIFIKASI',
                    subjectUpper: 'PERLU VERIFIKASI LANJUTAN',
                    titleDisplay: 'Perlu Verifikasi Lanjutan Portofolio Grup CB1G',
                    snippet: 'Beberapa hasil penilaian perlu verifikasi lanjutan untuk portofolio grup CB1G...',
                    shortTime: '7 Nov',
                    fullDate: '7 November 2026 - 14.20',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'VERIFICATION_OR_APPROVAL',
                    introBold: 'Permintaan verifikasi lanjutan untuk portofolio pembiayaan korporasi Grup CB1G.',
                    introRegular: 'Unit Bisnis CB1G telah melampirkan hasil uji laboratorium baku mutu lingkungan serta sertifikasi AMDAL terbaru:',
                    ctaLabel: 'Claim & Review Sekarang',
                    ctaToast: 'Membuka lembar kerja verifikasi portofolio Grup CB1G...',
                    facilities: [
                        { cif: '84008910', ld: 'LD26084019', nama: 'PT TEKSTIL MODERN BANDUNG', klasifikasi: 'Transisi', delta: 'Perbaikan instalasi IPAL tahap akhir diajukan' },
                        { cif: '85001122', ld: 'LD26085003', nama: 'PT KAWASAN INDUSTRI HIJAU BATAM', klasifikasi: 'Hijau', delta: 'Sertifikasi Eco-Industrial Park terverifikasi' }
                    ]
                },
                {
                    id: 6,
                    sender: 'ESG',
                    tag: 'Info',
                    category: 'APPROVAL',
                    subjectUpper: 'FINAL APPROVAL',
                    titleDisplay: 'Final Approval Penilaian Periode Awal November',
                    snippet: 'Beberapa hasil penilaian sudah disetujui oleh Unit ESG untuk periode pelaporan...',
                    shortTime: '7 Nov',
                    fullDate: '7 November 2026 - 10.45',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'VERIFICATION_OR_APPROVAL',
                    introBold: 'Persetujuan akhir (Final Approval) Unit ESG telah diterbitkan untuk periode pelaporan awal November.',
                    introRegular: 'Seluruh fasilitas di bawah ini telah tervalidasi dan siap dimasukkan ke dalam laporan rekapitulasi bulanan:',
                    ctaLabel: 'Lihat Riwayat',
                    ctaToast: 'Membuka Riwayat persetujuan tanggal 7 November 2026...',
                    facilities: [
                        { cif: '72098765', ld: 'LD26072011', nama: 'PT MEDCO POWER INDONESIA', klasifikasi: 'Hijau', delta: 'Konsisten Hijau dengan verifikasi emisi Tier 1' }
                    ]
                },
                {
                    id: 7,
                    sender: 'Unit Bisnis - CB1',
                    tag: 'Info',
                    category: 'VERIFIKASI',
                    subjectUpper: 'PERLU VERIFIKASI LANJUTAN',
                    titleDisplay: 'Perlu Verifikasi Lanjutan Dokumen Emisi Tier 1',
                    snippet: 'Beberapa hasil penilaian perlu verifikasi lanjutan (revisi dokumen emisi Tier 1)...',
                    shortTime: '26 Okt',
                    fullDate: '26 Oktober 2026 - 15.10',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'VERIFICATION_OR_APPROVAL',
                    introBold: 'Revisi dokumen verifikasi emisi Tier 1 telah diunggah oleh Unit Bisnis - CB1.',
                    introRegular: 'Mohon tinjau laporan inventarisasi gas rumah kaca Scope 1 & 2 yang telah diaudit lembaga independen:',
                    ctaLabel: 'Claim & Review Sekarang',
                    ctaToast: 'Membuka dokumen revisi emisi Tier 1...',
                    facilities: [
                        { cif: '81002341', ld: 'LD26081007', nama: 'PT SURYA ENERGI NUSANTARA', klasifikasi: 'Hijau', delta: 'Peningkatan Kualitas Emisi Tier 2 -> Tier 1' }
                    ]
                },
                {
                    id: 8,
                    sender: 'ESG',
                    tag: 'Info',
                    category: 'APPROVAL',
                    subjectUpper: 'FINAL APPROVAL',
                    titleDisplay: 'Final Approval Penilaian Portofolio Oktober',
                    snippet: 'Beberapa hasil penilaian sudah disetujui oleh Unit ESG tanpa catatan tambahan...',
                    shortTime: '26 Okt',
                    fullDate: '26 Oktober 2026 - 11.30',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'VERIFICATION_OR_APPROVAL',
                    introBold: 'Unit ESG menyetujui seluruh pengajuan batch akhir Oktober tanpa catatan tambahan.',
                    introRegular: 'Data penilaian telah disinkronisasi ke dalam tabel historis triwulanan:',
                    ctaLabel: 'Lihat Riwayat',
                    ctaToast: 'Membuka Riwayat penilaian bulan Oktober 2026...',
                    facilities: [
                        { cif: '86003344', ld: 'LD26086055', nama: 'PT PENGELOLAAN AIR BERSIH TIRTA', klasifikasi: 'Hijau', delta: 'Tingkat kehilangan air (NRW) 16,8% memenuhi TSC' }
                    ]
                },
                {
                    id: 9,
                    sender: 'Sistem TKBI',
                    tag: 'Info',
                    category: 'SISTEM',
                    subjectUpper: 'INFORMASI HASIL PENILAIAN',
                    titleDisplay: 'Informasi Hasil Penilaian Batch Oktober',
                    snippet: 'Hasil penilaian hari ini sudah terkirim. Menunggu review dari Financing Risk...',
                    shortTime: '19 Okt',
                    fullDate: '19 Oktober 2026 - 09.14',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'SUBMISSION_STATS',
                    introBold: 'Hasil penilaian hari ini sudah terkirim. Menunggu review dari Financing Risk.',
                    introRegular: 'Pengiriman batch otomatis tanggal 19 Oktober 2026 berhasil dicatat oleh Sistem TKBI:',
                    summaryCards: [
                        { label: 'Penilaian dikirim', value: '18', accent: '#006072', bg: '#F0FDFA', border: '#99F6E4' },
                        { label: 'Hijau', value: '12', accent: '#047857', bg: '#ECFDF5', border: '#A7F3D0' },
                        { label: 'Transisi', value: '5', accent: '#B45309', bg: '#FFFBEB', border: '#FDE68A' },
                        { label: 'Tidak Memenuhi Klasifikasi', value: '1', accent: '#BE123C', bg: '#FFF1F2', border: '#FECDD3' }
                    ],
                    submittedRows: [
                        { cif: '87005566', ld: 'LD26087014', nama: 'PT Daur Ulang Plastik Indonesia', sektor: '38302 - Pemulihan Material', klasifikasi: 'Hijau', tier: 'Tier 2' }
                    ],
                    ctaLabel: 'Pantau Status di Riwayat',
                    ctaToast: 'Membuka riwayat batch 19 Oktober 2026...'
                },
                {
                    id: 10,
                    sender: 'Sistem TKBI',
                    tag: 'Info',
                    category: 'SISTEM',
                    subjectUpper: 'INFORMASI PROGRES PENILAIAN',
                    titleDisplay: 'Informasi Progres Penilaian Bulanan',
                    snippet: 'Hasil progress penilaian bulanan telah dikonsolidasikan ke menu Rekap...',
                    shortTime: '15 Okt',
                    fullDate: '15 Oktober 2026 - 09.14',
                    checked: true,
                    unread: false,
                    starred: false,
                    detailType: 'PROGRESS_REPORT',
                    introBold: 'Hasil progress penilaian bulanan telah dikonsolidasikan ke menu Rekap.',
                    introRegular: 'Berikut capaian penyelesaian penilaian TKBI untuk group bisnis CB1 pada pertengahan Oktober 2026',
                    completionPercent: 54,
                    statusBars: [
                        { label: 'Draft', count: 28, color: '#9CA3B8' },
                        { label: 'Submitted', count: 46, color: '#2563EB' },
                        { label: 'Review', count: 64, color: '#D97706' },
                        { label: 'Approved', count: 74, color: '#006072' }
                    ],
                    alertPrefix: 'Perlu tindakan Anda:',
                    alertBody: '28 penilaian nasabah masih berstatus Draft pada periode Oktober. Ayo selesaikan sekarang',
                    ctaLabel: 'Buka Daftar Draft',
                    ctaToast: 'Membuka daftar penilaian berstatus Draft...'
                }
            ]
        };

        // -------------------------------------------------------------------------
        // 2. STATE MANAGEMENT
        // -------------------------------------------------------------------------
        const currentRole = 'CRR';
        let activeCategory = 'ALL';
        let currentPage = 1;
        const PAGE_SIZE = 10;
        const TOTAL_SIMULATED = 100;
        let activeDetailMessageId = null;

        function getActiveMessages() {
            return roleDatasets[currentRole] || roleDatasets.CRR;
        }

        // -------------------------------------------------------------------------
        // 3. FILTERING & COUNTERS (NULL-SAFE)
        // -------------------------------------------------------------------------
        function getFilteredMessages() {
            const list = getActiveMessages();
            const searchEl = document.getElementById('inboxSearchInput');
            const query = (searchEl ? searchEl.value : '').trim().toLowerCase();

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
                if (unreadCount === 0) sbBadge.classList.add('is-hidden');
                else sbBadge.classList.remove('is-hidden');
            }

            if (bellBadge) {
                bellBadge.textContent = unreadCount;
                if (unreadCount === 0) bellBadge.classList.add('is-hidden');
                else bellBadge.classList.remove('is-hidden');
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
                if (searchVal) clearBtn.classList.remove('is-hidden');
                else clearBtn.classList.add('is-hidden');
            }

            const filtered = getFilteredMessages();
            const container = document.getElementById('inboxRowsContainer');
            if (!container) return;

            // Pagination text ("1-10 dari 100")
            const isDefaultUnfiltered = false;
            const rangeTextEl = document.getElementById('paginationRangeText');
            const prevBtnEl = document.getElementById('prevPageBtn');
            const nextBtnEl = document.getElementById('nextPageBtn');

            if (filtered.length === 0) {
                if (rangeTextEl) rangeTextEl.textContent = '0 dari 0';
                if (prevBtnEl) prevBtnEl.disabled = true;
                if (nextBtnEl) nextBtnEl.disabled = true;
                container.innerHTML = `
                  <div class="py-12 px-6 text-center text-slate-500">
                    <p class="font-semibold text-slate-700 m-0">Tidak ada pesan masuk yang sesuai dengan filter atau pencarian.</p>
                    <button type="button" onclick="setCategoryFilter('ALL'); clearInboxSearch();" class="mt-3 px-4 py-1.5 rounded-full bg-[#006072] text-white text-xs font-bold border-0 cursor-pointer">Tampilkan Semua Pesan</button>
                  </div>
                `;
                return;
            }

            if (isDefaultUnfiltered) {
                const start = (currentPage - 1) * PAGE_SIZE + 1;
                const end = Math.min(TOTAL_SIMULATED, currentPage * PAGE_SIZE);
                if (rangeTextEl) rangeTextEl.textContent = `${start}-${end} dari ${TOTAL_SIMULATED}`;
                if (prevBtnEl) prevBtnEl.disabled = currentPage === 1;
                if (nextBtnEl) nextBtnEl.disabled = end >= TOTAL_SIMULATED;
            } else {
                if (rangeTextEl) rangeTextEl.textContent = `1-${filtered.length} dari ${filtered.length}`;
                if (prevBtnEl) prevBtnEl.disabled = true;
                if (nextBtnEl) nextBtnEl.disabled = true;
            }

            // Master checkbox state
            const allChecked = filtered.length > 0 && filtered.every(m => m.checked);
            const someChecked = filtered.some(m => m.checked);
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
            container.innerHTML = filtered.map(msg => {
                const rowClass = msg.unread ? 'inbox-row row-unread' : 'inbox-row row-read';
                const senderFont = msg.unread ? 'font-bold text-slate-900' : 'font-semibold text-slate-800';
                const subjectFont = msg.unread ? 'font-extrabold text-slate-950' : 'font-bold text-slate-800';
                const timeText = msg.shortTime;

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
                    <div class="w-32 sm:w-40 shrink-0 truncate text-xs sm:text-sm ${senderFont}">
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
                        ${timeText}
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
                    <button type="button" onclick="showToast('${msg.ctaToast}', 'success')" class="shrink-0 px-4 py-2 rounded-xl bg-[#006072] hover:bg-[#004856] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer">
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
                            <th>No. LD</th>
                            <th>Nama Debitur</th>
                            <th>Sektor KBLI</th>
                            <th>Klasifikasi TKBI</th>
                            <th>Emisi</th>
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
                      <strong>Status Pengiriman:</strong> Seluruh penilaian telah tercatat pada antrean verifikasi dan log audit sistem.
                    </p>
                    <button type="button" onclick="showToast('${msg.ctaToast}', 'success')" class="shrink-0 px-4 py-2 rounded-xl bg-[#006072] hover:bg-[#004856] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer">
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
                      <span class="text-xs text-slate-500">Pemetaan CIF &rarr; SLIK D01</span>
                    </div>
                    <div class="overflow-x-auto">
                      <table class="detail-table">
                        <thead>
                          <tr>
                            <th>CIF</th>
                            <th>No. LD</th>
                            <th>Nama Debitur</th>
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
                      <strong>Tindak Lanjut Alur Kerja:</strong> Lanjutkan proses pemeriksaan atau telusuri riwayat perubahan klasifikasi debitur.
                    </p>
                    <button type="button" onclick="showToast('${msg.ctaToast}', 'success')" class="shrink-0 px-4 py-2 rounded-xl bg-[#006072] hover:bg-[#004856] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer">
                      ${msg.ctaLabel}
                    </button>
                  </div>
                `;
            }

            detailSection.innerHTML = `
                <div class="p-5 sm:p-7 space-y-5">
                  <!-- Top Header inside Card: Back (<) + Subject Title + Blue 'Info' Badge -->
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

                    <!-- Prev / Next Message Arrows -->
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

                  <!-- Subheader: Sender on left, Timestamp + Star on right -->
                  <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <span class="text-sm sm:text-base font-bold text-slate-900">${msg.sender}</span>
                    <div class="flex items-center gap-3">
                      <span class="text-xs sm:text-sm font-semibold text-slate-800">${msg.fullDate}</span>
                      <button type="button" onclick="toggleDetailStar(${encodeInboxMessageId(msg.id)})" class="p-1 rounded-lg hover:bg-slate-100 bg-transparent border-0 cursor-pointer flex items-center justify-center" title="Tandai Bintang">
                        ${starDetailSvg}
                      </button>
                    </div>
                  </div>

                  <!-- Lead & Secondary Narrative -->
                  <div class="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <p class="font-bold text-slate-950 m-0">${msg.introBold}</p>
                    <p class="text-slate-700 m-0">${msg.introRegular}</p>
                  </div>

                  <!-- Specific Detail Cards / Tables -->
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
            document.getElementById('selectMenuDropdown').classList.add('is-hidden');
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
            showToast('Kotak masuk berhasil disegarkan (Sync EOD 20 Nov 2026).', 'success');
        }

        function setCategoryFilter(cat) {
            activeCategory = cat;
            currentPage = 1;

            ['ALL', 'UNREAD', 'VERIFIKASI', 'APPROVAL', 'SISTEM'].forEach(t => {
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
            const searchEl = document.getElementById('inboxSearchInput');
            if (searchEl) searchEl.value = '';
            renderInboxRows();
        }

        function changeInboxPage(delta) {
            const next = currentPage + delta;
            if (next >= 1 && next <= Math.ceil(TOTAL_SIMULATED / PAGE_SIZE)) {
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
            const selectMenu = document.getElementById('selectMenuDropdown');
            if (selectMenu && !e.target.closest('#selectMenuDropdown') && !e.target.closest('button[onclick="toggleSelectMenuDropdown()"]')) {
                selectMenu.classList.add('is-hidden');
            }

            const bellMenu = document.getElementById('headerBellDropdown');
            if (bellMenu && !e.target.closest('#headerBellDropdown') && !e.target.closest('button[aria-label="Notifikasi Cepat"]')) {
                bellMenu.classList.add('is-hidden');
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
                const bellMenu = document.getElementById('headerBellDropdown');
                if (bellMenu) bellMenu.classList.add('is-hidden');
                const selectMenu = document.getElementById('selectMenuDropdown');
                if (selectMenu) selectMenu.classList.add('is-hidden');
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
            initRiskSession();
            renderInboxRows();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initInboxApp);
        } else {
            initInboxApp();
        }
