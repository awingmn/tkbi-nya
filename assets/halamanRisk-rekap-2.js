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
        // 1. MASTER DATASET (41 OFFICIAL SLIK D01 & TKBI REPORTING ATTRIBUTES)
        // -------------------------------------------------------------------------
        const debtorsData = [
            {
                flagDetail: 'D01',
                nomorRekening: '5000080500',
                namaDebitur: 'PT Bangsa Bunga',
                idDebitur: '057',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20240315',
                tanggalJatuhTempo: '20310315',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah Mutanaqisah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '35.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '1-Ekspor',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '01111-PERTANIAN JAGUNG & PERKEBUNAN BERKELANJUTAN',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0391-Kab. Bogor',
                nilaiKontrak: 1800000000000,
                sukuBungaImbalan: '8.75',
                kualitas: '1-Lancar',
                plafon: 1800000000000,
                bakiDebet: 1450000000000,
                realisasiBulanBerjalan: 120000000000,
                pendapatanBungaImbalan: 10572916667,
                jumlah: 1460572916667,
                nilaiAgunanKredit: 1950000000000,
                nilaiAgunanKelonggaranTarik: 350000000000,
                emisiCakupan1: 4250.50,
                emisiCakupan2: 1890.25,
                emisiCakupan3: 3120.00,
                jumlahPenguranganEmisi: 1450.00,
                totalEmisi: 9260.75,
                kualitasDataEmisi: '1-Tier 1',
                totalEmisiPembiayaanRekening: 2778.23,
                verifikatorEmisi: '1-Ya (PT Sucofindo)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '5000081200',
                namaDebitur: 'PT Tambang Mineral Sejahtera',
                idDebitur: '058',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20230110',
                tanggalJatuhTempo: '20300110',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '03-Mudharabah',
                metodeBagiHasil: '02-Revenue Sharing',
                persentaseNisbah: '30.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '1-Ekspor',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '07295-PERTAMBANGAN BIJIH NIKEL & SMELTER',
                klasifikasiTkbi: 'Transisi',
                klasifikasiTkbiDetail: '2-Transisi',
                lokasiPenggunaan: '2803-Kab. Morowali',
                nilaiKontrak: 3200000000000,
                sukuBungaImbalan: '9.25',
                kualitas: '1-Lancar',
                plafon: 3200000000000,
                bakiDebet: 2780000000000,
                realisasiBulanBerjalan: 0,
                pendapatanBungaImbalan: 21429166667,
                jumlah: 2801429166667,
                nilaiAgunanKredit: 3400000000000,
                nilaiAgunanKelonggaranTarik: 420000000000,
                emisiCakupan1: 48200.00,
                emisiCakupan2: 19450.80,
                emisiCakupan3: 12300.00,
                jumlahPenguranganEmisi: 6200.00,
                totalEmisi: 79950.80,
                kualitasDataEmisi: '2-Tier 2',
                totalEmisiPembiayaanRekening: 17924.97,
                verifikatorEmisi: '1-Ya (Bureau Veritas Indonesia)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '6123456700',
                namaDebitur: 'CV Sumber Bencana',
                idDebitur: '059',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20240622',
                tanggalJatuhTempo: '20280622',
                kategoriUsaha: 'UM-Debitur Usaha Mikro, Kecil, dan Menengah – Menengah',
                kategoriPortofolio: '36-Tagihan Kepada Usaha Mikro, Kecil, dan Menengah',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '01-Murabahah',
                metodeBagiHasil: '00-Non Bagi Hasil',
                persentaseNisbah: '0.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '1-Modal Kerja',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '08101-PENGGALIAN BATU HIAS & BATU BANGUNAN',
                klasifikasiTkbi: 'Tidak Memenuhi',
                klasifikasiTkbiDetail: '1-Tidak Memenuhi Klasifikasi',
                lokasiPenggunaan: '0504-Kab. Gresik',
                nilaiKontrak: 35000000000,
                sukuBungaImbalan: '10.50',
                kualitas: '1-Lancar',
                plafon: 35000000000,
                bakiDebet: 28500000000,
                realisasiBulanBerjalan: 0,
                pendapatanBungaImbalan: 249375000,
                jumlah: 28749375000,
                nilaiAgunanKredit: 40000000000,
                nilaiAgunanKelonggaranTarik: 6500000000,
                emisiCakupan1: 3120.40,
                emisiCakupan2: 890.10,
                emisiCakupan3: 0.00,
                jumlahPenguranganEmisi: 0.00,
                totalEmisi: 4010.50,
                kualitasDataEmisi: '4-Tier 4',
                totalEmisiPembiayaanRekening: 2381.23,
                verifikatorEmisi: '2-Tidak'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '6178902300',
                namaDebitur: 'PT Baja Utama',
                idDebitur: '060',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20230805',
                tanggalJatuhTempo: '20290805',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah',
                metodeBagiHasil: '02-Revenue Sharing',
                persentaseNisbah: '32.50',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '24101-INDUSTRI BESI DAN BAJA DASAR',
                klasifikasiTkbi: 'Transisi',
                klasifikasiTkbiDetail: '2-Transisi',
                lokasiPenggunaan: '0201-Kota Cilegon',
                nilaiKontrak: 1100000000000,
                sukuBungaImbalan: '9.00',
                kualitas: '1-Lancar',
                plafon: 1100000000000,
                bakiDebet: 890000000000,
                realisasiBulanBerjalan: 50000000000,
                pendapatanBungaImbalan: 6675000000,
                jumlah: 896675000000,
                nilaiAgunanKredit: 1250000000000,
                nilaiAgunanKelonggaranTarik: 210000000000,
                emisiCakupan1: 31400.00,
                emisiCakupan2: 12150.00,
                emisiCakupan3: 8400.00,
                jumlahPenguranganEmisi: 4100.00,
                totalEmisi: 51950.00,
                kualitasDataEmisi: '2-Tier 2',
                totalEmisiPembiayaanRekening: 12667.26,
                verifikatorEmisi: '1-Ya (PT TUV Rheinland Indonesia)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '6230987600',
                namaDebitur: 'PT Mineral Alam Sutera',
                idDebitur: '068',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20231118',
                tanggalJatuhTempo: '20281118',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '34.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '1-Modal Kerja',
                orientasiPenggunaan: '1-Ekspor',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '07301-PERTAMBANGAN EMAS DAN PERAK',
                klasifikasiTkbi: 'Transisi',
                klasifikasiTkbiDetail: '2-Transisi',
                lokasiPenggunaan: '2104-Kab. Mimika',
                nilaiKontrak: 750000000000,
                sukuBungaImbalan: '9.15',
                kualitas: '1-Lancar',
                plafon: 750000000000,
                bakiDebet: 615000000000,
                realisasiBulanBerjalan: 0,
                pendapatanBungaImbalan: 4689375000,
                jumlah: 619689375000,
                nilaiAgunanKredit: 850000000000,
                nilaiAgunanKelonggaranTarik: 135000000000,
                emisiCakupan1: 18900.20,
                emisiCakupan2: 6420.50,
                emisiCakupan3: 4100.00,
                jumlahPenguranganEmisi: 2350.00,
                totalEmisi: 29420.70,
                kualitasDataEmisi: '3-Tier 3',
                totalEmisiPembiayaanRekening: 8415.69,
                verifikatorEmisi: '2-Tidak'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '7010908000',
                namaDebitur: 'CV Mitra Kontruksi',
                idDebitur: '071',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20240502',
                tanggalJatuhTempo: '20290502',
                kategoriUsaha: 'UM-Debitur Usaha Mikro, Kecil, dan Menengah – Menengah',
                kategoriPortofolio: '36-Tagihan Kepada Usaha Mikro, Kecil, dan Menengah',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '06-Istishna',
                metodeBagiHasil: '00-Non Bagi Hasil',
                persentaseNisbah: '0.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '42201-KONSTRUKSI JARINGAN IRIGASI & DRAINASE HIJAU',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0394-Kota Bandung',
                nilaiKontrak: 65000000000,
                sukuBungaImbalan: '8.90',
                kualitas: '1-Lancar',
                plafon: 65000000000,
                bakiDebet: 52400000000,
                realisasiBulanBerjalan: 8400000000,
                pendapatanBungaImbalan: 388633333,
                jumlah: 52788633333,
                nilaiAgunanKredit: 75000000000,
                nilaiAgunanKelonggaranTarik: 12600000000,
                emisiCakupan1: 980.00,
                emisiCakupan2: 410.50,
                emisiCakupan3: 620.00,
                jumlahPenguranganEmisi: 340.00,
                totalEmisi: 2010.50,
                kualitasDataEmisi: '3-Tier 3',
                totalEmisiPembiayaanRekening: 1108.95,
                verifikatorEmisi: '2-Tidak'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '7543890200',
                namaDebitur: 'PT Energi Power Indonesia',
                idDebitur: '077',
                npwpTin: '1234567890111210',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20230212',
                tanggalJatuhTempo: '20350212',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah Mutanaqisah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '38.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '35101-PEMBANGKIT TENAGA LISTRIK (PLTS & HIDRO)',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0705-Kab. Toba',
                nilaiKontrak: 4100000000000,
                sukuBungaImbalan: '8.25',
                kualitas: '1-Lancar',
                plafon: 4100000000000,
                bakiDebet: 3620000000000,
                realisasiBulanBerjalan: 180000000000,
                pendapatanBungaImbalan: 24887500000,
                jumlah: 3644887500000,
                nilaiAgunanKredit: 4500000000000,
                nilaiAgunanKelonggaranTarik: 480000000000,
                emisiCakupan1: 1120.00,
                emisiCakupan2: 540.00,
                emisiCakupan3: 1890.00,
                jumlahPenguranganEmisi: 42500.00,
                totalEmisi: 3550.00,
                kualitasDataEmisi: '1-Tier 1',
                totalEmisiPembiayaanRekening: 1367.13,
                verifikatorEmisi: '1-Ya (PT SGS Indonesia)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '7810293400',
                namaDebitur: 'PT Sawit Lestari Nusantara',
                idDebitur: '082',
                npwpTin: '0192837465091000',
                jenisKredit: 'P02-Kredit/pembiayaan non sindikasi (Bilateral)',
                tanggalMulai: '20240419',
                tanggalJatuhTempo: '20310419',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '35.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '1-Ekspor',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '01262-PERKEBUNAN BUAH KELAPA SAWIT (RSPO/ISPO)',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0902-Kab. Kampar',
                nilaiKontrak: 1500000000000,
                sukuBungaImbalan: '8.60',
                kualitas: '1-Lancar',
                plafon: 1500000000000,
                bakiDebet: 1290000000000,
                realisasiBulanBerjalan: 0,
                pendapatanBungaImbalan: 9245000000,
                jumlah: 1299245000000,
                nilaiAgunanKredit: 1700000000000,
                nilaiAgunanKelonggaranTarik: 210000000000,
                emisiCakupan1: 6850.00,
                emisiCakupan2: 1420.00,
                emisiCakupan3: 3200.00,
                jumlahPenguranganEmisi: 4800.00,
                totalEmisi: 11470.00,
                kualitasDataEmisi: '1-Tier 1',
                totalEmisiPembiayaanRekening: 2890.02,
                verifikatorEmisi: '1-Ya (PT Mutuagung Lestari Tbk)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '7920384500',
                namaDebitur: 'PT Semen Hijau Indonesia',
                idDebitur: '089',
                npwpTin: '0283746519283000',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20230708',
                tanggalJatuhTempo: '20300708',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah',
                metodeBagiHasil: '02-Revenue Sharing',
                persentaseNisbah: '33.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '23941-INDUSTRI SEMEN (CO-FIRING BIOMASSA)',
                klasifikasiTkbi: 'Transisi',
                klasifikasiTkbiDetail: '2-Transisi',
                lokasiPenggunaan: '0511-Kab. Tuban',
                nilaiKontrak: 2100000000000,
                sukuBungaImbalan: '8.95',
                kualitas: '1-Lancar',
                plafon: 2100000000000,
                bakiDebet: 1840000000000,
                realisasiBulanBerjalan: 75000000000,
                pendapatanBungaImbalan: 13723333333,
                jumlah: 1853723333333,
                nilaiAgunanKredit: 2350000000000,
                nilaiAgunanKelonggaranTarik: 260000000000,
                emisiCakupan1: 64500.00,
                emisiCakupan2: 14800.00,
                emisiCakupan3: 9200.00,
                jumlahPenguranganEmisi: 9400.00,
                totalEmisi: 88500.00,
                kualitasDataEmisi: '1-Tier 1',
                totalEmisiPembiayaanRekening: 20876.92,
                verifikatorEmisi: '1-Ya (PT Sucofindo)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '8019283700',
                namaDebitur: 'PT Transportasi Listrik Terpadu',
                idDebitur: '094',
                npwpTin: '0394857610293000',
                jenisKredit: 'P02-Kredit/pembiayaan non sindikasi (Bilateral)',
                tanggalMulai: '20240914',
                tanggalJatuhTempo: '20320914',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '05-Ijarah Muntahiya Bittamlik (IMBT)',
                metodeBagiHasil: '00-Non Bagi Hasil',
                persentaseNisbah: '0.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '49411-ANGKUTAN BUS LISTRIK PERKOTAAN',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0391-DKI Jakarta',
                nilaiKontrak: 850000000000,
                sukuBungaImbalan: '8.40',
                kualitas: '1-Lancar',
                plafon: 850000000000,
                bakiDebet: 790000000000,
                realisasiBulanBerjalan: 45000000000,
                pendapatanBungaImbalan: 5530000000,
                jumlah: 795530000000,
                nilaiAgunanKredit: 920000000000,
                nilaiAgunanKelonggaranTarik: 60000000000,
                emisiCakupan1: 420.00,
                emisiCakupan2: 2890.00,
                emisiCakupan3: 950.00,
                jumlahPenguranganEmisi: 11200.00,
                totalEmisi: 4260.00,
                kualitasDataEmisi: '2-Tier 2',
                totalEmisiPembiayaanRekening: 1752.81,
                verifikatorEmisi: '2-Tidak'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '8120394800',
                namaDebitur: 'PT Tekstil Nusantara Jaya',
                idDebitur: '101',
                npwpTin: '0419283746501000',
                jenisKredit: 'P02-Kredit/pembiayaan non sindikasi (Bilateral)',
                tanggalMulai: '20230225',
                tanggalJatuhTempo: '20280225',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '01-Murabahah',
                metodeBagiHasil: '00-Non Bagi Hasil',
                persentaseNisbah: '0.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '1-Modal Kerja',
                orientasiPenggunaan: '1-Ekspor',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '13121-INDUSTRI PERTENUNAN TEKSTIL',
                klasifikasiTkbi: 'Tidak Memenuhi',
                klasifikasiTkbiDetail: '1-Tidak Memenuhi Klasifikasi',
                lokasiPenggunaan: '0403-Kab. Sukoharjo',
                nilaiKontrak: 320000000000,
                sukuBungaImbalan: '9.75',
                kualitas: '1-Lancar',
                plafon: 320000000000,
                bakiDebet: 245000000000,
                realisasiBulanBerjalan: 0,
                pendapatanBungaImbalan: 1990625000,
                jumlah: 246990625000,
                nilaiAgunanKredit: 360000000000,
                nilaiAgunanKelonggaranTarik: 75000000000,
                emisiCakupan1: 9450.00,
                emisiCakupan2: 6120.00,
                emisiCakupan3: 3800.00,
                jumlahPenguranganEmisi: 0.00,
                totalEmisi: 19370.00,
                kualitasDataEmisi: '3-Tier 3',
                totalEmisiPembiayaanRekening: 5392.78,
                verifikatorEmisi: '2-Tidak'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '8239405100',
                namaDebitur: 'PT Pengelolaan Limbah Terpadu',
                idDebitur: '108',
                npwpTin: '0529384756102000',
                jenisKredit: 'P02-Kredit/pembiayaan non sindikasi (Bilateral)',
                tanggalMulai: '20240603',
                tanggalJatuhTempo: '20310603',
                kategoriUsaha: 'UM-Debitur Usaha Mikro, Kecil, dan Menengah – Menengah',
                kategoriPortofolio: '36-Tagihan Kepada Usaha Mikro, Kecil, dan Menengah',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah Mutanaqisah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '36.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '38211-PENGOLAHAN DAN PEMBUANGAN SAMPAH TIDAK BERBAHAYA',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0396-Kota Bekasi',
                nilaiKontrak: 145000000000,
                sukuBungaImbalan: '8.50',
                kualitas: '1-Lancar',
                plafon: 145000000000,
                bakiDebet: 128000000000,
                realisasiBulanBerjalan: 15000000000,
                pendapatanBungaImbalan: 906666667,
                jumlah: 128906666667,
                nilaiAgunanKredit: 165000000000,
                nilaiAgunanKelonggaranTarik: 17000000000,
                emisiCakupan1: 780.00,
                emisiCakupan2: 390.00,
                emisiCakupan3: 410.00,
                jumlahPenguranganEmisi: 8900.00,
                totalEmisi: 1580.00,
                kualitasDataEmisi: '2-Tier 2',
                totalEmisiPembiayaanRekening: 842.67,
                verifikatorEmisi: '2-Tidak'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '8340516200',
                namaDebitur: 'PT Pelabuhan Logistik Maritim',
                idDebitur: '115',
                npwpTin: '0639485761203000',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20231011',
                tanggalJatuhTempo: '20311011',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '34.50',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '1-Ekspor',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '52221-AKTIVITAS PELAYANAN KEPELABUHANAN LAUT',
                klasifikasiTkbi: 'Transisi',
                klasifikasiTkbiDetail: '2-Transisi',
                lokasiPenggunaan: '0591-Kota Surabaya',
                nilaiKontrak: 1350000000000,
                sukuBungaImbalan: '8.85',
                kualitas: '1-Lancar',
                plafon: 1350000000000,
                bakiDebet: 1120000000000,
                realisasiBulanBerjalan: 0,
                pendapatanBungaImbalan: 8260000000,
                jumlah: 1128260000000,
                nilaiAgunanKredit: 1500000000000,
                nilaiAgunanKelonggaranTarik: 230000000000,
                emisiCakupan1: 11200.00,
                emisiCakupan2: 5400.00,
                emisiCakupan3: 3900.00,
                jumlahPenguranganEmisi: 2100.00,
                totalEmisi: 20500.00,
                kualitasDataEmisi: '2-Tier 2',
                totalEmisiPembiayaanRekening: 5466.67,
                verifikatorEmisi: '1-Ya (PT Biro Klasifikasi Indonesia)'
            },
            {
                flagDetail: 'D01',
                nomorRekening: '8451627300',
                namaDebitur: 'PT Kawasan Industri Hijau Cikarang',
                idDebitur: '122',
                npwpTin: '0749586712304000',
                jenisKredit: 'P01-Kredit/pembiayaan dalam rangka pembiayaan bersama (Sindikasi)',
                tanggalMulai: '20240129',
                tanggalJatuhTempo: '20330129',
                kategoriUsaha: 'NU-Debitur Non Usaha Mikro, Kecil, dan Menengah',
                kategoriPortofolio: '35-Tagihan Kepada Korporasi',
                skimSyariah: '01-Pembiayaan Syariah',
                jenisAkad: '04-Musyarakah Mutanaqisah',
                metodeBagiHasil: '01-Profit Sharing',
                persentaseNisbah: '37.00',
                sifatKredit: '9-Lainnya',
                jenisPenggunaan: '2-Investasi',
                orientasiPenggunaan: '9-Lainnya',
                jenisValuta: 'IDR-Indonesian Rupiah',
                kreditProgramPemerintah: '10-Bukan Kredit Program Pemerintah',
                sektorKur: '00-Bukan Kredit Usaha Rakyat',
                sektorEkonomi: '68130-KAWASAN INDUSTRI ECO-INDUSTRIAL PARK',
                klasifikasiTkbi: 'Hijau',
                klasifikasiTkbiDetail: '3-Hijau',
                lokasiPenggunaan: '0396-Kab. Bekasi',
                nilaiKontrak: 2400000000000,
                sukuBungaImbalan: '8.45',
                kualitas: '1-Lancar',
                plafon: 2400000000000,
                bakiDebet: 2050000000000,
                realisasiBulanBerjalan: 90000000000,
                pendapatanBungaImbalan: 14435416667,
                jumlah: 2064435416667,
                nilaiAgunanKredit: 2750000000000,
                nilaiAgunanKelonggaranTarik: 350000000000,
                emisiCakupan1: 3210.00,
                emisiCakupan2: 4120.00,
                emisiCakupan3: 2450.00,
                jumlahPenguranganEmisi: 7600.00,
                totalEmisi: 9780.00,
                kualitasDataEmisi: '1-Tier 1',
                totalEmisiPembiayaanRekening: 3182.38,
                verifikatorEmisi: '1-Ya (PT SGS Indonesia)'
            }
        ];

        // -------------------------------------------------------------------------
        // 2. APPLICATION STATE
        // -------------------------------------------------------------------------
        let currentPage = 1;
        let entriesPerPage = 7;
        let selectedDebtorIndex = 0;
        let detailLayoutMode = 'STANDARD';
        const SIMULATED_TOTAL_RECORDS = 12345;
        const SIMULATED_MAX_PAGE = 100;

        // -------------------------------------------------------------------------
        // 3. FORMATTING & BADGE HELPERS
        // -------------------------------------------------------------------------
        function formatIDR(amount) {
            return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
        }

        function formatTonCO2e(amount) {
            return amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Ton CO2e';
        }

        function getClassificationBadgeHTML(klasifikasi, isHero = false) {
            if (klasifikasi === outsideTkbi) return '<span class=\"font-semibold text-slate-600\">' + outsideTkbi + '</span>';
            if (klasifikasi === 'Hijau') {
                return isHero
                    ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs sm:text-sm font-extrabold shadow-xs"><span class="w-2 h-2 rounded-full bg-white"></span>HIJAU (Berkelanjutan)</span>`
                    : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>Hijau</span>`;
            }
            if (klasifikasi === 'Transisi') {
                return isHero
                    ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-xs"><span class="w-2 h-2 rounded-full bg-slate-900"></span>TRANSISI (Kuning)</span>`
                    : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Transisi</span>`;
            }
            return isHero
                ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700 text-white text-xs sm:text-sm font-extrabold shadow-xs"><span class="w-2 h-2 rounded-full bg-slate-300"></span>TIDAK MEMENUHI</span>`
                : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold"><span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span>Tidak Memenuhi</span>`;
        }

        function getTierBadgeHTML(tierStr, isHero = false) {
            const isTier1 = tierStr.includes('Tier 1');
            const isTier2 = tierStr.includes('Tier 2');
            if (isHero) {
                return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#006072] text-xs sm:text-sm font-extrabold shadow-xs">${tierStr}</span>`;
            }
            const colorCls = isTier1
                ? 'bg-teal-100 text-[#006072] border-teal-200'
                : isTier2
                    ? 'bg-sky-100 text-sky-800 border-sky-200'
                    : 'bg-amber-100 text-amber-800 border-amber-200';
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-md border text-xs font-bold ${colorCls}">${tierStr}</span>`;
        }

        // -------------------------------------------------------------------------
        // 4. FILTERING (NAMA DEBITUR ONLY + KLASIFIKASI) & REKAP TABLE
        // -------------------------------------------------------------------------
        function getFilteredDebtors() {
            const query = document.getElementById('rekapSearchInput').value.trim().toLowerCase();
            const classFilter = document.getElementById('rekapClassFilter').value;

            return debtorsData.filter(d => {
                if (classFilter !== 'ALL' && d.klasifikasiTkbi !== classFilter) return false;
                if (query && !d.namaDebitur.toLowerCase().includes(query)) return false;
                return true;
            });
        }

        function updateKpiActiveState() {
            const classFilter = document.getElementById('rekapClassFilter').value;
            const cardAll = document.getElementById('kpiCardAll');
            const cardHijau = document.getElementById('quickCardHijau');
            const btnTransisi = document.getElementById('quickBtnTransisi');
            const btnTmk = document.getElementById('quickBtnTmk');

            cardAll.classList.remove('ring-2', 'ring-[#006072]', 'border-[#006072]');
            cardHijau.classList.remove('ring-2', 'ring-emerald-500', 'border-emerald-500');
            btnTransisi.classList.remove('ring-2', 'ring-amber-500');
            btnTmk.classList.remove('ring-2', 'ring-slate-500');

            if (classFilter === 'ALL') {
                cardAll.classList.add('ring-2', 'ring-[#006072]', 'border-[#006072]');
            } else if (classFilter === 'Hijau') {
                cardHijau.classList.add('ring-2', 'ring-emerald-500', 'border-emerald-500');
            } else if (classFilter === 'Transisi') {
                btnTransisi.classList.add('ring-2', 'ring-amber-500');
            } else if (classFilter === 'Tidak Memenuhi') {
                btnTmk.classList.add('ring-2', 'ring-slate-500');
            }
        }

        function renderRekapTable() {
            updateKpiActiveState();

            const searchInput = document.getElementById('rekapSearchInput');
            const clearBtn = document.getElementById('clearSearchBtn');
            if (searchInput.value.trim().length > 0) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }

            const filtered = getFilteredDebtors();
            const tbody = document.getElementById('rekapTableBody');
            const isUnfiltered = false;

            let pageRows = [];
            let startIndex = 0;

            if (filtered.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="9" class="py-10 px-4 text-center text-slate-500 font-medium">
              Tidak ditemukan debitur dengan nama yang sesuai kriteria pencarian.
            </td>
          </tr>
        `;
                document.getElementById('tableShowingText').innerHTML = `Show <strong>0</strong> to <strong>0</strong> of <strong>0</strong> entries`;
                renderPagination();
                return;
            }

            if (isUnfiltered) {
                startIndex = ((currentPage - 1) * entriesPerPage) % filtered.length;
                for (let i = 0; i < entriesPerPage; i++) {
                    const item = filtered[(startIndex + i) % filtered.length];
                    const pageOffset = Math.floor(((currentPage - 1) * entriesPerPage + i) / filtered.length);
                    const displayRekening = pageOffset === 0
                        ? item.nomorRekening
                        : String(Number(item.nomorRekening) + pageOffset * 10000);
                    pageRows.push({
                        ...item,
                        displayRekening,
                        originalFilteredIndex: (startIndex + i) % filtered.length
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
                    displayRekening: item.nomorRekening,
                    originalFilteredIndex: sliceStart + idx
                }));

                document.getElementById('tableShowingText').innerHTML =
                    `Show <strong class="text-slate-900">${sliceStart + 1}</strong> to <strong class="text-slate-900">${sliceEnd}</strong> of <strong class="text-slate-900">${totalFiltered}</strong> filtered entries`;
            }

            tbody.innerHTML = pageRows.map((row, idx) => {
                const zebraBg = idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white';
                return `
          <tr onclick="openDebtorDetail(${row.originalFilteredIndex})" class="group ${zebraBg} hover:bg-teal-50/70 cursor-pointer transition-colors">
            <!-- Sticky Left Column 1: Aksi (Detail Button) -->
            <td class="sticky left-0 z-10 ${zebraBg} group-hover:bg-teal-50 py-3 px-4 text-center w-24 min-w-[96px] transition-colors">
              <button type="button" onclick="event.stopPropagation(); openDebtorDetail(${row.originalFilteredIndex})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#006072] hover:bg-[#004856] text-white text-xs font-bold shadow-2xs transition-all">
                <svg class="w-3.5 h-3.5 text-[#F59E0B]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Detail</span>
              </button>
            </td>

            <!-- Sticky Left Column 2: Flag Detail -->
            <td class="sticky left-24 z-10 ${zebraBg} group-hover:bg-teal-50 py-3 px-3.5 sticky-col-shadow transition-colors">
              <span class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-300 font-mono text-xs font-extrabold text-slate-800">
                ${row.flagDetail}
              </span>
            </td>

            <!-- Nomor Rekening -->
            <td class="py-3 px-4 font-mono font-bold text-[#006072] group-hover:underline">
              ${row.displayRekening}
            </td>

            <!-- Nama Debitur -->
            <td class="py-3 px-4 font-bold text-slate-900">
              ${row.namaDebitur}
            </td>

            <!-- ID Debitur -->
            <td class="py-3 px-4 font-mono text-slate-700 font-semibold">
              ${row.idDebitur}
            </td>

            <!-- NPWP/TIN -->
            <td class="py-3 px-4 font-mono text-slate-600">
              ${row.npwpTin}
            </td>

            <!-- Jenis Kredit/Pembiayaan -->
            <td class="py-3 px-4 text-slate-700 max-w-xs truncate" title="${row.jenisKredit}">
              ${row.jenisKredit}
            </td>

            <!-- Klasifikasi TKBI -->
            <td class="py-3 px-4">
              ${getClassificationBadgeHTML(row.klasifikasiTkbi, false)}
            </td>

            <!-- Baki Debet -->
            <td class="py-3 px-4 text-right font-mono font-bold text-slate-900">
              ${formatIDR(row.bakiDebet)}
            </td>
          </tr>
        `;
            }).join('');

            renderPagination();
        }

        function renderPagination() {
            const container = document.getElementById('paginationControls');
            const isUnfiltered = false;

            const maxPage = isUnfiltered
                ? SIMULATED_MAX_PAGE
                : Math.max(1, Math.ceil(getFilteredDebtors().length / entriesPerPage));

            let pages = [];
            if (maxPage <= 7) {
                for (let p = 1; p <= maxPage; p++) pages.push(p);
            } else if (currentPage <= 5) {
                pages = [1, 2, 3, 4, 5, 6, '...', maxPage];
            } else if (currentPage >= maxPage - 4) {
                pages = [1, '...', maxPage - 5, maxPage - 4, maxPage - 3, maxPage - 2, maxPage - 1, maxPage];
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
            renderRekapTable();
            showToast(`Menampilkan halaman ${currentPage} dari rekapitulasi SLIK D01.`, 'info');
        }

        function handleEntriesChange() {
            entriesPerPage = Number(document.getElementById('entriesPerPage').value);
            currentPage = 1;
            renderRekapTable();
        }

        function handleSearchOrFilter() {
            currentPage = 1;
            renderRekapTable();
        }

        function clearDebtorSearch() {
            document.getElementById('rekapSearchInput').value = '';
            currentPage = 1;
            renderRekapTable();
        }

        function applyQuickClassFilter(klasifikasi) {
            document.getElementById('rekapClassFilter').value = klasifikasi;
            currentPage = 1;
            renderRekapTable();
            const label = klasifikasi === 'ALL' ? 'Semua Klasifikasi TKBI' : `Klasifikasi ${klasifikasi}`;
            showToast(`Filter tabel diterapkan: ${label}.`, 'info');
        }

        // -------------------------------------------------------------------------
        // 5. VIEW 2: DETAIL NASABAH (41 OFFICIAL SLIK D01 & TKBI FIELDS)
        // -------------------------------------------------------------------------
        function openDebtorDetail(filteredIdx) {
            const filtered = getFilteredDebtors();
            if (!filtered.length) return;
            selectedDebtorIndex = Math.max(0, Math.min(filtered.length - 1, filteredIdx));

            document.getElementById('viewRekapTable').classList.add('hidden');
            document.getElementById('viewDetailNasabah').classList.remove('hidden');

            const debtor = filtered[selectedDebtorIndex];
            document.getElementById('headerBreadcrumb').innerHTML = `
        <button onclick="switchToTableView()" class="text-[#006072] font-semibold hover:underline">Rekapitulasi</button>
        <span>/</span>
        <span class="truncate">Detail Nasabah (${debtor.nomorRekening})</span>
      `;
            document.getElementById('headerPageTitle').textContent = `Detail Nasabah — ${debtor.namaDebitur}`;

            document.getElementById('detailFieldSearch').value = '';
            renderDetailView();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function switchToTableView() {
            document.getElementById('viewDetailNasabah').classList.add('hidden');
            document.getElementById('viewRekapTable').classList.remove('hidden');

            document.getElementById('headerBreadcrumb').innerHTML = `
        <span class="text-[#006072] font-semibold">Rekapitulasi</span>
        <span>/</span>
        <span class="truncate">Pelaporan TKBI &amp; SLIK D01</span>
      `;
            document.getElementById('headerPageTitle').textContent = 'Rekapitulasi Data Fasilitas & Emisi';
        }

        function navigateDebtor(delta) {
            const filtered = getFilteredDebtors();
            const nextIdx = selectedDebtorIndex + delta;
            if (nextIdx >= 0 && nextIdx < filtered.length) {
                openDebtorDetail(nextIdx);
            }
        }

        function setDetailLayoutMode(mode) {
            detailLayoutMode = mode;
            const btnStd = document.getElementById('btnLayoutStandard');
            const btnGrp = document.getElementById('btnLayoutGrouped');

            if (mode === 'STANDARD') {
                btnStd.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-[#006072] shadow-2xs transition-all';
                btnGrp.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all';
            } else {
                btnGrp.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-[#006072] shadow-2xs transition-all';
                btnStd.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all';
            }
            renderDetailView();
        }

        function renderDetailView() {
            const filtered = getFilteredDebtors();
            const d = filtered[selectedDebtorIndex] || debtorsData[0];

            document.getElementById('btnPrevDebtor').disabled = selectedDebtorIndex <= 0;
            document.getElementById('btnNextDebtor').disabled = selectedDebtorIndex >= filtered.length - 1;
            document.getElementById('heroDebtorIndexBadge').textContent = `Debitur ${selectedDebtorIndex + 1} dari ${filtered.length}`;

            document.getElementById('heroNamaDebitur').textContent = d.namaDebitur;
            document.getElementById('heroNomorRekening').textContent = d.nomorRekening;
            document.getElementById('heroIdDebitur').textContent = d.idDebitur;
            document.getElementById('heroFlagDetail').textContent = d.flagDetail;
            document.getElementById('heroBakiDebet').textContent = formatIDR(d.bakiDebet);
            document.getElementById('heroKlasifikasiBadge').innerHTML = getClassificationBadgeHTML(d.klasifikasiTkbi, true);
            document.getElementById('heroEmisiTierBadge').innerHTML = getTierBadgeHTML(d.kualitasDataEmisi, true);

            const leftFields = [
                { label: 'FLAG DETAIL', value: `<span class="font-mono font-bold">${d.flagDetail}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'NOMOR REKENING', value: `<span class="font-mono font-bold text-[#006072]">${d.nomorRekening}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'NAMA DEBITUR', value: `<span class="font-bold text-slate-900">${d.namaDebitur}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'ID DEBITUR', value: `<span class="font-mono">${d.idDebitur}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'NPWP / TIN', value: `<span class="font-mono">${d.npwpTin}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'JENIS KREDIT / PEMBIAYAAN', value: d.jenisKredit, category: 'Identitas Debitur & Fasilitas' },
                { label: 'TANGGAL MULAI', value: `<span class="font-mono">${d.tanggalMulai}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'TANGGAL JATUH TEMPO', value: `<span class="font-mono">${d.tanggalJatuhTempo}</span>`, category: 'Identitas Debitur & Fasilitas' },
                { label: 'KATEGORI USAHA', value: d.kategoriUsaha, category: 'Identitas Debitur & Fasilitas' },
                { label: 'KATEGORI PORTOFOLIO', value: d.kategoriPortofolio, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'SKIM PEMBIAYAAN SYARIAH', value: d.skimSyariah, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'JENIS AKAD', value: d.jenisAkad, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'METODE BAGI HASIL', value: d.metodeBagiHasil, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'PERSENTASE NISBAH', value: `<span class="font-mono font-semibold">${d.persentaseNisbah}</span>`, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'SIFAT KREDIT / PEMBIAYAAN', value: d.sifatKredit, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'JENIS PENGGUNAAN', value: d.jenisPenggunaan, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'ORIENTASI PENGGUNAAN', value: d.orientasiPenggunaan, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'JENIS VALUTA', value: d.jenisValuta, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'KREDIT PROGRAM PEMERINTAH', value: d.kreditProgramPemerintah, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'SEKTOR KREDIT USAHA RAKYAT', value: d.sektorKur, category: 'Struktur Akad & Pembiayaan Syariah' },
                { label: 'SEKTOR EKONOMI', value: `<span class="font-semibold text-slate-900">${d.sektorEkonomi}</span>`, category: 'Identitas Debitur & Fasilitas' }
            ];

            const rightFields = [
                { label: 'KLASIFIKASI TAKSONOMI UNTUK KEUANGAN BERKELANJUTAN INDONESIA', value: `<div class="flex flex-wrap items-center gap-2">${getClassificationBadgeHTML(d.klasifikasiTkbi, false)} <span class="text-xs font-mono text-slate-500">(${d.klasifikasiTkbiDetail})</span></div>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'LOKASI PENGGUNAAN', value: d.lokasiPenggunaan, category: 'Identitas Debitur & Fasilitas' },
                { label: 'NILAI KONTRAK', value: `<span class="font-mono font-semibold">${formatIDR(d.nilaiKontrak)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'SUKU BUNGA / PERSENTASE IMBALAN PADA BULAN LAPORAN', value: `<span class="font-mono font-semibold">${d.sukuBungaImbalan}%</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'KUALITAS', value: `<span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs">${d.kualitas}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'PLAFON', value: `<span class="font-mono font-semibold">${formatIDR(d.plafon)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'BAKI DEBET', value: `<span class="font-mono font-bold text-slate-900">${formatIDR(d.bakiDebet)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'REALISASI / PENCAIRAN BULAN BERJALAN', value: `<span class="font-mono">${formatIDR(d.realisasiBulanBerjalan)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'PENDAPATAN BUNGA / IMBALAN YANG AKAN DITERIMA', value: `<span class="font-mono">${formatIDR(d.pendapatanBungaImbalan)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'JUMLAH', value: `<span class="font-mono font-bold text-[#006072]">${formatIDR(d.jumlah)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'NILAI AGUNAN YANG DAPAT DIPERHITUNGKAN - KREDIT', value: `<span class="font-mono">${formatIDR(d.nilaiAgunanKredit)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'NILAI AGUNAN YANG DAPAT DIPERHITUNGKAN - KELONGGARAN TARIK', value: `<span class="font-mono">${formatIDR(d.nilaiAgunanKelonggaranTarik)}</span>`, category: 'Nilai Finansial & Agunan SLIK' },
                { label: 'TOTAL EMISI DEBITUR SCOPE 1 (TON CO2E)', value: `<span class="font-mono font-semibold">${formatTonCO2e(d.emisiCakupan1)}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'TOTAL EMISI DEBITUR SCOPE 2 (TON CO2E)', value: `<span class="font-mono font-semibold">${formatTonCO2e(d.emisiCakupan2)}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'TOTAL EMISI DEBITUR SCOPE 3 (TON CO2E)', value: `<span class="font-mono font-semibold">${formatTonCO2e(d.emisiCakupan3)}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'JUMLAH PENGURANGAN EMISI OLEH DEBITUR (TON CO2E)', value: `<span class="font-mono font-semibold text-emerald-700">${formatTonCO2e(d.jumlahPenguranganEmisi)}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'TOTAL EMISI DEBITUR (TON CO2E)', value: `<span class="font-mono font-extrabold text-slate-900">${formatTonCO2e(d.totalEmisi)}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'KUALITAS DATA EMISI DEBITUR', value: getTierBadgeHTML(d.kualitasDataEmisi, false), category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'TOTAL EMISI PEMBIAYAAN PER REKENING / FASILITAS (TON CO2E)', value: `<span class="font-mono font-extrabold text-[#006072]">${formatTonCO2e(d.totalEmisiPembiayaanRekening)}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' },
                { label: 'VERIFIKATOR EMISI PEMBIAYAAN', value: `<span class="font-semibold text-slate-800">${d.verifikatorEmisi}</span>`, category: 'Klasifikasi TKBI & Data Emisi GRK' }
            ];

            const fieldQuery = document.getElementById('detailFieldSearch').value.trim().toLowerCase();
            const container = document.getElementById('detailFieldsContainer');

            if (detailLayoutMode === 'STANDARD') {
                const filteredLeft = leftFields.filter(f => !fieldQuery || f.label.toLowerCase().includes(fieldQuery));
                const filteredRight = rightFields.filter(f => !fieldQuery || f.label.toLowerCase().includes(fieldQuery));

                const renderColumnTable = (fields, colTitle) => {
                    if (fields.length === 0) {
                        return `
              <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center text-xs text-slate-500">
                Tidak ada field yang cocok pada ${colTitle}.
              </div>
            `;
                    }
                    return `
            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
              <div class="divide-y divide-slate-200/80">
                ${fields.map((f, i) => `
                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 px-4 py-3 text-xs sm:text-[13px] ${i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'} hover:bg-teal-50/50 transition-colors items-baseline">
                    <div class="sm:col-span-5 font-bold text-slate-600 uppercase tracking-tight leading-snug">
                      ${f.label}
                    </div>
                    <div class="sm:col-span-7 text-slate-900 font-medium break-words flex items-baseline gap-2">
                      <span class="hidden sm:inline text-slate-400 font-bold">:</span>
                      <div class="flex-1">${f.value}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
                };

                container.innerHTML = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            ${renderColumnTable(filteredLeft, 'Kolom Kiri')}
            ${renderColumnTable(filteredRight, 'Kolom Kanan')}
          </div>
        `;
            } else {
                const allFields = [...leftFields, ...rightFields].filter(f => !fieldQuery || f.label.toLowerCase().includes(fieldQuery));
                const categories = [
                    'Identitas Debitur & Fasilitas',
                    'Klasifikasi TKBI & Data Emisi GRK',
                    'Nilai Finansial & Agunan SLIK',
                    'Struktur Akad & Pembiayaan Syariah'
                ];

                const sectionsHtml = categories.map(cat => {
                    const items = allFields.filter(f => f.category === cat);
                    if (items.length === 0) return '';
                    return `
            <div class="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
              <div class="px-5 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                <h3 class="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#006072]">${cat}</h3>
                <span class="text-[11px] font-semibold text-slate-500">${items.length} Atribut</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                ${items.map((f, idx) => `
                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 px-4 py-3 text-xs sm:text-[13px] border-b border-slate-100 ${idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'} hover:bg-teal-50/50 transition-colors items-baseline">
                    <div class="sm:col-span-5 font-bold text-slate-600 uppercase tracking-tight leading-snug">
                      ${f.label}
                    </div>
                    <div class="sm:col-span-7 text-slate-900 font-medium break-words flex items-baseline gap-2">
                      <span class="hidden sm:inline text-slate-400 font-bold">:</span>
                      <div class="flex-1">${f.value}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
                }).join('');

                container.innerHTML = sectionsHtml || `
          <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            Tidak ditemukan atribut field yang sesuai dengan pencarian "${fieldQuery}".
          </div>
        `;
            }
        }

        // -------------------------------------------------------------------------
        // 6. INTERACTIVE CONTROLS, MODALS, & TOP-RIGHT TOAST NOTIFICATIONS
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
            document.getElementById('topExportMenu').classList.toggle('hidden');
        }

        function triggerExport(formatLabel) {
            document.getElementById('topExportMenu').classList.add('hidden');
            const period = document.getElementById('periodSelect').value;
            showToast(`Mengunduh rekapitulasi (${formatLabel}) untuk periode ${period}...`, 'success');
        }

        function downloadDebtorDetail() {
            const filtered = getFilteredDebtors();
            const d = filtered[selectedDebtorIndex] || debtorsData[0];
            showToast(`Mengunduh laporan lengkap Detail Nasabah: ${d.namaDebitur} (${d.nomorRekening}).pdf`, 'success');
        }

        function handlePeriodChange() {
            const period = document.getElementById('periodSelect').value;
            document.getElementById('stripPeriodLabel').textContent = period;
            showToast(`Periode pelaporan diperbarui ke ${period}.`, 'info');
        }

        function openGuideModal() {
            document.getElementById('guideModal').classList.remove('hidden');
        }

        function closeGuideModal() {
            document.getElementById('guideModal').classList.add('hidden');
        }

        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            if (!container) return;
            const toast = document.createElement('div');

            let borderCls = 'border-[#006072]';
            let iconCls = 'text-[#006072]';
            let badgeBg = 'bg-teal-50';
            if (type === 'success') {
                borderCls = 'border-emerald-600';
                iconCls = 'text-emerald-600';
                badgeBg = 'bg-emerald-50';
            }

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

        // Close open dropdowns when clicking outside & Escape key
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

            if (!e.target.closest('#topExportMenu') && !e.target.closest('button[onclick*="toggleExportDropdown"]')) {
                document.getElementById('topExportMenu').classList.add('hidden');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeGuideModal();
                const notifDropdown = document.getElementById('notifDropdown');
                if (notifDropdown) notifDropdown.classList.add('hidden');
                const accountDropdown = document.getElementById('accountDropdown');
                const accountBtn = document.getElementById('accountMenuBtn');
                const accountChevron = document.getElementById('accountChevronIcon');
                if (accountDropdown) accountDropdown.classList.add('hidden');
                if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
                if (accountChevron) accountChevron.classList.remove('rotate-180');
                const topExportMenu = document.getElementById('topExportMenu');
                if (topExportMenu) topExportMenu.classList.add('hidden');
            }
        });

        // Initialize Session & Table
        function initRekapApp() {
            initRiskSession();
            renderRekapTable();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initRekapApp);
        } else {
            initRekapApp();
        }
