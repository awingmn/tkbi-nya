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

            const isHidden = dropdown.classList.contains('hidden');
            const notifDropdown = document.getElementById('notifDropdown');
            if (notifDropdown) notifDropdown.classList.add('hidden');

            if (isHidden) {
                dropdown.classList.remove('hidden');
                if (btn) btn.setAttribute('aria-expanded', 'true');
                if (chevron) chevron.classList.add('rotate-180');
            } else {
                dropdown.classList.add('hidden');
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
        // 1. MASTER DATASET (FIRST 7 EXACT ROWS FROM WIREFRAME + 7 ADDITIONAL ROWS)
        // -------------------------------------------------------------------------
        const historyDebtors = [
            {
                noCif: '50000805',
                namaDebitur: 'PT CIMANGGIS CIBITUNG TOLLWAYS',
                grup: 'CB2G',
                lbut: '421101',
                sektorLbut: 'Transportasi Penumpang Darat',
                tw1: 'Tidak Memenuhi Klasifikasi',
                tw2: 'Tidak Memenuhi Klasifikasi',
                tw3: 'Tidak Memenuhi Klasifikasi',
                tw4: 'Tidak Memenuhi Klasifikasi',
                tren: 'Stabil',
                emisiTier: 'Tier 3 (Estimasi Kalkulator Karbon)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Tidak Memenuhi Klasifikasi', date: '28 Mar 2026', bakiDebet: 1850000000000, reviewer: 'Andi Wijaya (CRR)', note: 'Jalan tol konvensional tanpa jalur khusus armada nol-emisi maupun sertifikasi green infrastructure.' },
                    { q: 2, label: 'Triwulan 2', status: 'Tidak Memenuhi Klasifikasi', date: '27 Jun 2026', bakiDebet: 1820000000000, reviewer: 'Andi Wijaya (CRR)', note: 'Belum terdapat dokumen Rencana Mitigasi Risiko (RMT) yang diajukan debitur.' },
                    { q: 3, label: 'Triwulan 3', status: 'Tidak Memenuhi Klasifikasi', date: '29 Sep 2026', bakiDebet: 1790000000000, reviewer: 'Budi Santoso (CRR)', note: 'Evaluasi berkala TW 3 mempertahankan klasifikasi Tidak Memenuhi.' },
                    { q: 4, label: 'Triwulan 4', status: 'Tidak Memenuhi Klasifikasi', date: '18 Nov 2026', bakiDebet: 1765000000000, reviewer: 'Budi Santoso (CRR)', note: 'Status akhir tahun konsisten Tidak Memenuhi Klasifikasi.' }
                ],
                auditLogs: [
                    { timestamp: '18 Nov 2026, 14:22 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Validasi Berkala Triwulan 4', delta: 'TSC: Tidak Memenuhi → Tidak Memenuhi | Hasil: Tetap Tidak Memenuhi Klasifikasi' },
                    { timestamp: '29 Sep 2026, 10:15 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Review Triwulan 3', delta: 'RMT: Tidak Ada → Belum Diajukan | Emisi: Tier 3 (14.210 tCO2e)' },
                    { timestamp: '27 Jun 2026, 16:05 WIB', pic: 'Dina Marlina', role: 'RM - CB2G', activity: 'Submit Kuesioner TW 2', delta: 'DNSH: Tidak Memenuhi | Status Akhir: Tidak Memenuhi Klasifikasi' },
                    { timestamp: '28 Mar 2026, 11:40 WIB', pic: 'Andi Wijaya', role: 'CRR - Financing Risk', activity: 'Penetapan Awal Tahun 2026', delta: 'Inisiasi Klasifikasi TW 1: Tidak Memenuhi Klasifikasi' }
                ],
                facilities: [
                    { noRekening: '5000080501', akad: 'P01 - Musyarakah Mutanaqisah (Sindikasi)', plafon: 2000000000000, bakiDebet: 1415000000000, status: 'Tidak Memenuhi Klasifikasi' },
                    { noRekening: '5000080502', akad: 'P02 - Murabahah Modal Kerja', plafon: 450000000000, bakiDebet: 350000000000, status: 'Tidak Memenuhi Klasifikasi' }
                ]
            },
            {
                noCif: '50001212',
                namaDebitur: 'CIANJUR ARTA MAKMUR',
                grup: 'CB3G',
                lbut: '101001',
                sektorLbut: 'Industri Pengolahan Daging',
                tw1: 'Transisi',
                tw2: 'Transisi',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Meningkat',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '25 Mar 2026', bakiDebet: 420000000000, reviewer: 'Rina Kartika (CRR)', note: 'Fasilitas pengolahan limbah biogas masih dalam tahap konstruksi (progres 65%).' },
                    { q: 2, label: 'Triwulan 2', status: 'Transisi', date: '24 Jun 2026', bakiDebet: 410000000000, reviewer: 'Rina Kartika (CRR)', note: 'Uji coba instalasi biogas selesai; menunggu sertifikasi AMDAL & audit pihak ketiga.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '26 Sep 2026', bakiDebet: 398000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Sertifikat efisiensi energi & IPAL terverifikasi. Upgrade klasifikasi dari Transisi menjadi Hijau.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '17 Nov 2026', bakiDebet: 385000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Kinerja penurunan emisi metana melampaui target tahunan; status Hijau dipertahankan.' }
                ],
                auditLogs: [
                    { timestamp: '17 Nov 2026, 09:48 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Konfirmasi Status TW 4', delta: 'Emisi: Tier 2 → Tier 1 | Hasil: Hijau (Dipertahankan)' },
                    { timestamp: '26 Sep 2026, 15:30 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Approval Upgrade Klasifikasi (TW 3)', delta: 'DNSH: Tidak Memenuhi → Memenuhi | Hasil: Kuning (Transisi) → Hijau' },
                    { timestamp: '22 Sep 2026, 11:12 WIB', pic: 'Hendra Gunawan', role: 'RM - CB3G', activity: 'Pembaruan Data IPAL & Biogas', delta: 'Parameter RMT: Progres 65% → 100% Terverifikasi PT Sucofindo' },
                    { timestamp: '25 Mar 2026, 13:20 WIB', pic: 'Rina Kartika', role: 'CRR - Financing Risk', activity: 'Penetapan Klasifikasi TW 1', delta: 'Hasil: Transisi (Kuning) dengan komitmen RMT 6 bulan' }
                ],
                facilities: [
                    { noRekening: '5000121201', akad: 'P02 - Musyarakah Investasi Pabrik', plafon: 450000000000, bakiDebet: 385000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '61372468',
                namaDebitur: 'KRAKATAU SARANA INFRASTRUKTUR',
                grup: 'CB2G',
                lbut: '687123',
                sektorLbut: 'Industri Logam Dasar Besi & Baja',
                tw1: 'Transisi',
                tw2: 'Transisi',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Meningkat',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '29 Mar 2026', bakiDebet: 1520000000000, reviewer: 'Budi Santoso (CRR)', note: 'Kawasan industri baja dalam program transisi elektrifikasi dan PLTS atap tahap 1.' },
                    { q: 2, label: 'Triwulan 2', status: 'Transisi', date: '28 Jun 2026', bakiDebet: 1490000000000, reviewer: 'Budi Santoso (CRR)', note: 'Penerapan sistem daur ulang air industri & pengurangan intensitas karbon 18%.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '28 Sep 2026', bakiDebet: 1460000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Memenuhi ambang batas TSC kawasan industri hijau & sertifikasi ISO 14064.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '19 Nov 2026', bakiDebet: 1430000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Validasi akhir tahun selesai tanpa catatan temuan lingkungan.' }
                ],
                auditLogs: [
                    { timestamp: '19 Nov 2026, 13:10 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Validasi Akhir Tahun TW 4', delta: 'Intensitas Emisi: -22% YoY | Hasil: Hijau (Terverifikasi)' },
                    { timestamp: '28 Sep 2026, 16:40 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Upgrade Klasifikasi TW 3', delta: 'TSC: Ambang Transisi → Memenuhi TSC | Hasil: Transisi → Hijau' },
                    { timestamp: '28 Jun 2026, 10:05 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Review Progres Dekarbonisasi TW 2', delta: 'Emisi Tier: Tier 2 → Tier 1 | Hasil: Transisi' }
                ],
                facilities: [
                    { noRekening: '6137246801', akad: 'P01 - Musyarakah Sindikasi Kawasan', plafon: 1200000000000, bakiDebet: 980000000000, status: 'Hijau' },
                    { noRekening: '6137246802', akad: 'P02 - Ijarah Muntahiya Bittamlik', plafon: 550000000000, bakiDebet: 450000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '61900002',
                namaDebitur: 'WIDYA TIRTA SELARAS',
                grup: 'CB1G',
                lbut: '351002',
                sektorLbut: 'Pertanian Jagung',
                tw1: 'Hijau',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Stabil',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Hijau', date: '21 Mar 2026', bakiDebet: 640000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Pertanian berkelanjutan bersertifikat GAP & bebas pembukaan lahan gambut.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '22 Jun 2026', bakiDebet: 625000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Sistem irigasi presisi hemat air berjalan optimal di seluruh kebun mitra.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '23 Sep 2026', bakiDebet: 610000000000, reviewer: 'Rina Kartika (CRR)', note: 'Tidak ada perubahan profil risiko lingkungan maupun sosial.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '15 Nov 2026', bakiDebet: 595000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Klasifikasi Hijau konsisten sepanjang 4 triwulan tahun 2026.' }
                ],
                auditLogs: [
                    { timestamp: '15 Nov 2026, 11:05 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Konfirmasi Konsistensi TW 4', delta: 'DNSH: Memenuhi | Aspek Sosial: Memenuhi | Hasil: Tetap Hijau' },
                    { timestamp: '23 Sep 2026, 14:18 WIB', pic: 'Rina Kartika', role: 'CRR - Financing Risk', activity: 'Review Triwulan 3', delta: 'Status: Hijau → Hijau (Stabil)' },
                    { timestamp: '21 Mar 2026, 09:30 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Penetapan Klasifikasi Awal TW 1', delta: 'Sertifikasi Pertanian Berkelanjutan Valid | Hasil: Hijau' }
                ],
                facilities: [
                    { noRekening: '6190000201', akad: 'P02 - Musyarakah Mutanaqisah', plafon: 700000000000, bakiDebet: 595000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '65432101',
                namaDebitur: 'SAHUNG BRANTAS ENERGI',
                grup: 'CM1',
                lbut: '987321',
                sektorLbut: 'Ketenagalistrikan Lainnya',
                tw1: 'Transisi',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Meningkat',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '24 Mar 2026', bakiDebet: 890000000000, reviewer: 'Budi Santoso (CRR)', note: 'Pembangkit Minihidro (PLTM) menunggu penyelesaian audit keanekaragaman hayati sungai.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '20 Jun 2026', bakiDebet: 875000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Laporan biodiversitas & DNSH ekosistem air lulus verifikasi; naik menjadi Hijau.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '24 Sep 2026', bakiDebet: 860000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Produksi listrik EBT tersalur 100% ke jaringan PLN.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '16 Nov 2026', bakiDebet: 845000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Status Hijau terkonfirmasi penuh pada evaluasi akhir tahun.' }
                ],
                auditLogs: [
                    { timestamp: '16 Nov 2026, 15:10 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Evaluasi Berkala TW 4', delta: 'Pengurangan Emisi: 38.400 tCO2e | Hasil: Hijau' },
                    { timestamp: '20 Jun 2026, 14:55 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Upgrade Klasifikasi TW 2', delta: 'DNSH: Tidak Memenuhi → Memenuhi | Hasil: Kuning → Hijau' },
                    { timestamp: '24 Mar 2026, 10:00 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Penetapan Awal TW 1', delta: 'Menunggu Verifikasi DNSH Biodiversitas | Hasil: Transisi' }
                ],
                facilities: [
                    { noRekening: '6543210101', akad: 'P01 - Musyarakah Sindikasi EBT', plafon: 950000000000, bakiDebet: 845000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '72098765',
                namaDebitur: 'PT MEDCO POWER INDONESIA',
                grup: 'CM2',
                lbut: '729504',
                sektorLbut: 'Konstruksi Jalan Tol',
                tw1: 'Hijau',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Stabil',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Hijau', date: '20 Mar 2026', bakiDebet: 2450000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Portofolio infrastruktur energi bersih & koridor rendah emisi terverifikasi penuh.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '19 Jun 2026', bakiDebet: 2410000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Laporan Sustainability Report teraudit memenuhi standar GRI & TKBI.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '21 Sep 2026', bakiDebet: 2370000000000, reviewer: 'Budi Santoso (CRR)', note: 'Pemantauan berkala tanpa deviasi kriteria teknis.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '18 Nov 2026', bakiDebet: 2330000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Konsisten Hijau selama 4 triwulan berturut-turut.' }
                ],
                auditLogs: [
                    { timestamp: '18 Nov 2026, 10:30 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Konfirmasi Akhir Tahun TW 4', delta: 'Emisi Tier: Tier 1 | Hasil: Tetap Hijau (Stabil)' },
                    { timestamp: '21 Sep 2026, 09:45 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Monitoring Triwulan 3', delta: 'TSC & DNSH: Memenuhi | Hasil: Hijau' }
                ],
                facilities: [
                    { noRekening: '7209876501', akad: 'P01 - Musyarakah Mutanaqisah', plafon: 1800000000000, bakiDebet: 1580000000000, status: 'Hijau' },
                    { noRekening: '7209876502', akad: 'P01 - Wakalah bil Istitsmar', plafon: 900000000000, bakiDebet: 750000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '79988665',
                namaDebitur: 'BUMI MINERAL SULAWESI PT',
                grup: 'CM2',
                lbut: '854371',
                sektorLbut: 'Ketenagalistrikan Lainnya',
                tw1: 'Hijau',
                tw2: 'Transisi',
                tw3: 'Tidak Memenuhi Klasifikasi',
                tw4: 'Tidak Memenuhi Klasifikasi',
                tren: 'Menurun',
                emisiTier: 'Tier 3 (Estimasi Kalkulator Karbon)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Hijau', date: '26 Mar 2026', bakiDebet: 1340000000000, reviewer: 'Budi Santoso (CRR)', note: 'Awal tahun menggunakan bauran pasokan PLTA untuk fasilitas smelter rendah karbon.' },
                    { q: 2, label: 'Triwulan 2', status: 'Transisi', date: '29 Jun 2026', bakiDebet: 1320000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Penambahan unit pembangkit captive non-EBT menurunkan porsi energi bersih; turun ke Transisi.' },
                    { q: 3, label: 'Triwulan 3', status: 'Tidak Memenuhi Klasifikasi', date: '30 Sep 2026', bakiDebet: 1295000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Debitur tidak menyampaikan RMT dekarbonisasi hingga batas waktu TW 3; status turun ke TMK.' },
                    { q: 4, label: 'Triwulan 4', status: 'Tidak Memenuhi Klasifikasi', date: '19 Nov 2026', bakiDebet: 1270000000000, reviewer: 'Budi Santoso (CRR)', note: 'Menunggu persetujuan RMT baru untuk periode penilaian tahun 2027.' }
                ],
                auditLogs: [
                    { timestamp: '19 Nov 2026, 16:05 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Evaluasi Triwulan 4', delta: 'RMT: Belum Disetujui | Hasil: Tetap Tidak Memenuhi Klasifikasi' },
                    { timestamp: '30 Sep 2026, 17:15 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Downgrade Klasifikasi TW 3', delta: 'RMT: Melewati Tenggat | Hasil: Transisi (Kuning) → Tidak Memenuhi Klasifikasi' },
                    { timestamp: '29 Jun 2026, 14:40 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Downgrade Klasifikasi TW 2', delta: 'TSC Intensitas Emisi: Melebihi Ambang | Hasil: Hijau → Transisi (Kuning)' },
                    { timestamp: '26 Mar 2026, 10:10 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Penetapan Awal TW 1', delta: 'Klasifikasi Awal: Hijau' }
                ],
                facilities: [
                    { noRekening: '7998866501', akad: 'P01 - Musyarakah Sindikasi Smelter', plafon: 1500000000000, bakiDebet: 1270000000000, status: 'Tidak Memenuhi Klasifikasi' }
                ]
            },
            // Additional Rows (8 to 14) for rich pagination & group filter coverage
            {
                noCif: '81002341',
                namaDebitur: 'PT SURYA ENERGI NUSANTARA',
                grup: 'CF1',
                lbut: '351001',
                sektorLbut: 'Pembangkit Tenaga Listrik Surya',
                tw1: 'Hijau',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Stabil',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Hijau', date: '22 Mar 2026', bakiDebet: 920000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'PLTS Utilitas Skala Besar 100% energi terbarukan.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '21 Jun 2026', bakiDebet: 900000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Kinerja operasional sesuai kriteria TSC TKBI.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '22 Sep 2026', bakiDebet: 880000000000, reviewer: 'Rina Kartika (CRR)', note: 'Evaluasi berkala tanpa temuan.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '15 Nov 2026', bakiDebet: 860000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Status Hijau terverifikasi.' }
                ],
                auditLogs: [
                    { timestamp: '15 Nov 2026, 10:20 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Validasi Akhir TW 4', delta: 'Status: Hijau → Hijau (Stabil)' }
                ],
                facilities: [
                    { noRekening: '8100234101', akad: 'P02 - Musyarakah Mutanaqisah', plafon: 1000000000000, bakiDebet: 860000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '82004519',
                namaDebitur: 'CV AGRO MAKMUR SENTOSA',
                grup: 'SMG',
                lbut: '011310',
                sektorLbut: 'Hortikultura Sayuran Organik',
                tw1: 'Transisi',
                tw2: 'Transisi',
                tw3: 'Transisi',
                tw4: 'Hijau',
                tren: 'Meningkat',
                emisiTier: 'Tier 2 (Partial Scope)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '25 Mar 2026', bakiDebet: 45000000000, reviewer: 'Rina Kartika (CRR)', note: 'Konversi pupuk organik bertahap 50%.' },
                    { q: 2, label: 'Triwulan 2', status: 'Transisi', date: '25 Jun 2026', bakiDebet: 43000000000, reviewer: 'Rina Kartika (CRR)', note: 'Konversi pupuk organik mencapai 80%.' },
                    { q: 3, label: 'Triwulan 3', status: 'Transisi', date: '25 Sep 2026', bakiDebet: 41000000000, reviewer: 'Rina Kartika (CRR)', note: 'Proses sertifikasi organik nasional.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '16 Nov 2026', bakiDebet: 39000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Sertifikat organik terbit; upgrade klasifikasi ke Hijau.' }
                ],
                auditLogs: [
                    { timestamp: '16 Nov 2026, 14:15 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Upgrade Klasifikasi TW 4', delta: 'Sertifikasi Organik: Terbit | Hasil: Transisi → Hijau' }
                ],
                facilities: [
                    { noRekening: '8200451901', akad: 'P02 - Murabahah Modal Kerja', plafon: 50000000000, bakiDebet: 39000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '83006782',
                namaDebitur: 'PT LOGISTIK MARITIM NUSANTARA',
                grup: 'CB1G',
                lbut: '501110',
                sektorLbut: 'Angkutan Laut Dalam Negeri',
                tw1: 'Transisi',
                tw2: 'Transisi',
                tw3: 'Transisi',
                tw4: 'Transisi',
                tren: 'Stabil',
                emisiTier: 'Tier 2 (Partial Scope)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '27 Mar 2026', bakiDebet: 780000000000, reviewer: 'Budi Santoso (CRR)', note: 'Program penggunaan biodiesel B35 & retrofit efisiensi mesin kapal.' },
                    { q: 2, label: 'Triwulan 2', status: 'Transisi', date: '27 Jun 2026', bakiDebet: 760000000000, reviewer: 'Budi Santoso (CRR)', note: 'Target penurunan intensitas emisi armada sesuai jadwal RMT.' },
                    { q: 3, label: 'Triwulan 3', status: 'Transisi', date: '27 Sep 2026', bakiDebet: 740000000000, reviewer: 'Budi Santoso (CRR)', note: 'Pemantauan berkala menunjukkan kepatuhan jadwal transisi.' },
                    { q: 4, label: 'Triwulan 4', status: 'Transisi', date: '18 Nov 2026', bakiDebet: 720000000000, reviewer: 'Budi Santoso (CRR)', note: 'Status Transisi konsisten sesuai roadmap 2026–2028.' }
                ],
                auditLogs: [
                    { timestamp: '18 Nov 2026, 11:50 WIB', pic: 'Budi Santoso', role: 'CRR - Financing Risk', activity: 'Review Roadmap Transisi TW 4', delta: 'Kepatuhan RMT: On-Track | Hasil: Tetap Transisi' }
                ],
                facilities: [
                    { noRekening: '8300678201', akad: 'P02 - Ijarah Muntahiya Bittamlik', plafon: 850000000000, bakiDebet: 720000000000, status: 'Transisi' }
                ]
            },
            {
                noCif: '84008910',
                namaDebitur: 'PT TEKSTIL MODERN BANDUNG',
                grup: 'CB3G',
                lbut: '131210',
                sektorLbut: 'Industri Pertenunan Tekstil',
                tw1: 'Transisi',
                tw2: 'Tidak Memenuhi Klasifikasi',
                tw3: 'Tidak Memenuhi Klasifikasi',
                tw4: 'Tidak Memenuhi Klasifikasi',
                tren: 'Menurun',
                emisiTier: 'Tier 4 (Proxy Sektor)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '28 Mar 2026', bakiDebet: 310000000000, reviewer: 'Rina Kartika (CRR)', note: 'Komitmen perbaikan sistem pengolahan limbah cair tekstil.' },
                    { q: 2, label: 'Triwulan 2', status: 'Tidak Memenuhi Klasifikasi', date: '28 Jun 2026', bakiDebet: 300000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Temuan baku mutu limbah cair melebihi ambang DNSH; status turun ke TMK.' },
                    { q: 3, label: 'Triwulan 3', status: 'Tidak Memenuhi Klasifikasi', date: '28 Sep 2026', bakiDebet: 290000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Perbaikan instalasi IPAL masih berlangsung.' },
                    { q: 4, label: 'Triwulan 4', status: 'Tidak Memenuhi Klasifikasi', date: '17 Nov 2026', bakiDebet: 280000000000, reviewer: 'Rina Kartika (CRR)', note: 'Menunggu hasil uji laboratorium lingkungan terbaru.' }
                ],
                auditLogs: [
                    { timestamp: '28 Jun 2026, 15:20 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Downgrade Klasifikasi TW 2', delta: 'DNSH Limbah Cair: Memenuhi → Tidak Memenuhi | Hasil: Transisi → Tidak Memenuhi Klasifikasi' }
                ],
                facilities: [
                    { noRekening: '8400891001', akad: 'P02 - Murabahah Modal Kerja', plafon: 350000000000, bakiDebet: 280000000000, status: 'Tidak Memenuhi Klasifikasi' }
                ]
            },
            {
                noCif: '85001122',
                namaDebitur: 'PT KAWASAN INDUSTRI HIJAU BATAM',
                grup: 'CF1',
                lbut: '681300',
                sektorLbut: 'Pengelolaan Kawasan Industri',
                tw1: 'Transisi',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Meningkat',
                emisiTier: 'Tier 1 (Full Scope & Verified)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '23 Mar 2026', bakiDebet: 1120000000000, reviewer: 'Budi Santoso (CRR)', note: 'Integrasi microgrid PLTS kawasan mencapai 45%.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '23 Jun 2026', bakiDebet: 1100000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Sertifikasi Eco-Industrial Park terbit; naik menjadi Hijau.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '23 Sep 2026', bakiDebet: 1080000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Kinerja pengelolaan air & energi terbarukan optimal.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '18 Nov 2026', bakiDebet: 1060000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Status Hijau terkonfirmasi pada akhir tahun.' }
                ],
                auditLogs: [
                    { timestamp: '23 Jun 2026, 13:45 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Upgrade Klasifikasi TW 2', delta: 'Sertifikasi Eco-Industrial Park: Terbit | Hasil: Transisi → Hijau' }
                ],
                facilities: [
                    { noRekening: '8500112201', akad: 'P01 - Musyarakah Mutanaqisah', plafon: 1250000000000, bakiDebet: 1060000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '86003344',
                namaDebitur: 'PT PENGELOLAAN AIR BERSIH TIRTA',
                grup: 'CM1',
                lbut: '360010',
                sektorLbut: 'Penampungan & Penyaluran Air Bersih',
                tw1: 'Hijau',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Stabil',
                emisiTier: 'Tier 2 (Partial Scope)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Hijau', date: '21 Mar 2026', bakiDebet: 540000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Infrastruktur air bersih berkelanjutan dengan tingkat kehilangan air (NRW) < 18%.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '21 Jun 2026', bakiDebet: 525000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Evaluasi TW 2 mempertahankan status Hijau.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '21 Sep 2026', bakiDebet: 510000000000, reviewer: 'Budi Santoso (CRR)', note: 'Evaluasi TW 3 mempertahankan status Hijau.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '16 Nov 2026', bakiDebet: 495000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Konsisten Hijau sepanjang tahun 2026.' }
                ],
                auditLogs: [
                    { timestamp: '16 Nov 2026, 09:15 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Konfirmasi Status TW 4', delta: 'NRW: 16,8% (Memenuhi TSC) | Hasil: Tetap Hijau' }
                ],
                facilities: [
                    { noRekening: '8600334401', akad: 'P02 - Musyarakah Mutanaqisah', plafon: 600000000000, bakiDebet: 495000000000, status: 'Hijau' }
                ]
            },
            {
                noCif: '87005566',
                namaDebitur: 'PT DAUR ULANG PLASTIK INDONESIA',
                grup: 'SMG',
                lbut: '383020',
                sektorLbut: 'Pemulihan Material Barang Bukan Logam',
                tw1: 'Transisi',
                tw2: 'Hijau',
                tw3: 'Hijau',
                tw4: 'Hijau',
                tren: 'Meningkat',
                emisiTier: 'Tier 2 (Partial Scope)',
                quarterlyDetails: [
                    { q: 1, label: 'Triwulan 1', status: 'Transisi', date: '24 Mar 2026', bakiDebet: 88000000000, reviewer: 'Rina Kartika (CRR)', note: 'Peningkatan kapasitas lini daur ulang rPET food-grade.' },
                    { q: 2, label: 'Triwulan 2', status: 'Hijau', date: '24 Jun 2026', bakiDebet: 85000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Lini daur ulang beroperasi penuh; upgrade menjadi Hijau.' },
                    { q: 3, label: 'Triwulan 3', status: 'Hijau', date: '24 Sep 2026', bakiDebet: 82000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Ekonomi sirkular terverifikasi tanpa temuan.' },
                    { q: 4, label: 'Triwulan 4', status: 'Hijau', date: '18 Nov 2026', bakiDebet: 79000000000, reviewer: 'Anisa Rahma (ESG Admin)', note: 'Status Hijau terkonfirmasi penuh.' }
                ],
                auditLogs: [
                    { timestamp: '24 Jun 2026, 11:30 WIB', pic: 'Anisa Rahma', role: 'ESG - Admin', activity: 'Upgrade Klasifikasi TW 2', delta: 'Ekonomi Sirkular: Memenuhi TSC | Hasil: Transisi → Hijau' }
                ],
                facilities: [
                    { noRekening: '8700556601', akad: 'P02 - Murabahah Investasi Mesin', plafon: 100000000000, bakiDebet: 79000000000, status: 'Hijau' }
                ]
            }
        ];

        // -------------------------------------------------------------------------
        // 2. APPLICATION STATE
        // -------------------------------------------------------------------------
        let currentPage = 1;
        let entriesPerPage = 7;
        let selectedDebtorIndex = 0;
        let selectedQuarterNum = 4;
        let activeDrawerTab = 'AUDIT';
        const SIMULATED_TOTAL_RECORDS = 12345;
        const SIMULATED_MAX_PAGE = 100;

        // -------------------------------------------------------------------------
        // 3. FORMATTING & BADGE HELPERS
        // -------------------------------------------------------------------------
        function formatIDR(amount) {
            return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
        }

        function getStatusPillHTML(status, quarterNum = null, debtorFilteredIndex = null) {
            let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200/80';
            let dotStyle = 'bg-slate-500';
            let labelText = status;

            if (status === 'Hijau') {
                badgeStyle = 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200/80';
                dotStyle = 'bg-emerald-600';
            } else if (status === 'Transisi') {
                badgeStyle = 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200/80';
                dotStyle = 'bg-amber-500';
            } else {
                labelText = status === '-' ? 'Belum ada penilaian' : 'Tidak Memenuhi Klasifikasi';
            }

            const clickAttr = (quarterNum !== null && debtorFilteredIndex !== null)
                ? `onclick="event.stopPropagation(); openDetailDrawer(${debtorFilteredIndex}, ${quarterNum})" title="Klik untuk melihat rincian Triwulan ${quarterNum}"`
                : '';

            const tag = clickAttr ? 'button' : 'span';
            return `
                <${tag} ${clickAttr ? 'type="button"' : ''} ${clickAttr} class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${badgeStyle}">
                  <span class="w-1.5 h-1.5 rounded-full shrink-0 ${dotStyle}"></span>
                  <span>${labelText}</span>
                </${tag}>
            `;
        }

        function getTrendBadgeHTML(tren, isLarge = false) {
            const sizeCls = isLarge ? 'px-3 py-1 text-xs sm:text-sm' : 'px-2.5 py-1 text-[11px] sm:text-xs';
            if (tren === 'Meningkat') {
                return `
                  <span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-extrabold ${sizeCls}">
                    <svg class="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                    </svg>
                    <span>Meningkat</span>
                  </span>
                `;
            }
            if (tren === 'Menurun') {
                return `
                  <span class="inline-flex items-center gap-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-extrabold ${sizeCls}">
                    <svg class="w-3.5 h-3.5 text-rose-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 014.306 6.43l.776 2.898m0 0l3.182-5.511m-3.182 5.51l-5.511-3.181" />
                    </svg>
                    <span>Menurun</span>
                  </span>
                `;
            }
            return `
                <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300 font-bold ${sizeCls}">
                  <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12h15" />
                  </svg>
                  <span>Stabil</span>
                </span>
            `;
        }

        // -------------------------------------------------------------------------
        // 4. FILTERING & TABLE RENDERING
        // -------------------------------------------------------------------------
        function getFilteredDebtors() {
            const search = document.getElementById('riwayatSearchInput').value.trim().toLowerCase();
            const groupVal = document.getElementById('groupFilter').value;
            const statusVal = document.getElementById('statusFilter').value;
            const twTrendVal = document.getElementById('triwulanTrendFilter').value;

            return historyDebtors.filter(d => {
                if (groupVal !== 'ALL' && d.grup !== groupVal) return false;
                if (statusVal !== 'ALL' && d.tw4 !== statusVal) return false;

                if (twTrendVal === 'CHANGED_ONLY' && d.tren === 'Stabil') return false;
                if (twTrendVal === 'TREND_UP' && d.tren !== 'Meningkat') return false;
                if (twTrendVal === 'TREND_DOWN' && d.tren !== 'Menurun') return false;

                if (search) {
                    const blob = `${d.noCif} ${d.namaDebitur} ${d.grup} ${d.lbut} ${d.sektorLbut} ${d.tw1} ${d.tw2} ${d.tw3} ${d.tw4} ${d.tren}`.toLowerCase();
                    if (!blob.includes(search)) return false;
                }
                return true;
            });
        }

        function updateQuarterFocusHighlights() {
            const twTrendVal = document.getElementById('triwulanTrendFilter').value;
            const focusMap = {
                FOCUS_TW1: 'thTw1',
                FOCUS_TW2: 'thTw2',
                FOCUS_TW3: 'thTw3',
                FOCUS_TW4: 'thTw4'
            };

            ['thTw1', 'thTw2', 'thTw3', 'thTw4'].forEach(id => {
                const el = document.getElementById(id);
                if (focusMap[twTrendVal] === id) {
                    el.classList.add('bg-teal-100', 'text-[#006072]');
                    el.classList.remove('bg-slate-100');
                } else {
                    el.classList.remove('bg-teal-100', 'text-[#006072]');
                    el.classList.add('bg-slate-100');
                }
            });
        }

        function updateActiveFilterBanner() {
            const search = document.getElementById('riwayatSearchInput').value.trim();
            const groupVal = document.getElementById('groupFilter').value;
            const statusVal = document.getElementById('statusFilter').value;
            const twTrendVal = document.getElementById('triwulanTrendFilter').value;

            const activeParts = [];
            if (groupVal !== 'ALL') activeParts.push(`Group: ${groupVal}`);
            if (statusVal !== 'ALL') activeParts.push(`Status TW 4: ${statusVal}`);
            if (twTrendVal !== 'ALL') {
                const labelMap = {
                    FOCUS_TW1: 'Fokus Triwulan 1',
                    FOCUS_TW2: 'Fokus Triwulan 2',
                    FOCUS_TW3: 'Fokus Triwulan 3',
                    FOCUS_TW4: 'Fokus Triwulan 4',
                    CHANGED_ONLY: 'Hanya yang Berubah (Meningkat / Menurun)',
                    TREND_UP: 'Tren Meningkat (Upgrade)',
                    TREND_DOWN: 'Tren Menurun (Downgrade)'
                };
                activeParts.push(labelMap[twTrendVal] || twTrendVal);
            }
            if (search) activeParts.push(`Kata kunci: "${search}"`);

            const banner = document.getElementById('activeFilterBar');
            if (activeParts.length > 0) {
                document.getElementById('activeFilterSummaryText').textContent = `Filter Aktif: ${activeParts.join('  •  ')}`;
                banner.classList.remove('hidden');
            } else {
                banner.classList.add('hidden');
            }
        }

        function renderRiwayatTable() {
            updateQuarterFocusHighlights();
            updateActiveFilterBanner();

            const filtered = getFilteredDebtors();
            const tbody = document.getElementById('riwayatTableBody');
            const twTrendVal = document.getElementById('triwulanTrendFilter').value;

            const isUnfiltered = false;

            if (filtered.length === 0) {
                tbody.innerHTML = `
                  <tr>
                    <td colspan="11" class="py-12 px-4 text-center text-slate-500 font-medium">
                      Tidak ditemukan data riwayat debitur yang sesuai dengan filter atau pencarian saat ini.
                    </td>
                  </tr>
                `;
                document.getElementById('tableShowingText').innerHTML = `Show <strong>0</strong> to <strong>0</strong> of <strong>0</strong> entries`;
                renderPagination();
                return;
            }

            let pageRows = [];
            if (isUnfiltered) {
                const startIndex = ((currentPage - 1) * entriesPerPage) % filtered.length;
                for (let i = 0; i < entriesPerPage; i++) {
                    const item = filtered[(startIndex + i) % filtered.length];
                    const pageOffset = Math.floor(((currentPage - 1) * entriesPerPage + i) / filtered.length);
                    const displayCif = pageOffset === 0
                        ? item.noCif
                        : String(Number(item.noCif) + pageOffset * 100);
                    pageRows.push({
                        ...item,
                        displayCif,
                        filteredIdx: (startIndex + i) % filtered.length
                    });
                }

                const fromNum = (currentPage - 1) * entriesPerPage + 1;
                const toNum = Math.min(SIMULATED_TOTAL_RECORDS, currentPage * entriesPerPage);
                document.getElementById('tableShowingText').innerHTML =
                    `Show <strong class="text-slate-900">${fromNum.toLocaleString('id-ID')}</strong> to <strong class="text-slate-900">${toNum.toLocaleString('id-ID')}</strong> of <strong class="text-slate-900">${SIMULATED_TOTAL_RECORDS.toLocaleString('id-ID')}</strong> entries`;
            } else {
                const totalFiltered = filtered.length;
                const maxFilteredPage = Math.max(1, Math.ceil(totalFiltered / entriesPerPage));
                if (currentPage > maxFilteredPage) currentPage = 1;
                const sliceStart = (currentPage - 1) * entriesPerPage;
                const sliceEnd = Math.min(totalFiltered, sliceStart + entriesPerPage);
                pageRows = filtered.slice(sliceStart, sliceEnd).map((item, idx) => ({
                    ...item,
                    displayCif: item.noCif,
                    filteredIdx: sliceStart + idx
                }));

                document.getElementById('tableShowingText').innerHTML =
                    `Show <strong class="text-slate-900">${sliceStart + 1}</strong> to <strong class="text-slate-900">${sliceEnd}</strong> of <strong class="text-slate-900">${totalFiltered}</strong> filtered entries`;
            }

            const focusCol = {
                FOCUS_TW1: 1,
                FOCUS_TW2: 2,
                FOCUS_TW3: 3,
                FOCUS_TW4: 4
            }[twTrendVal] || 0;

            tbody.innerHTML = pageRows.map((row, idx) => {
                const zebraBg = idx % 2 === 1 ? 'bg-slate-50/80' : 'bg-white';
                const stickyBg = idx % 2 === 1 ? 'bg-slate-50' : 'bg-white';

                return `
                  <tr onclick="openDetailDrawer(${row.filteredIdx}, 4)" class="group ${zebraBg} hover:bg-teal-50/70 cursor-pointer transition-colors">
                    <!-- Sticky Left Column 1: Aksi (Log / Detail) -->
                    <td class="sticky left-0 z-10 ${stickyBg} group-hover:bg-teal-50 py-3 px-3.5 text-center transition-colors">
                      <button type="button" onclick="event.stopPropagation(); openDetailDrawer(${row.filteredIdx}, 4)" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#006072] hover:bg-[#004856] text-white text-xs font-bold shadow-2xs transition-all">
                        <svg class="w-3.5 h-3.5 text-[#F59E0B]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Log / Detail</span>
                      </button>
                    </td>

                    <!-- Sticky Left Column 2: NO CIF -->
                    <td class="sticky left-28 z-10 ${stickyBg} group-hover:bg-teal-50 py-3 px-3.5 font-mono font-bold text-[#006072] group-hover:underline sticky-col-shadow md:shadow-none transition-colors">
                      ${row.displayCif}
                    </td>

                    <!-- Sticky Left Column 3 (md+): Nama Debitur -->
                    <td class="md:sticky md:left-56 md:z-10 ${stickyBg} group-hover:bg-teal-50 py-3 px-4 font-bold text-slate-900 md:sticky-col-shadow transition-colors">
                      ${row.namaDebitur}
                    </td>

                    <!-- Grup -->
                    <td class="py-3 px-3.5 text-center">
                      <span class="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-300 font-mono text-xs font-extrabold text-slate-800">
                        ${row.grup}
                      </span>
                    </td>

                    <!-- LBUT -->
                    <td class="py-3 px-3.5 text-center font-mono font-semibold text-slate-700">
                      ${row.lbut}
                    </td>

                    <!-- Sektor LBUT -->
                    <td class="py-3 px-4 text-slate-700 font-medium">
                      ${row.sektorLbut}
                    </td>

                    <!-- Triwulan 1 -->
                    <td class="py-3 px-4 text-center ${focusCol === 1 ? 'bg-teal-50/90' : ''}">
                      ${getStatusPillHTML(row.tw1, 1, row.filteredIdx)}
                    </td>

                    <!-- Triwulan 2 -->
                    <td class="py-3 px-4 text-center ${focusCol === 2 ? 'bg-teal-50/90' : ''}">
                      ${getStatusPillHTML(row.tw2, 2, row.filteredIdx)}
                    </td>

                    <!-- Triwulan 3 -->
                    <td class="py-3 px-4 text-center ${focusCol === 3 ? 'bg-teal-50/90' : ''}">
                      ${getStatusPillHTML(row.tw3, 3, row.filteredIdx)}
                    </td>

                    <!-- Triwulan 4 -->
                    <td class="py-3 px-4 text-center ${focusCol === 4 ? 'bg-teal-50/90' : ''}">
                      ${getStatusPillHTML(row.tw4, 4, row.filteredIdx)}
                    </td>

                    <!-- Tren Klasifikasi -->
                    <td class="py-3 px-4 text-center">
                      ${getTrendBadgeHTML(row.tren, false)}
                    </td>
                  </tr>
                `;
            }).join('');

            renderPagination();
        }

        function renderPagination() {
            const container = document.getElementById('paginationControls');
            const twTrendVal = document.getElementById('triwulanTrendFilter').value;
            const isUnfiltered = false;

            const maxPage = isUnfiltered
                ? SIMULATED_MAX_PAGE
                : Math.max(1, Math.ceil(getFilteredDebtors().length / entriesPerPage));

            let pages = [];
            if (maxPage <= 7) {
                for (let p = 1; p <= maxPage; p++) pages.push(p);
            } else if (currentPage <= 5) {
                pages = [1, 2, 3, 4, 5, '...', maxPage];
            } else if (currentPage >= maxPage - 4) {
                pages = [1, '...', maxPage - 4, maxPage - 3, maxPage - 2, maxPage - 1, maxPage];
            } else {
                pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', maxPage];
            }

            const prevDisabled = currentPage === 1 ? 'opacity-50 pointer-events-none' : 'hover:bg-[#008C7D]';
            const nextDisabled = currentPage === maxPage ? 'opacity-50 pointer-events-none' : 'hover:bg-[#008C7D]';

            let html = `
                <button onclick="goToPage(${currentPage - 1})" class="px-3.5 py-1.5 rounded-full bg-[#00A896] text-white text-xs font-bold shadow-2xs transition-colors ${prevDisabled}">
                  Previous
                </button>
            `;

            pages.forEach(p => {
                if (p === '...') {
                    html += `<span class="px-2 py-1 text-xs font-bold text-slate-500">......</span>`;
                } else {
                    const isActive = p === currentPage;
                    const btnClass = isActive
                        ? 'bg-[#006072] text-white font-extrabold ring-2 ring-[#006072]/30'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 font-semibold';
                    html += `
                        <button onclick="goToPage(${p})" class="w-8 h-8 rounded-full text-xs flex items-center justify-center transition-all ${btnClass}">
                          ${p}
                        </button>
                    `;
                }
            });

            html += `
                <button onclick="goToPage(${currentPage + 1})" class="px-3.5 py-1.5 rounded-full bg-[#00A896] text-white text-xs font-bold shadow-2xs transition-colors ${nextDisabled}">
                  Next
                </button>
            `;

            container.innerHTML = html;
        }

        function goToPage(page) {
            if (page < 1 || page > SIMULATED_MAX_PAGE) return;
            currentPage = page;
            renderRiwayatTable();
            showToast(`Menampilkan halaman ${currentPage} dari riwayat triwulanan TKBI.`, 'info');
        }

        function handleEntriesChange() {
            entriesPerPage = Number(document.getElementById('entriesPerPage').value);
            currentPage = 1;
            renderRiwayatTable();
        }

        function handleFilterChange() {
            currentPage = 1;
            renderRiwayatTable();
        }

        function applyQuickStatusFilter(status) {
            document.getElementById('statusFilter').value = status;
            currentPage = 1;
            renderRiwayatTable();
            showToast(`Menyaring debitur dengan Status Terakhir TW 4: ${status}.`, 'info');
        }

        function applyQuickTrendFilter(trendType) {
            const val = trendType === 'Meningkat' ? 'TREND_UP' : 'TREND_DOWN';
            document.getElementById('triwulanTrendFilter').value = val;
            currentPage = 1;
            renderRiwayatTable();
            const label = trendType === 'Meningkat' ? 'Meningkat / Upgrade (Transisi → Hijau)' : 'Menurun / Downgrade (Hijau → Transisi/TMK)';
            showToast(`Filter tren diterapkan: ${label}.`, 'info');
        }

        function resetAllFilters() {
            document.getElementById('riwayatSearchInput').value = '';
            document.getElementById('groupFilter').value = 'ALL';
            document.getElementById('statusFilter').value = 'ALL';
            document.getElementById('triwulanTrendFilter').value = 'ALL';
            currentPage = 1;
            renderRiwayatTable();
            showToast('Seluruh filter riwayat telah direset.', 'info');
        }

        // -------------------------------------------------------------------------
        // 5. DETAIL RIWAYAT & AUDIT TRAIL SLIDE-OVER DRAWER
        // -------------------------------------------------------------------------
        function openDetailDrawer(filteredIdx, quarterNum = 4) {
            const filtered = getFilteredDebtors();
            if (!filtered.length) return;

            selectedDebtorIndex = Math.max(0, Math.min(filtered.length - 1, filteredIdx));
            selectedQuarterNum = quarterNum;

            renderDetailDrawer();

            document.getElementById('detailDrawerOverlay').classList.remove('hidden');
            document.getElementById('detailDrawer').classList.remove('translate-x-full');
            document.body.classList.add('overflow-hidden');
        }

        function closeDetailDrawer() {
            document.getElementById('detailDrawer').classList.add('translate-x-full');
            document.getElementById('detailDrawerOverlay').classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }

        function navigateDrawerDebtor(delta) {
            const filtered = getFilteredDebtors();
            const nextIdx = selectedDebtorIndex + delta;
            if (nextIdx >= 0 && nextIdx < filtered.length) {
                selectedDebtorIndex = nextIdx;
                renderDetailDrawer();
            }
        }

        function selectDrawerQuarter(qNum) {
            selectedQuarterNum = qNum;
            renderDetailDrawer();
        }

        function switchDrawerTab(tabName) {
            activeDrawerTab = tabName;
            const btnAudit = document.getElementById('tabBtnAudit');
            const btnFac = document.getElementById('tabBtnFacilities');
            const contentAudit = document.getElementById('tabContentAudit');
            const contentFac = document.getElementById('tabContentFacilities');

            if (tabName === 'AUDIT') {
                btnAudit.className = 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold bg-white text-[#006072] border-t border-x border-slate-200 -mb-px transition-all';
                btnFac.className = 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-all';
                contentAudit.classList.remove('hidden');
                contentFac.classList.add('hidden');
            } else {
                btnFac.className = 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold bg-white text-[#006072] border-t border-x border-slate-200 -mb-px transition-all';
                btnAudit.className = 'px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-all';
                contentFac.classList.remove('hidden');
                contentAudit.classList.add('hidden');
            }
        }

        function formatDeltaHTML(deltaStr) {
            return deltaStr
                .split('|')
                .map(segment => {
                    const trimmed = segment.trim();
                    const highlighted = trimmed
                        .replace(/→/g, '<span class="mx-1 font-extrabold text-[#006072]">→</span>')
                        .replace(/\bHijau\b/g, '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Hijau</span>')
                        .replace(/\bTransisi\b/g, '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Transisi</span>')
                        .replace(/Tidak Memenuhi Klasifikasi/g, '<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 font-bold">Tidak Memenuhi Klasifikasi</span>');
                    return `<div class="py-0.5">${highlighted}</div>`;
                })
                .join('');
        }

        function renderDetailDrawer() {
            const filtered = getFilteredDebtors();
            const d = filtered[selectedDebtorIndex] || historyDebtors[0];

            document.getElementById('drawerPrevBtn').disabled = selectedDebtorIndex <= 0;
            document.getElementById('drawerNextBtn').disabled = selectedDebtorIndex >= filtered.length - 1;
            document.getElementById('drawerIndexBadge').textContent = `CIF ${selectedDebtorIndex + 1} dari ${filtered.length}`;

            document.getElementById('drawerNamaDebitur').textContent = d.namaDebitur;
            document.getElementById('drawerNoCif').textContent = d.noCif;
            document.getElementById('drawerGrup').textContent = d.grup;
            document.getElementById('drawerLbut').textContent = d.lbut;
            document.getElementById('drawerSektorLbut').textContent = d.sektorLbut;
            document.getElementById('drawerTrendBadge').innerHTML = getTrendBadgeHTML(d.tren, true);
            document.getElementById('drawerEmisiTier').textContent = d.emisiTier;
            document.getElementById('drawerFacilityCount').textContent = `${d.facilities.length} Nomor Rekening / LD`;

            const stepperGrid = document.getElementById('quarterlyStepperGrid');
            stepperGrid.innerHTML = d.quarterlyDetails.map(qItem => {
                const isSelected = qItem.q === selectedQuarterNum;
                const cardBorder = isSelected
                    ? 'border-2 border-[#006072] bg-teal-50/40 shadow-sm ring-2 ring-[#006072]/15'
                    : 'border border-slate-200 bg-white hover:border-slate-300';

                return `
                  <button type="button" onclick="selectDrawerQuarter(${qItem.q})" aria-pressed="${isSelected}" class="tkbi-quarter-card p-3.5 rounded-2xl text-left transition-all flex flex-col justify-between ${cardBorder}">
                    <div class="flex items-center justify-between w-full mb-2">
                      <span class="font-display text-xs font-extrabold uppercase tracking-wider ${isSelected ? 'text-[#006072]' : 'text-slate-600'}">
                        ${qItem.label}
                      </span>
                      <span class="text-[10px] font-semibold text-slate-400">${qItem.date}</span>
                    </div>
                    <div class="my-1">
                      ${getStatusPillHTML(qItem.status)}
                    </div>
                    <div class="mt-2 pt-2 border-t border-slate-100 w-full flex items-center justify-between text-[11px]">
                      <span class="text-slate-500">Baki Debet:</span>
                      <span class="font-mono font-bold text-slate-800">${formatIDR(qItem.bakiDebet)}</span>
                    </div>
                  </button>
                `;
            }).join('');

            const activeQ = d.quarterlyDetails.find(item => item.q === selectedQuarterNum) || d.quarterlyDetails[3];
            document.getElementById('selectedQuarterDetailBox').innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-1 rounded-lg bg-[#006072] text-white font-display text-xs font-extrabold">${activeQ.label} &bull; 2026</span>
                    ${getStatusPillHTML(activeQ.status)}
                  </div>
                  <span class="text-xs text-slate-500">Tanggal Penetapan: <strong class="text-slate-800">${activeQ.date}</strong></span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs">
                  <div>
                    <span class="block text-slate-400 font-semibold uppercase text-[10px]">Total Baki Debet CIF (${activeQ.label})</span>
                    <span class="font-mono font-extrabold text-sm text-slate-900 mt-0.5 block">${formatIDR(activeQ.bakiDebet)}</span>
                  </div>
                  <div>
                    <span class="block text-slate-400 font-semibold uppercase text-[10px]">Reviewer / Approver Terakhir</span>
                    <span class="font-bold text-slate-800 mt-0.5 block">${activeQ.reviewer}</span>
                  </div>
                  <div>
                    <span class="block text-slate-400 font-semibold uppercase text-[10px]">Catatan Evaluasi &amp; Kriteria</span>
                    <p class="text-slate-700 leading-relaxed mt-0.5">${activeQ.note}</p>
                  </div>
                </div>
            `;

            document.getElementById('auditTrailTableBody').innerHTML = d.auditLogs.map((log, i) => `
                <tr class="${i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'} hover:bg-teal-50/40">
                  <td class="py-3 px-4 whitespace-nowrap font-mono text-[11px] font-semibold text-slate-600 align-top">
                    ${log.timestamp}
                  </td>
                  <td class="py-3 px-4 whitespace-nowrap align-top">
                    <p class="font-bold text-slate-900">${log.pic}</p>
                    <span class="inline-block mt-0.5 px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold text-[10px]">${log.role}</span>
                  </td>
                  <td class="py-3 px-4 whitespace-nowrap font-bold text-[#006072] align-top">
                    ${log.activity}
                  </td>
                  <td class="py-3 px-4 text-slate-700 leading-relaxed align-top">
                    ${formatDeltaHTML(log.delta)}
                  </td>
                </tr>
            `).join('');

            document.getElementById('linkedFacilitiesTableBody').innerHTML = d.facilities.map((fac, i) => `
                <tr class="${i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}">
                  <td class="py-3 px-4 font-mono font-bold text-[#006072]">${fac.noRekening}</td>
                  <td class="py-3 px-4 font-medium text-slate-800">${fac.akad}</td>
                  <td class="py-3 px-4 text-right font-mono text-slate-700">${formatIDR(fac.plafon)}</td>
                  <td class="py-3 px-4 text-right font-mono font-bold text-slate-900">${formatIDR(fac.bakiDebet)}</td>
                  <td class="py-3 px-4 text-center">${getStatusPillHTML(fac.status)}</td>
                </tr>
            `).join('');
        }

        // -------------------------------------------------------------------------
        // 6. INTERACTIVE CONTROLS, MODALS & TOAST NOTIFICATIONS
        // -------------------------------------------------------------------------
        function toggleSidebar() {
            const sidebar = document.getElementById('sidebar');
            const backdrop = document.getElementById('mobileBackdrop');
            sidebar.classList.toggle('-translate-x-full');
            backdrop.classList.toggle('hidden');
        }

        function toggleNotificationDropdown() {
            const accountDropdown = document.getElementById('accountDropdown');
            const accountBtn = document.getElementById('accountMenuBtn');
            const accountChevron = document.getElementById('accountChevronIcon');
            if (accountDropdown) accountDropdown.classList.add('hidden');
            if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
            if (accountChevron) accountChevron.classList.remove('rotate-180');

            document.getElementById('notifDropdown').classList.toggle('hidden');
        }

        function toggleExportDropdown() {
            document.getElementById('exportDropdownMenu').classList.toggle('hidden');
        }

        function triggerExport(formatLabel) {
            document.getElementById('exportDropdownMenu').classList.add('hidden');
            const year = document.getElementById('yearSelect').value;
            showToast(`Mengunduh ${formatLabel} untuk Tahun Pelaporan ${year}...`, 'success');
        }

        function downloadCifAuditReport() {
            const filtered = getFilteredDebtors();
            const d = filtered[selectedDebtorIndex] || historyDebtors[0];
            showToast(`Mengunduh Log Audit Trail lengkap: ${d.namaDebitur} (CIF ${d.noCif}).pdf`, 'success');
        }

        function handleYearChange() {
            const year = document.getElementById('yearSelect').value;
            document.getElementById('kpiYearLabel').textContent = year;
            showToast(`Menampilkan riwayat assessment tahun buku ${year}.`, 'info');
        }

        function openGuideModal() {
            document.getElementById('guideModal').classList.remove('hidden');
        }

        function closeGuideModal() {
            document.getElementById('guideModal').classList.add('hidden');
        }

        // Smooth Top-Right Toast Notification (Zero alert() / confirm())
        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            if (!container) return;
            const toast = document.createElement('div');

            const borderCls = type === 'success' ? 'border-emerald-600' : 'border-[#006072]';
            const iconCls = type === 'success' ? 'text-emerald-600' : 'text-[#006072]';
            const badgeBg = type === 'success' ? 'bg-emerald-50' : 'bg-teal-50';

            toast.className = `pointer-events-auto bg-white border border-slate-200 border-l-4 ${borderCls} rounded-xl shadow-xl p-3.5 text-xs text-slate-800 flex items-start gap-3 transform transition-all duration-300 -translate-y-2 opacity-0`;
            toast.innerHTML = `
                <div class="p-1.5 rounded-lg ${badgeBg} ${iconCls} shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="flex-1 leading-relaxed font-semibold text-slate-800">${message}</div>
            `;

            container.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.remove('-translate-y-2', 'opacity-0');
            });

            setTimeout(() => {
                toast.classList.add('opacity-0', '-translate-y-2');
                setTimeout(() => toast.remove(), 300);
            }, 3600);
        }

        // Close open dropdowns when clicking outside & Escape key for drawer/modal
        document.addEventListener('click', function (e) {
            const notifDropdown = document.getElementById('notifDropdown');
            const bellBtn = e.target.closest('button[aria-label="Notifikasi"]');
            if (notifDropdown && !notifDropdown.contains(e.target) && !bellBtn) {
                notifDropdown.classList.add('hidden');
            }

            const accountWrapper = document.getElementById('accountMenuWrapper');
            const accountDropdown = document.getElementById('accountDropdown');
            const accountBtn = document.getElementById('accountMenuBtn');
            const accountChevron = document.getElementById('accountChevronIcon');
            if (accountWrapper && !accountWrapper.contains(e.target)) {
                if (accountDropdown) accountDropdown.classList.add('hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');
            }

            const exportMenu = document.getElementById('exportDropdownMenu');
            if (exportMenu && !e.target.closest('#exportDropdownMenu') && !e.target.closest('button[onclick="toggleExportDropdown()"]')) {
                exportMenu.classList.add('hidden');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeDetailDrawer();
                closeGuideModal();
                const notifDropdown = document.getElementById('notifDropdown');
                if (notifDropdown) notifDropdown.classList.add('hidden');
                const accountDropdown = document.getElementById('accountDropdown');
                const accountBtn = document.getElementById('accountMenuBtn');
                const accountChevron = document.getElementById('accountChevronIcon');
                if (accountDropdown) accountDropdown.classList.add('hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');
            }
        });

        // Initialize Session & Table
        function initRiwayatApp() {
            initRiskSession();
            renderRiwayatTable();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initRiwayatApp);
        } else {
            initRiwayatApp();
        }
