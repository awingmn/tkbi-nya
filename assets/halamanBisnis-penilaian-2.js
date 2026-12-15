// -------------------------------------------------------------------------
        // 1. MASTER GROUPS, REGIONS, AREAS, CABANG & DEBTOR DATABASE
        // -------------------------------------------------------------------------
        const GROUP_DEFINITIONS = [
            { code: 'CB1', dataGroups: ['CB1'], label: 'CB1 — Corporate Banking 1 (Wholesale)', type: 'WHOLESALE', kategoriUsaha: 'Non UMKM', analisisDefault: 'Analisis TSC' },
            { code: 'CB2', dataGroups: ['CB2'], label: 'CB2 — Corporate Banking 2 (Wholesale)', type: 'WHOLESALE', kategoriUsaha: 'Non UMKM', analisisDefault: 'Analisis TSC' },
            { code: 'CB3', dataGroups: ['CB3'], label: 'CB3 — Corporate Banking 3 (Wholesale)', type: 'WHOLESALE', kategoriUsaha: 'Non UMKM', analisisDefault: 'Analisis TSC' },
            { code: 'CM1', dataGroups: ['CM1'], label: 'CM1 — Commercial Banking 1 (Komersial)', type: 'COMMERCIAL', kategoriUsaha: 'Pilih nasabah', analisisDefault: 'Otomatis sesuai kategori usaha' },
            { code: 'CM2', dataGroups: ['CM2'], label: 'CM2 — Commercial Banking 2 (Komersial)', type: 'COMMERCIAL', kategoriUsaha: 'Pilih nasabah', analisisDefault: 'Otomatis sesuai kategori usaha' },
            { code: 'SMG', dataGroups: ['SMG'], label: 'SMG — Small Medium Enterprise Group (UMKM)', type: 'UMKM', kategoriUsaha: 'UMKM', analisisDefault: 'Analisis SDT' },
            { code: 'PFA', dataGroups: ['PFG (CF1)', 'PFA'], label: 'PFA — Personal Financing (Konsumtif)', type: 'KONSUMTIF', kategoriUsaha: 'Konsumtif / Perorangan', analisisDefault: 'Analisis Konsumtif' },
            { code: 'MAG', dataGroups: ['MAG (CF2)', 'MAG'], label: 'MAG — Micro & Auto Financing (Konsumtif)', type: 'KONSUMTIF', kategoriUsaha: 'Konsumtif / Perorangan', analisisDefault: 'Analisis Konsumtif' }
        ];

        const HIERARCHY_OPTIONS = {
            REGION: ['Jakarta 1', 'Jakarta 2', 'Jawa Barat', 'Jawa Tengah & DIY', 'Jawa Timur', 'Sumatera 1'],
            AREA: ['Area 1', 'Area 2', 'Area 3'],
            CABANG: ['Cabang 1 Sudirman', 'Cabang 2 Thamrin', 'Cabang 3 Kelapa Gading', 'Cabang 4 Pondok Indah']
        };

        const KONSUMTIF_CATEGORY_META = {
            '2a': {
                code: '2a',
                title: '2a. Rumah Berkelanjutan (KPR Hijau)',
                shortTitle: 'Rumah Berkelanjutan',
                eoUtama: 'EO 1 (Mitigasi Perubahan Iklim)',
                kbliCode: '68111 - Real Estat yang Dimiliki Sendiri atau Disewa (KPR Hijau)',
                sektor: 'Konstruksi dan Real Estate',
                kbliLevels: [
                    'L - Aktivitas Real Estat',
                    '68 - Aktivitas Real Estat',
                    '681 - Real Estat Atas Dasar Balas Jasa atau Kontrak',
                    '6811 - Real Estat yang Dimiliki Sendiri',
                    '68111 - Kepemilikan Rumah Tinggal Berkelanjutan (KPR Hijau)'
                ],
                definisi: 'Pembiayaan kepemilikan rumah tapak atau hunian vertikal yang memiliki sertifikasi bangunan hijau (Greenship, EDGE, atau Bangunan Gedung Hijau) serta efisiensi energi dan air.',
                criteria: [
                    'Bangunan rumah/hunian memiliki sertifikasi bangunan hijau yang diakui (Greenship Homes, EDGE, atau Sertifikat Bangunan Gedung Hijau/BGH minimal peringkat Pratama).',
                    'Memiliki fitur efisiensi konsumsi energi minimal 20% dan efisiensi penggunaan air bersih sesuai spesifikasi pengembang.',
                    'Lokasi properti berada di luar kawasan lindung dan memiliki dokumen persetujuan lingkungan / bebas risiko banjir ekstrem.'
                ]
            },
            '2b': {
                code: '2b',
                title: '2b. Kendaraan Listrik (OTO EV)',
                shortTitle: 'Kendaraan Listrik',
                eoUtama: 'EO 1 (Mitigasi Perubahan Iklim)',
                kbliCode: '45103 - Perdagangan Eceran Mobil Baru (Kendaraan Listrik BEV)',
                sektor: 'Transportasi dan Pergudangan',
                kbliLevels: [
                    'G - Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor',
                    '45 - Perdagangan, Reparasi dan Perawatan Mobil dan Sepeda Motor',
                    '451 - Perdagangan Mobil',
                    '4510 - Perdagangan Mobil Baru',
                    '45103 - Pembiayaan Kendaraan Bermotor Listrik Berbasis Baterai (BEV)'
                ],
                definisi: 'Pembiayaan kepemilikan Kendaraan Bermotor Listrik Berbasis Baterai (Battery Electric Vehicle / BEV) murni dengan emisi gas buang langsung 0 gCO2/km.',
                criteria: [
                    'Kendaraan yang dibiayai merupakan Kendaraan Bermotor Listrik Berbasis Baterai (BEV) murni dengan emisi knalpot langsung sebesar 0 (nol) gCO2/km.',
                    'Memiliki Sertifikat Uji Tipe (SUT) / SRUT kendaraan bermotor listrik dari Kementerian Perhubungan.',
                    'Dilengkapi fasilitas pengisian daya standar nasional (SNI) dan garansi baterai resmi dari pabrikan/agen pemegang merek.'
                ]
            },
            '2c': {
                code: '2c',
                title: '2c. Produk Ramah Lingkungan',
                shortTitle: 'Produk Ramah Lingkungan',
                eoUtama: 'EO 1 (Mitigasi Perubahan Iklim)',
                kbliCode: '35101 - Pembangkitan Tenaga Listrik (PLTS Atap Rumah Tangga)',
                sektor: 'Energi dan Ketenagalistrikan',
                kbliLevels: [
                    'D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '351 - Ketenagalistrikan',
                    '3510 - Ketenagalistrikan',
                    '35101 - Instalasi Panel Surya Atap & Peralatan Hemat Energi Rumah Tangga'
                ],
                definisi: 'Pembiayaan ritel untuk pemasangan Panel Surya Atap (PLTS) rumah tangga maupun peralatan elektronik hemat energi berlabel Tanda Hemat Energi (SKEM) bintang tinggi.',
                criteria: [
                    'Produk yang dibiayai berupa sistem Pembangkit Listrik Tenaga Surya (PLTS) Atap atau peralatan efisiensi energi dengan label SKEM minimal Bintang 4/5.',
                    'Instalasi dan perangkat memenuhi standar keselamatan kelistrikan nasional (SNI / SLO) dari penyedia resmi.',
                    'Menghasilkan pengurangan konsumsi listrik jaringan atau efisiensi energi rumah tangga secara langsung.'
                ]
            }
        };

        // Rich Debtor Dataset (Includes exact names from PPT Slides 4, 5, 7 + pre-saved assessment for Green items!)
        let DEBTORS_DB = [
            // --- WHOLESALE (CB1, CB2, CB3) ---
            {
                cif: '50000801',
                name: 'PT Bangkit',
                group: 'CB1',
                status: 'EMPTY', // Grey
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '01111 - Pertanian Jagung',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                eoUtama: 'EO 2',
                kbliLevels: [
                    'A - Pertanian, Kehutanan dan Perikanan (AFF)',
                    '01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI',
                    '011 - Pertanian Tanaman Semusim',
                    '0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak',
                    '01111 - Pertanian Jagung'
                ],
                definisi: 'Budidaya tanaman jagung semusim skala korporasi termasuk pengelolaan lahan, irigasi, dan pascapanen.'
            },
            {
                cif: '50000802',
                name: 'PT Bangkrut',
                group: 'CB1',
                status: 'EMPTY',
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '10431 - Industri Minyak Mentah Kelapa Sawit (CPO)',
                sektor: 'Manufaktur & Agroindustri',
                eoUtama: 'EO 2',
                kbliLevels: [
                    'C - Industri Pengolahan',
                    '10 - Industri Makanan',
                    '104 - Industri Minyak dan Lemak Nabati dan Hewani',
                    '1043 - Industri Minyak Mentah dan Lemak Nabati',
                    '10431 - Industri Minyak Mentah Kelapa Sawit (CPO)'
                ],
                definisi: 'Pengolahan tandan buah segar kelapa sawit menjadi minyak sawit mentah dengan pemanfaatan limbah POME.'
            },
            {
                cif: '50000803',
                name: 'PT Bangun Negeri',
                group: 'CB1',
                status: 'EMPTY',
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '41011 - Konstruksi Gedung Hunian',
                sektor: 'Konstruksi dan Real Estate',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'F - Konstruksi',
                    '41 - Konstruksi Gedung',
                    '410 - Konstruksi Gedung',
                    '4101 - Konstruksi Gedung',
                    '41011 - Konstruksi Gedung Hunian'
                ],
                definisi: 'Pembangunan gedung hunian bertingkat dengan standar efisiensi energi bangunan hijau.'
            },
            {
                cif: '50000805',
                name: 'PT Bangsa Bunga',
                group: 'CB1',
                status: 'EMPTY',
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '01111 - Pertanian Jagung',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                eoUtama: 'EO 2',
                kbliLevels: [
                    'A - Pertanian, Kehutanan dan Perikanan (AFF)',
                    '01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI',
                    '011 - Pertanian Tanaman Semusim',
                    '0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak',
                    '01111 - Pertanian Jagung'
                ],
                definisi: 'Aktivitas budidaya tanaman jagung semusim yang menerapkan praktik pertanian berkelanjutan serta pengendalian emisi GRK.'
            },
            {
                cif: '50000806',
                name: 'PT Bangga Padamu',
                group: 'CB1',
                status: 'DRAFT', // Yellow
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '01111 - Pertanian Jagung',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                eoUtama: 'EO 2',
                kbliLevels: [
                    'A - Pertanian, Kehutanan dan Perikanan (AFF)',
                    '01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI',
                    '011 - Pertanian Tanaman Semusim',
                    '0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak',
                    '01111 - Pertanian Jagung'
                ],
                definisi: 'Budidaya pertanian tanaman pangan terintegrasi (drafting penilaian sedang berlangsung).'
            },
            {
                cif: '50000807',
                name: 'PT Bangga Sekali',
                group: 'CB1',
                status: 'DRAFT', // Yellow
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '35101 - Pembangkitan Tenaga Listrik',
                sektor: 'Energi dan Ketenagalistrikan',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '351 - Ketenagalistrikan',
                    '3510 - Ketenagalistrikan',
                    '35101 - Pembangkitan Tenaga Listrik Energi Terbarukan'
                ],
                definisi: 'Pembangkitan tenaga listrik berbasis energi surya dan biomassa.'
            },
            {
                cif: '50000808',
                name: 'PT Bangsaku',
                group: 'CB1',
                status: 'DONE', // Green -> Has Pencil Icon!
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '01111 - Pertanian Jagung',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                eoUtama: 'EO 2',
                kbliLevels: [
                    'A - Pertanian, Kehutanan dan Perikanan (AFF)',
                    '01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI',
                    '011 - Pertanian Tanaman Semusim',
                    '0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak',
                    '01111 - Pertanian Jagung'
                ],
                definisi: 'Budidaya pertanian jagung berkelanjutan dengan sertifikasi standar internasional.',
                savedAssessment: {
                    prevResult: 'TRANSISI',
                    prevPic: 'Asyrafi Malik Ibrahim',
                    prevDate: '28 Sep 2026',
                    hasEmission: 'YA',
                    scope1: 120,
                    scope2: 450,
                    scope3: 630,
                    reduction: 80,
                    verifier: 'YA',
                    tier: 'Tier 1',
                    tscHijau: ['YA', 'YA', 'TIDAK'],
                    tscTransisi: ['YA', 'YA', 'YA', 'YA'],
                    dnsh: ['YA', 'YA', 'YA', 'YA', 'YA'],
                    rmt2a: ['YA', 'YA', 'YA'],
                    rmt2b: ['YA', 'YA'],
                    rmt2c: ['YA', 'YA', 'YA'],
                    social: ['YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA']
                }
            },
            {
                cif: '50000809',
                name: 'PT Bangsamu',
                group: 'CB1',
                status: 'DONE', // Green -> Has Pencil Icon!
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '35101 - Pembangkitan Tenaga Listrik PLTS',
                sektor: 'Energi dan Ketenagalistrikan',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '351 - Ketenagalistrikan',
                    '3510 - Ketenagalistrikan',
                    '35101 - Pembangkitan Tenaga Listrik PLTS'
                ],
                definisi: 'Pembangkit listrik tenaga surya skala utilitas untuk jaringan distribusi regional.',
                savedAssessment: {
                    prevResult: 'HIJAU',
                    prevPic: 'Dina Maharani',
                    prevDate: '29 Sep 2026',
                    hasEmission: 'YA',
                    scope1: 15,
                    scope2: 40,
                    scope3: 95,
                    reduction: 50,
                    verifier: 'YA',
                    tier: 'Tier 1',
                    tscHijau: ['YA', 'YA', 'YA'],
                    tscTransisi: ['YA', 'YA', 'YA', 'YA'],
                    dnsh: ['YA', 'YA', 'YA', 'YA', 'YA'],
                    rmt2a: ['YA', 'YA', 'YA'],
                    rmt2b: ['YA', 'YA'],
                    rmt2c: ['YA', 'YA', 'YA'],
                    social: ['YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA']
                }
            },
            {
                cif: '50000810',
                name: 'PT Bangsanya',
                group: 'CB1',
                status: 'DONE', // Green -> Has Pencil Icon!
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '24101 - Industri Besi dan Baja Dasar',
                sektor: 'Manufaktur',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'C - Industri Pengolahan',
                    '24 - Industri Logam Dasar',
                    '241 - Industri Besi dan Baja Dasar',
                    '2410 - Industri Besi dan Baja Dasar',
                    '24101 - Industri Besi dan Baja Dasar'
                ],
                definisi: 'Produksi baja konstruksi dengan efisiensi tungku pembakaran dan daur ulang skrap.',
                savedAssessment: {
                    prevResult: 'TRANSISI',
                    prevPic: 'Rendra Pratama',
                    prevDate: '30 Sep 2026',
                    hasEmission: 'TIDAK',
                    revenue: 950000000,
                    asset: 1200000000,
                    tscHijau: ['TIDAK', 'YA', 'TIDAK'],
                    tscTransisi: ['YA', 'YA', 'YA', 'YA'],
                    dnsh: ['YA', 'YA', 'YA', 'YA', 'YA'],
                    rmt2a: ['YA', 'YA', 'YA'],
                    rmt2b: ['YA', 'YA'],
                    rmt2c: ['YA', 'YA', 'YA'],
                    social: ['YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA']
                }
            },
            {
                cif: '50000820',
                name: 'PT Nusantara Energi Hijau',
                group: 'CB2',
                status: 'EMPTY',
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '35101 - Pembangkitan Tenaga Listrik',
                sektor: 'Energi dan Ketenagalistrikan',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin',
                    '351 - Ketenagalistrikan',
                    '3510 - Ketenagalistrikan',
                    '35101 - Pembangkitan Tenaga Listrik Hidro & Surya'
                ],
                definisi: 'Pengembangan pembangkit energi terbarukan berbasis surya dan mikrohidro.'
            },
            {
                cif: '50000821',
                name: 'PT Samudera Logistik Nusantara',
                group: 'CB3',
                status: 'DONE',
                kategoriUsaha: 'Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '50111 - Angkutan Laut Dalam Negeri untuk Barang',
                sektor: 'Transportasi dan Pergudangan',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'H - Pengangkutan dan Pergudangan',
                    '50 - Angkutan Perairan',
                    '501 - Angkutan Laut',
                    '5011 - Angkutan Laut Dalam Negeri',
                    '50111 - Angkutan Laut Dalam Negeri untuk Barang'
                ],
                definisi: 'Operasional armada kapal kargo berbahan bakar rendah sulfur dengan sistem optimasi rute.',
                savedAssessment: {
                    prevResult: 'HIJAU',
                    prevPic: 'Nadia Kusuma',
                    prevDate: '01 Okt 2026',
                    hasEmission: 'YA',
                    scope1: 210,
                    scope2: 35,
                    scope3: 90,
                    reduction: 45,
                    verifier: 'YA',
                    tier: 'Tier 2',
                    tscHijau: ['YA', 'YA', 'YA'],
                    tscTransisi: ['YA', 'YA', 'YA', 'YA'],
                    dnsh: ['YA', 'YA', 'YA', 'YA', 'YA'],
                    rmt2a: ['YA', 'YA', 'YA'],
                    rmt2b: ['YA', 'YA'],
                    rmt2c: ['YA', 'YA', 'YA'],
                    social: ['YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA']
                }
            },

            // --- UMKM (SMG) dan debitur Komersial (CM1, CM2) ---
            {
                cif: '50000901',
                name: 'CV Agro Makmur Sejahtera',
                group: 'SMG',
                status: 'EMPTY',
                kategoriUsaha: 'UMKM',
                analisis: 'Analisis SDT',
                kbliCode: '01111 - Pertanian Jagung',
                sektor: 'Pertanian, Kehutanan, dan Perikanan (AFF)',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'A - Pertanian, Kehutanan dan Perikanan (AFF)',
                    '01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI',
                    '011 - Pertanian Tanaman Semusim',
                    '0111 - Pertanian Serealia (Bukan Padi)',
                    '01111 - Pertanian Jagung'
                ],
                definisi: 'Usaha pertanian komoditas jagung skala UMKM menggunakan kerangka Sector-Agnostic Decision Tree (SDT).'
            },
            {
                cif: '50000902',
                name: 'UD Daur Ulang Plastik Mandiri',
                group: 'SMG',
                status: 'DRAFT',
                kategoriUsaha: 'UMKM',
                analisis: 'Analisis SDT',
                kbliCode: '38302 - Pemulihan Material Barang Bukan Logam',
                sektor: 'Pengelolaan Air, Limbah, dan Daur Ulang',
                eoUtama: 'EO 4',
                kbliLevels: [
                    'E - Treatment Air, Treatment Air Limbah, Treatment dan Pemulihan Material Sampah',
                    '38 - Pengumpulan, Treatment dan Pembuangan Limbah dan Sampah serta Aktivitas Pemulihan Material',
                    '383 - Pemulihan Material',
                    '3830 - Pemulihan Material',
                    '38302 - Pemulihan Material Barang Bukan Logam'
                ],
                definisi: 'Pengumpulan dan pencacahan sampah plastik menjadi bijih plastik daur ulang.'
            },
            {
                cif: '50000903',
                name: 'CV Surya Panel UMKM',
                group: 'SMG',
                status: 'DONE',
                kategoriUsaha: 'UMKM',
                analisis: 'Analisis SDT',
                kbliCode: '43211 - Instalasi Listrik',
                sektor: 'Energi dan Ketenagalistrikan',
                eoUtama: 'EO 1',
                kbliLevels: [
                    'F - Konstruksi',
                    '43 - Konstruksi Khusus',
                    '432 - Instalasi Sistem Kelistrikan, Air dan Instalasi Konstruksi Lainnya',
                    '4321 - Instalasi Listrik',
                    '43211 - Instalasi Listrik & Panel Surya Atap'
                ],
                definisi: 'Jasa pemasangan modul fotovoltaik surya atap untuk rumah tangga dan usaha kecil.',
                savedAssessment: {
                    prevResult: 'HIJAU',
                    prevPic: 'Bagus Santoso',
                    prevDate: '02 Okt 2026',
                    hasEmission: 'TIDAK',
                    revenue: 450000000,
                    asset: 600000000,
                    sdtEo: ['YA', 'YA', 'YA'],
                    dnsh: ['YA', 'YA', 'YA', 'YA', 'YA'],
                    rmt2a: ['YA', 'YA', 'YA'],
                    rmt2b: ['YA', 'YA'],
                    rmt2c: ['YA', 'YA', 'YA'],
                    social: ['YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA']
                }
            },
            {
                cif: '50000911',
                name: 'PT Tirta Bersih Komersial',
                group: 'CM1',
                status: 'EMPTY',
                kategoriUsaha: 'Komersial / Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '36001 - Penampungan, Penjernihan dan Penyaluran Air Minum',
                sektor: 'Pengelolaan Air, Limbah, dan Daur Ulang',
                eoUtama: 'EO 3',
                kbliLevels: [
                    'E - Treatment Air, Treatment Air Limbah, Treatment dan Pemulihan Material Sampah',
                    '36 - Treatment Air',
                    '360 - Treatment Air',
                    '3600 - Treatment Air',
                    '36001 - Penampungan, Penjernihan dan Penyaluran Air Minum'
                ],
                definisi: 'Pengelolaan instalasi penjernihan air bersih komersial dengan efisiensi kebocoran pipa.'
            },
            {
                cif: '50000912',
                name: 'PT Kemasan Ramah Alam',
                group: 'CM2',
                status: 'DONE',
                kategoriUsaha: 'Komersial / Non UMKM',
                analisis: 'Analisis TSC',
                kbliCode: '17022 - Industri Kemasan dan Kotak dari Kertas dan Karton',
                sektor: 'Manufaktur',
                eoUtama: 'EO 4',
                kbliLevels: [
                    'C - Industri Pengolahan',
                    '17 - Industri Kertas dan Barang dari Kertas',
                    '170 - Industri Kertas dan Barang dari Kertas',
                    '1702 - Industri Kertas dan Papan Kertas Bergelombang dan Wadah dari Kertas',
                    '17022 - Industri Kemasan dan Kotak dari Kertas dan Karton Daur Ulang'
                ],
                definisi: 'Produksi kemasan karton biodegradable berbahan baku kertas daur ulang bersertifikat FSC.',
                savedAssessment: {
                    prevResult: 'TRANSISI',
                    prevPic: 'Fajar Nugroho',
                    prevDate: '03 Okt 2026',
                    hasEmission: 'YA',
                    scope1: 85,
                    scope2: 140,
                    scope3: 210,
                    reduction: 30,
                    verifier: 'TIDAK',
                    tier: 'Tier 3',
                    sdtEo: ['YA', 'YA', 'YA'],
                    dnsh: ['TIDAK', 'YA', 'YA', 'YA', 'YA'],
                    rmt2a: ['TIDAK', 'YA', 'YA'],
                    rmt2b: ['TIDAK', 'TIDAK'],
                    rmt2c: ['YA', 'YA', 'YA'],
                    social: ['YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA', 'YA']
                }
            },

            // --- KONSUMTIF (PFG (CF1), MAG (CF2)) -> SLIDE 7 NAMES ---
            {
                cif: '60000101',
                name: 'EKY ARDA NUGROHO',
                group: 'PFG (CF1)',
                status: 'EMPTY', // Grey
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2a', // Rumah Berkelanjutan
                kbliCode: KONSUMTIF_CATEGORY_META['2a'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2a'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2a'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2a'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2a'].definisi
            },
            {
                cif: '60000102',
                name: 'ZAKY ABID HUSAIN',
                group: 'PFG (CF1)',
                status: 'EMPTY', // Grey
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2b', // Kendaraan Listrik
                kbliCode: KONSUMTIF_CATEGORY_META['2b'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2b'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2b'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2b'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2b'].definisi
            },
            {
                cif: '60000103',
                name: 'ALI KUSUMA DARMAWAN',
                group: 'PFG (CF1)',
                status: 'EMPTY', // Grey
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2c', // Produk Ramah Lingkungan
                kbliCode: KONSUMTIF_CATEGORY_META['2c'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2c'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2c'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2c'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2c'].definisi
            },
            {
                cif: '60000104',
                name: 'ASYRAFFI MALIK WARDANA',
                group: 'PFG (CF1)',
                status: 'DRAFT', // Yellow
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2a',
                kbliCode: KONSUMTIF_CATEGORY_META['2a'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2a'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2a'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2a'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2a'].definisi
            },
            {
                cif: '60000105',
                name: 'DAFFA DARLY FIRMAWAN',
                group: 'PFG (CF1)',
                status: 'DRAFT', // Yellow
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2b',
                kbliCode: KONSUMTIF_CATEGORY_META['2b'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2b'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2b'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2b'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2b'].definisi
            },
            {
                cif: '60000106',
                name: 'YOGA KAMARUN',
                group: 'PFG (CF1)',
                status: 'DONE', // Green -> Has Pencil Icon!
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2a',
                kbliCode: KONSUMTIF_CATEGORY_META['2a'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2a'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2a'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2a'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2a'].definisi,
                savedAssessment: {
                    prevResult: 'HIJAU',
                    prevPic: 'Siti Aminah',
                    prevDate: '04 Okt 2026',
                    hasEmission: 'TIDAK',
                    revenue: 300000000,
                    asset: 750000000,
                    konsumtifAnswers: ['YA', 'YA', 'YA']
                }
            },
            {
                cif: '60000107',
                name: 'FAREL MULYO SITEPU',
                group: 'PFG (CF1)',
                status: 'DONE', // Green -> Has Pencil Icon!
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2b',
                kbliCode: KONSUMTIF_CATEGORY_META['2b'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2b'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2b'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2b'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2b'].definisi,
                savedAssessment: {
                    prevResult: 'HIJAU',
                    prevPic: 'Siti Aminah',
                    prevDate: '05 Okt 2026',
                    hasEmission: 'TIDAK',
                    revenue: 420000000,
                    asset: 650000000,
                    konsumtifAnswers: ['YA', 'YA', 'YA']
                }
            },
            {
                cif: '60000108',
                name: 'KUSUMA UNKNOWN',
                group: 'MAG (CF2)',
                status: 'DONE', // Green -> Has Pencil Icon!
                kategoriUsaha: 'Konsumtif / Perorangan',
                analisis: 'Analisis Konsumtif',
                konsumtifCat: '2c',
                kbliCode: KONSUMTIF_CATEGORY_META['2c'].kbliCode,
                sektor: KONSUMTIF_CATEGORY_META['2c'].sektor,
                eoUtama: KONSUMTIF_CATEGORY_META['2c'].eoUtama,
                kbliLevels: KONSUMTIF_CATEGORY_META['2c'].kbliLevels,
                definisi: KONSUMTIF_CATEGORY_META['2c'].definisi,
                savedAssessment: {
                    prevResult: 'HIJAU',
                    prevPic: 'Rendra Pratama',
                    prevDate: '06 Okt 2026',
                    hasEmission: 'TIDAK',
                    revenue: 250000000,
                    asset: 400000000,
                    konsumtifAnswers: ['YA', 'YA', 'YA']
                }
            }
        ];

        // -------------------------------------------------------------------------
        // 2. CRITERIA QUESTION BANKS (EXACT TEXT FROM PPT SLIDES 11 - 17)
        // -------------------------------------------------------------------------
        const CRITERIA_BANK = {
            TSC_HIJAU: {
                title: 'Tujuan EO Utama - Klasifikasi Hijau',
                subtitle: 'Evaluasi pemenuhan kriteria teknis Hijau pada Environmental Objective (EO) Utama.',
                items: [
                    'Memperoleh sertifikasi di tingkat nasional atau internasional yang selaras dengan standar yang diakui secara internasional;',
                    'Menyediakan IFMP yang menjelaskan bentuk penerapan semua praktik inti yang berlaku dan relevan, atau sebanyak mungkin yang dapat diterapkan, untuk memastikan keselarasan dengan sertifikasi yang menjadi proksi. Penerapan praktik non-inti bersifat opsional;',
                    'Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK di aktivitas pertanian tanaman semusim dan tahunan, mengikuti standar akuntansi karbon nasional maupun internasional untuk akuntansi karbon berbasis proyek atau berbasis organisasi. Penilaian GRK tidak perlu diverifikasi oleh pihak ketiga atau eksternal. Kriteria 3 dianggap terpenuhi jika penilaian GRK telah tercakup dalam IFMP sebagaimana dimaksud pada Kriteria 2, atau dalam sertifikasi sebagaimana dimaksud pada Kriteria 1.'
                ]
            },
            TSC_TRANSISI: {
                title: 'Tujuan EO Utama - Klasifikasi Transisi',
                subtitle: 'Karena EO Utama Hijau belum terpenuhi, evaluasi rencana transisi dalam kurun waktu 5 tahun.',
                items: [
                    'Menyediakan Rencana Aksi IFMP yang menjelaskan bentuk transformasi/transisi yang akan dilakukan. Rencana Aksi IFMP berisi rencana kerja dengan batas waktu yang jelas untuk memperoleh sertifikat di tingkat nasional atau internasional yang selaras dengan standar yang diakui secara internasional (Sertifikat didefinisikan pada Bagian C Buku TKBI Versi 3);',
                    'Menyediakan Rencana Aksi IFMP dengan batas waktu yang jelas yang bertujuan untuk menerapkan semua praktik inti yang relevan, atau sebanyak mungkin yang dapat diterapkan, untuk memastikan keselarasan dengan sertifikasi yang menjadi proksi. Penerapan praktik non-inti bersifat opsional;',
                    'Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK di Aktivitas Pertanian Tanaman Semusim dan Tahunan, mengikuti standar akuntansi karbon nasional maupun internasional untuk akuntansi karbon berbasis proyek atau berbasis organisasi. Penilaian GRK tidak perlu diverifikasi oleh pihak ketiga atau eksternal. Kriteria (3) dianggap terpenuhi jika penilaian GRK termasuk dalam Rencana Aksi IFMP sebagaimana dimaksud dalam Kriteria (2) atau dalam sertifikasi yang ingin dicapai sebagaimana dimaksud dalam Kriteria (1);',
                    'Aktivitas dapat tetap berada pada klasifikasi "Transisi" selama 5 tahun kalender setelah klasifikasi "Transisi" pertama kali didapatkan atau hingga masa berlaku klasifikasi "Transisi" telah berakhir (jika relevan), yang mana yang tercapai lebih dahulu. Dalam kurun penilaian setelah masa 5 tahun kalender, Aktivitas harus bertransisi ke klasifikasi "Hijau" atau akan diklasifikasikan ulang menjadi "Tidak Memenuhi Klasifikasi" apabila Aktivitas tidak bisa bertransisi ke "Hijau".'
                ]
            },
            SDT_EO: {
                title: 'Penilaian EO Utama (SDT - Sector-Agnostic Decision Tree)',
                subtitle: 'Jika kriteria EO Utama SDT tidak terpenuhi, maka aktivitas langsung diklasifikasikan Tidak Memenuhi Klasifikasi.',
                items: [
                    'Aktivitas ekonomi debitur berkontribusi secara substansial terhadap pencapaian tujuan lingkungan hidup (EO Utama) sesuai parameter teknis sektor UMKM/Komersial yang berlaku;',
                    'Memiliki bukti perizinan usaha/lingkungan dasar (NIB, SPPL, atau dokumen pengelolaan lingkungan sesuai skala usaha) yang masih berlaku;',
                    'Memiliki pencatatan operasional usaha yang dapat diverifikasi untuk memantau efisiensi penggunaan sumber daya dan pengendalian dampak lingkungan.'
                ]
            },
            DNSH: {
                groups: [
                    {
                        header: 'Kriteria DNSH - EO1',
                        subHeader: 'Aktivitas yang sudah di lakukan',
                        items: [
                            'Memiliki rencana untuk mengelola dan meminimalisasi emisi sekurang-kurangnya Scope 1 dan Scope 2 dari Aktivitas terkait;',
                            'Memiliki rencana mitigasi lain yang secara prinsip tidak berdampak buruk terhadap EO1.'
                        ]
                    },
                    {
                        header: 'Kriteria DNSH - EO2',
                        subHeader: 'Melakukan Climate Risk and Vulnerability Assessment (CRVA) atau melakukan langkah-langkah paling sedikit sebagai berikut:',
                        items: [
                            'Melakukan pengumpulan data terkait kejadian iklim ekstrem historis, proyeksi perubahan iklim dan kondisi kerentanan (keterpaparan, sensitivitas, dan kapasitas adaptasi), serta melakukan penilaian risiko. (Sumber data dapat menggunakan aplikasi Sistem Informasi Data Indeks Kerentanan (SIDIK) yang dimiliki oleh Kementerian Lingkungan Hidup dan Kehutanan Republik Indonesia, atau sumber lainnya). Dokumen berupa: Feasibility Study/UKL-UPL/AMDAL/dokumen kajian lingkungan sejenis;',
                            'Menyusun dan melakukan aksi adaptasi (kriteria tambahan). (contoh: membuat drainase, membangun jalan bukan aspal, pengolahan sampah). Dokumen berupa rencana aksi adaptasi dan pemantauan implementasi berkala.'
                        ]
                    },
                    {
                        header: 'Kriteria DNSH - EO3',
                        subHeader: 'Memiliki PROPER minimal BIRU atau memenuhi kriteria berikut:',
                        items: [
                            'Memiliki EIA/ESIA Persetujuan Lingkungan dapat berupa dokumen AMDAL (Analisis Mengenai Dampak Lingkungan Hidup)/UKL-UPL (Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan)/SPPL (Surat Pernyataan Kesanggupan Pengelolaan dan Pemantauan Lingkungan Hidup);'
                        ]
                    }
                ]
            },
            RMT_2A: {
                header: 'RMT 2a - Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian.',
                subHeader: 'Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian.',
                items: [
                    'Apakah aktivitas ekonomi memulihkan dampak negatif melalui berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain untuk mengurangi dampak negatif yang timbul',
                    'Apakah tindakan yang dilakukan berkontribusi terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)',
                    'Jika aktivitas ekonomi tersebut baru dan belum dimulai, apakah telah terdapat rencana upaya perbaikan dalam mengatasi potensi kerugian/dampak negatif yang mungkin timbul ke depan'
                ]
            },
            RMT_2B: {
                header: 'RMT 2b - Aktivitas ekonomi tidak lagi merugikan/berdampak negatif terhadap EO lainnya.',
                subHeader: 'Memastikan aktivitas ekonomi tidak lagi menimbulkan kerugian signifikan bagi EO lain pada saat penilaian.',
                items: [
                    'Apakah hasil pemantauan lingkungan membuktikan bahwa dampak negatif sebelumnya telah dipulihkan sehingga tidak lagi merugikan EO lainnya;',
                    'Apakah seluruh baku mutu lingkungan (air, udara, limbah, dan lahan) saat ini telah terpenuhi sesuai ketentuan peraturan perundang-undangan.'
                ]
            },
            RMT_2C: {
                header: 'RMT 2c - Belum ada upaya perbaikan dan masih merugikan.',
                subHeader: 'Dalam hal belum terdapat upaya perbaikan atau masih merugikan/berdampak negatif terhadap EO lainnya, maka perlu ditetapkan rencana upaya perbaikan yang konkrit guna mengatasi kerugian/dampak negatif residual dalam jangka waktu tertentu (misalnya dalam 5 tahun)?.',
                items: [
                    'Apakah terdapat upaya perbaikan yang direncanakan sesuai dengan jangka waktu yang ditentukan?',
                    'Apakah upaya perbaikan dan penilaian yang dilakukan telah tepat/proporsional berdasarkan skala operasi bisnis dan tolok ukur industri?',
                    'Siapa saja pemangku kepentingan yang terlibat secara langsung dalam rantai pasok aktivitas ekonomi tersebut? Tindakan apa saja yang telah diusulkan dan kontribusinya terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?'
                ]
            },
            SOCIAL: {
                groups: [
                    {
                        header: 'Kriteria Aspek Sosial - Perlindungan dan Penghormatan Hak Asasi Manusia',
                        subHeader: 'Entitas memiliki kebijakan atau pedoman yang menjunjung tinggi hak asasi manusia di lingkungan kerja.',
                        items: [
                            'Kebebasan berserikat dan pengakuan efektif atas hak untuk berunding bersama.',
                            'Penghapusan segala bentuk kerja paksa atau kerja wajib*.',
                            'Penghapusan efektif pekerja anak*.',
                            'Penghapusan diskriminasi dalam pekerjaan dan jabatan*.',
                            'Lingkungan kerja yang aman, selamat dan sehat*.'
                        ]
                    },
                    {
                        header: 'Kriteria Aspek Sosial - Ketenagakerjaan & K3',
                        subHeader: 'Entitas menerapkan praktik untuk menjaga kesehatan dan keselamatan kerja.',
                        items: [
                            'Pemenuhan Norma Keselamatan dan Kesehatan Kerja (K3) dan/atau Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).',
                            'Setiap pekerja yang mengalami Kecelakaan Kerja (KK) atau Penyakit Akibat Kerja (PAK) maupun penyakit lainnya mendapatkan pelayanan kesehatan secara memadai (sesuai ketentuan).',
                            'Setiap pekerja yang menjadi korban KK atau PAK mendapatkan kompensasi berupa pelayanan kesehatan maupun kompensasi lainnya sesuai peraturan perundang-undangan.'
                        ]
                    }
                ]
            }
        };

        // -------------------------------------------------------------------------
        // 3. CENTRALIZED APPLICATION STATE
        // -------------------------------------------------------------------------
        let appState = {
            selectedGroupCode: 'CB1',
            selectedRegion: 'Jakarta 1',
            selectedArea: 'Area 2',
            selectedCabang: 'Cabang 3 Kelapa Gading',
            selectedDebtorCif: null,
            isUpdateMode: false,
            updateReason: '',
            previousResultSnapshot: null,

            // Stage 2: Emission State
            hasEmission: null, // 'YA' | 'TIDAK'
            emission: {
                scope1: 0,
                scope2: 0,
                scope3: 0,
                reduction: 0,
                total: 0,
                financedTotal: 0,
                verifier: '',
                tier: '',
                revenue: 800000000,
                asset: 1000000000
            },

            // Stage 3+: Criteria Step & Answers
            currentCriteriaStep: 'TSC_HIJAU',
            stepHistoryStack: [],
            konsumtifCategory: '2a', // '2a' | '2b' | '2c'
            answers: {
                TSC_HIJAU: [null, null, null],
                TSC_TRANSISI: [null, null, null, null],
                SDT_EO: [null, null, null],
                KONSUMTIF_EO: [null, null, null],
                DNSH: [null, null, null, null, null],
                RMT_2A: [null, null, null],
                RMT_2B: [null, null],
                RMT_2C: [null, null, null],
                SOCIAL: [null, null, null, null, null, null, null, null]
            },

            // Final Outcome
            finalClassification: 'TRANSISI', // 'HIJAU' | 'TRANSISI' | 'TIDAK MEMENUHI KLASIFIKASI'
            evaluatedPositions: []
        };

        function getSelectedGroupObj() {
            return GROUP_DEFINITIONS.find(g => g.code === appState.selectedGroupCode) || GROUP_DEFINITIONS[0];
        }

        function getSelectedDebtorObj() {
            if (!appState.selectedDebtorCif) return null;
            return DEBTORS_DB.find(d => d.cif === appState.selectedDebtorCif) || null;
        }

        function getFlowType() {
            const d = getSelectedDebtorObj();
            const grp = getSelectedGroupObj();
            const analisis = d ? d.analisis : grp.analisisDefault;
            if (analisis.includes('Konsumtif')) return 'KONSUMTIF';
            if (analisis.includes('SDT')) return 'SDT';
            return 'TSC';
        }

        // -------------------------------------------------------------------------
        // 4. STAGE 1: GROUP, HIERARCHY & COLOR-CODED DEBTOR DROPDOWN RENDERERS
        // -------------------------------------------------------------------------
        function renderGroupOptions() {
            const query = (document.getElementById('groupSearchInput').value || '').trim().toLowerCase();
            const listEl = document.getElementById('groupOptionsList');

            const filtered = GROUP_DEFINITIONS.filter(g => g.code === appState.selectedGroupCode && (g.code.toLowerCase().includes(query) || g.label.toLowerCase().includes(query)));

            listEl.innerHTML = filtered.map(g => {
                const isSelected = g.code === appState.selectedGroupCode;
                return `
          <button
            type="button"
            onclick="selectGroup('${g.code}')"
            class="w-full px-3.5 py-2.5 text-left flex items-center justify-between border-0 cursor-pointer transition-colors ${isSelected ? 'bg-[#006072] text-white' : 'bg-slate-200/80 hover:bg-teal-100 text-slate-900'}"
          >
            <span>${g.label}</span>
            <span class="text-[10px] px-2 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-700'}">${g.analisisDefault}</span>
          </button>
        `;
            }).join('');
        }

        function selectGroup(groupCode, keepDebtor = false) {
            appState.selectedGroupCode = groupCode;
            document.getElementById('selectedGroupLabel').textContent = groupCode;
            closeAllDropdowns();

            // Sync top-right SSO dropdown if option exists
            const headerSelect = document.getElementById('ssoGroupSwitch');
            if (headerSelect && Array.from(headerSelect.options).some(o => o.value === groupCode)) {
                headerSelect.value = groupCode;
            }

            const grp = getSelectedGroupObj();
            const regRow = document.getElementById('regionFieldRow');
            const areaRow = document.getElementById('areaFieldRow');
            const cabRow = document.getElementById('cabangFieldRow');
            const konsRow = document.getElementById('konsumtifCategoryRow');

            if (grp.type === 'WHOLESALE') {
                regRow.classList.add('is-hidden'); areaRow.classList.add('is-hidden'); cabRow.classList.add('is-hidden'); konsRow.classList.add('is-hidden');
                document.getElementById('eoUtamaFieldLabel').textContent = 'EO Utama dari TSC';
            } else if (grp.type === 'COMMERCIAL') {
                regRow.classList.remove('is-hidden'); areaRow.classList.add('is-hidden'); cabRow.classList.add('is-hidden'); konsRow.classList.add('is-hidden');
                document.getElementById('eoUtamaFieldLabel').textContent = 'EO Utama';
            } else if (grp.type === 'UMKM') {
                regRow.classList.remove('is-hidden'); areaRow.classList.remove('is-hidden'); cabRow.classList.add('is-hidden'); konsRow.classList.add('is-hidden');
                document.getElementById('eoUtamaFieldLabel').textContent = 'EO Utama dari SDT';
            } else {
                regRow.classList.remove('is-hidden');
                areaRow.classList.remove('is-hidden');
                cabRow.classList.remove('is-hidden');
                konsRow.classList.remove('is-hidden');
                document.getElementById('eoUtamaFieldLabel').textContent = 'EO Utama dari Konsumtif';
            }

            if (!keepDebtor) {
                appState.selectedDebtorCif = null;
                exitUpdateModeUIOnly();
                document.getElementById('selectedDebtorLabel').textContent = 'Nama Debitur';
                document.getElementById('autoKategoriUsaha').textContent = grp.kategoriUsaha;
                document.getElementById('autoAnalisisSelanjutnya').textContent = grp.analisisDefault;
                document.getElementById('autoKonsumtifSector').textContent = '-';
                document.getElementById('autoKodeKbli').textContent = '-';
                document.getElementById('autoSektor').textContent = '-';
                document.getElementById('autoEoUtama').textContent = '-';
                document.getElementById('btnStage1Next').disabled = true;
            }

            renderDebtorOptions();
        }

        function hydrateUnitBusinessAccount() {
            const fallback = { groupCode: 'CB1', fullName: 'Rendra Pratama', email: 'dept1.cb1g@bank.co.id' };
            let session = fallback;
            try {
                const raw = sessionStorage.getItem('tkbi_auth_session') || localStorage.getItem('tkbi_auth_session');
                if (raw) session = { ...fallback, ...JSON.parse(raw) };
            } catch (e) { session = fallback; }
            const groupRaw = String(session.groupCode || session.unitCode || session.group || session.roleGroup || 'CB1').toUpperCase();
            const groupCode = groupRaw.includes('CB2') ? 'CB2' : groupRaw.includes('CB3') ? 'CB3' : groupRaw.includes('CM2') ? 'CM2' : groupRaw.includes('CM1') ? 'CM1' : groupRaw.includes('SMG') ? 'SMG' : (groupRaw.includes('PFA') || groupRaw.includes('PFG') || groupRaw.includes('CF1')) ? 'PFA' : groupRaw.includes('MAG') || groupRaw.includes('CF2') ? 'MAG' : 'CB1';
            const name = (session.fullName || fallback.fullName).replace(/\s*\(.*?\)\s*/g, '').trim();
            const email = session.email || session.userEmail || fallback.email;
            const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0].toUpperCase()).join('') || 'RP';
            appState.selectedGroupCode = groupCode;
            document.getElementById('headerAvatarInitials').textContent = initials;
            document.getElementById('headerUserTitle').textContent = name;
            document.getElementById('headerUserSubtitle').textContent = `Unit Bisnis • ${groupCode}`;
            document.getElementById('accountMenuName').textContent = name;
            document.getElementById('accountMenuEmail').textContent = email;
            document.getElementById('accountMenuUnit').textContent = `UNIT BISNIS • ${groupCode}`;
            selectGroup(groupCode, false);
        }

        function toggleAccountMenu() {
            const panel = document.getElementById('accountMenuPanel');
            const button = document.getElementById('accountMenuBtn');
            const willOpen = panel.hidden;
            panel.hidden = !willOpen;
            button.setAttribute('aria-expanded', String(willOpen));
            document.getElementById('accountMenuChevron').style.transform = willOpen ? 'rotate(180deg)' : '';
        }

        function handleLogout() {
            try { localStorage.removeItem('tkbi_auth_session'); sessionStorage.removeItem('tkbi_auth_session'); } catch (e) { }
            window.location.href = '../index.html';
        }


        function renderHierarchyOptions(level) {
            const map = {
                REGION: { inputId: 'regionSearchInput', listId: 'regionOptionsList', current: appState.selectedRegion },
                AREA: { inputId: 'areaSearchInput', listId: 'areaOptionsList', current: appState.selectedArea },
                CABANG: { inputId: 'cabangSearchInput', listId: 'cabangOptionsList', current: appState.selectedCabang }
            };
            const cfg = map[level];
            const q = (document.getElementById(cfg.inputId).value || '').trim().toLowerCase();
            const items = HIERARCHY_OPTIONS[level].filter(v => v.toLowerCase().includes(q));

            document.getElementById(cfg.listId).innerHTML = items.map(val => {
                const active = val === cfg.current;
                return `
          <button
            type="button"
            onclick="selectHierarchyValue('${level}', '${val}')"
            class="w-full px-3.5 py-2 text-left border-0 cursor-pointer ${active ? 'bg-[#006072] text-white' : 'bg-slate-200/80 hover:bg-teal-100 text-slate-900'}"
          >
            ${val}
          </button>
        `;
            }).join('');
        }

        function selectHierarchyValue(level, val) {
            if (level === 'REGION') {
                appState.selectedRegion = val;
                document.getElementById('selectedRegionLabel').textContent = val;
            } else if (level === 'AREA') {
                appState.selectedArea = val;
                document.getElementById('selectedAreaLabel').textContent = val;
            } else if (level === 'CABANG') {
                appState.selectedCabang = val;
                document.getElementById('selectedCabangLabel').textContent = val;
            }
            closeAllDropdowns();
        }

        function renderDebtorOptions() {
            const q = (document.getElementById('debtorSearchInput').value || '').trim().toLowerCase();
            const listEl = document.getElementById('debtorOptionsList');
            const grpCode = appState.selectedGroupCode;

            const matching = DEBTORS_DB.filter(d => {
                const selectedGroup = getSelectedGroupObj();
                const sameGroup = (selectedGroup.dataGroups || [grpCode]).includes(d.group) || d.group === grpCode;
                const matchesSearch = !q || d.name.toLowerCase().includes(q) || (d.loan || '').toLowerCase().includes(q);
                return sameGroup && matchesSearch;
            });

            if (matching.length === 0) {
                listEl.innerHTML = `
          <div class="p-4 text-center text-slate-500 font-medium bg-slate-100">
            Tidak ditemukan debitur untuk grup <strong>${grpCode}</strong> dengan kata kunci tersebut.
          </div>
        `;
                return;
            }

            listEl.innerHTML = matching.map(d => {
                let rowClass = 'debtor-row-empty';
                let statusTag = 'Belum diisi';
                let pencilBtnHTML = '';

                if (d.status === 'DRAFT') {
                    rowClass = 'debtor-row-draft';
                    statusTag = 'Drafting';
                } else if (d.status === 'DONE') {
                    rowClass = 'debtor-row-done';
                    statusTag = 'Selesai';
                    // ONLY DONE (GREEN) DEBTORS GET THE WHITE PENCIL ICON FOR UPDATE SUB-MENU!
                    pencilBtnHTML = `
            <button
              type="button"
              onclick="event.stopPropagation(); launchUpdateAssessmentMode('${d.cif}')"
              class="p-1.5 rounded-lg bg-emerald-700/30 hover:bg-emerald-800/50 text-white border-0 cursor-pointer inline-flex items-center justify-center transition-colors"
              title="Update Penilaian Nasabah (${d.name})"
              aria-label="Update Penilaian ${d.name}"
            >
              <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
              </svg>
            </button>
          `;
                }

                return `
          <div
            onclick="selectDebtor('${d.cif}')"
            class="${rowClass} px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors"
          >
            <div class="flex items-center gap-2 min-w-0">
              <span class="truncate font-extrabold">${d.name}</span>
              <span class="text-[10px] font-mono opacity-80 shrink-0">(${d.loan || d.cif})</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-white/40 font-extrabold">${statusTag}</span>
              ${pencilBtnHTML}
            </div>
          </div>
        `;
            }).join('');
        }

        function applyDebtorDataToState(debtor, isUpdate) {
            appState.selectedDebtorCif = debtor.cif;
            appState.isUpdateMode = isUpdate;

            document.getElementById('selectedDebtorLabel').textContent = `${debtor.name} (${debtor.loan || debtor.cif})`;
            document.getElementById('autoKategoriUsaha').textContent = debtor.kategoriUsaha;
            document.getElementById('autoAnalisisSelanjutnya').textContent = debtor.analisis;
            if (getSelectedGroupObj().type === 'COMMERCIAL') {
                document.getElementById('eoUtamaFieldLabel').textContent = 'EO Utama dari ' + getFlowType();
            }
            document.getElementById('autoKodeKbli').textContent = debtor.kbliCode;
            document.getElementById('autoSektor').textContent = debtor.sektor;
            document.getElementById('autoEoUtama').textContent = debtor.eoUtama;

            if (debtor.konsumtifCat && KONSUMTIF_CATEGORY_META[debtor.konsumtifCat]) {
                appState.konsumtifCategory = debtor.konsumtifCat;
                document.getElementById('autoKonsumtifSector').textContent = KONSUMTIF_CATEGORY_META[debtor.konsumtifCat].title;
            }

            document.getElementById('btnStage1Next').disabled = false;

            // Reset or load saved answers
            resetAnswersBlank();

            if (debtor.savedAssessment) {
                const sa = debtor.savedAssessment;
                appState.hasEmission = sa.hasEmission || 'YA';
                if (sa.hasEmission === 'YA') {
                    appState.emission.scope1 = sa.scope1 ?? 0;
                    appState.emission.scope2 = sa.scope2 ?? 0;
                    appState.emission.scope3 = sa.scope3 ?? 0;
                    appState.emission.reduction = sa.reduction ?? 0;
                    appState.emission.verifier = sa.verifier || 'YA';
                    appState.emission.tier = sa.tier || 'Tier 1';
                } else {
                    appState.emission.revenue = sa.revenue ?? 800000000;
                    appState.emission.asset = sa.asset ?? 1000000000;
                }

                if (sa.tscHijau) appState.answers.TSC_HIJAU = [...sa.tscHijau];
                if (sa.tscTransisi) appState.answers.TSC_TRANSISI = [...sa.tscTransisi];
                if (sa.sdtEo) appState.answers.SDT_EO = [...sa.sdtEo];
                if (sa.konsumtifAnswers) appState.answers.KONSUMTIF_EO = [...sa.konsumtifAnswers];
                if (sa.dnsh) appState.answers.DNSH = [...sa.dnsh];
                if (sa.rmt2a) appState.answers.RMT_2A = [...sa.rmt2a];
                if (sa.rmt2b) appState.answers.RMT_2B = [...sa.rmt2b];
                if (sa.rmt2c) appState.answers.RMT_2C = [...sa.rmt2c];
                if (sa.social) appState.answers.SOCIAL = [...sa.social];
            } else {
                appState.hasEmission = null;
                appState.emission = {
                    scope1: 0, scope2: 0, scope3: 0, reduction: 0,
                    total: 0, financedTotal: 0, verifier: '', tier: '',
                    revenue: 800000000, asset: 1000000000
                };
            }
        }

        function selectDebtor(cif) {
            const debtor = DEBTORS_DB.find(d => d.cif === cif);
            if (!debtor) return;

            closeAllDropdowns();
            exitUpdateModeUIOnly();
            applyDebtorDataToState(debtor, false);

            if (debtor.status === 'DONE') {
                showToast(`Debitur "${debtor.name}" sudah pernah dinilai. Klik ikon pensil (✎) pada dropdown jika ingin melakukan Update Penilaian.`, 'info');
            } else if (debtor.status === 'DRAFT') {
                showToast(`Memuat draf penilaian untuk "${debtor.name}". Klik Selanjutnya untuk melanjutkan.`, 'info');
            }
        }

        // -------------------------------------------------------------------------
        // 5. SUB-MENU: UPDATE PENILAIAN NASABAH (VIA PENCIL ICON ON GREEN DEBTOR)
        // -------------------------------------------------------------------------
        function launchUpdateAssessmentMode(cif) {
            const debtor = DEBTORS_DB.find(d => d.cif === cif);
            if (!debtor || debtor.status !== 'DONE') return;

            closeAllDropdowns();
            applyDebtorDataToState(debtor, true);
            appState.updateReason = '';
            appState.previousResultSnapshot = debtor.savedAssessment ? debtor.savedAssessment.prevResult : 'TRANSISI';

            // Update Breadcrumb & Header
            document.getElementById('breadcrumbCurrent').textContent = 'Update Penilaian Nasabah';
            document.getElementById('headerPageTitle').textContent = 'Sub-Menu Update Penilaian Nasabah (Re-Assessment)';

            // Populate Update Banner
            const sa = debtor.savedAssessment || { prevResult: 'TRANSISI', prevPic: 'Asyrafi Malik Ibrahim', prevDate: '28 Sep 2026' };
            document.getElementById('updatePrevBadge').textContent = `Klasifikasi Sebelumnya: ${sa.prevResult}`;
            document.getElementById('updateDebtorHeading').textContent = `Memperbarui Penilaian: ${debtor.name} (${debtor.group} • CIF ${debtor.customerCif || debtor.cif} • LD ${debtor.loan || debtor.cif})`;
            document.getElementById('updatePrevMeta').textContent = `Penilai Sebelumnya: ${sa.prevPic} • Tanggal Penilaian Awal: ${sa.prevDate}`;
            document.getElementById('updateReasonInput').value = '';
            document.getElementById('updateModeBanner').classList.remove('is-hidden');

            // Change Final Submit Button label
            document.getElementById('btnFinishAssessment').innerHTML = '<span>Simpan &amp; Kirim Update</span>';

            // Jump directly to Stage 2 (Emission) so user can edit emissions or jump to Criteria
            goToStage(2);
            showToast(`Mode Update Penilaian aktif untuk ${debtor.name}. Silakan ubah data emisi atau kriteria.`, 'info');
        }

        function exitUpdateModeUIOnly() {
            appState.isUpdateMode = false;
            appState.updateReason = '';
            document.getElementById('updateModeBanner').classList.add('is-hidden');
            document.getElementById('updateComparisonBox').classList.add('is-hidden');
            document.getElementById('breadcrumbCurrent').textContent = 'Form Penilaian TKBI';
            document.getElementById('headerPageTitle').textContent = 'Form Penilaian Taksonomi Keuangan Berkelanjutan Indonesia';
            document.getElementById('btnFinishAssessment').innerHTML = '<span>Selesai</span>';
        }

        function cancelUpdateMode() {
            exitUpdateModeUIOnly();
            resetToStage1();
            showToast('Mode Update Penilaian dibatalkan.', 'info');
        }

        // -------------------------------------------------------------------------
        // 6. STAGE NAVIGATION & SHARED DEBTOR SUMMARY SYNC
        // -------------------------------------------------------------------------
        function hideAllMainStages() {
            document.getElementById('stage1Section').classList.add('is-hidden');
            document.getElementById('stage2EmissionSection').classList.add('is-hidden');
            document.getElementById('stage3CriteriaSection').classList.add('is-hidden');
            document.getElementById('stage4SummarySection').classList.add('is-hidden');
            document.getElementById('stage4ReportDetailSection').classList.add('is-hidden');
        }

        function populateSharedDebtorSummary() {
            const d = getSelectedDebtorObj();
            if (!d) return;

            document.getElementById('sumNamaDebitur').textContent = d.name;
            document.getElementById('sumNamaGrup').textContent = d.group;
            document.getElementById('sumKategoriUsaha').textContent = d.kategoriUsaha;
            document.getElementById('sumSektor').textContent = d.sektor;
            document.getElementById('sumEoUtama').textContent = d.eoUtama;
            document.getElementById('sumKodeKbli').textContent = d.kbliCode;
            document.getElementById('sumDefinisi').textContent = d.definisi;
            document.getElementById('sumMetodeAnalisis').textContent = d.analisis;
        }

        function resetToStage1() {
            hideAllMainStages();
            document.getElementById('sharedDebtorSummaryCard').classList.add('is-hidden');
            document.getElementById('stage1Section').classList.remove('is-hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function goToStage(stageNum) {
            const d = getSelectedDebtorObj();
            if (!d) {
                showToast('Silakan pilih NAMA DEBITUR terlebih dahulu.', 'info');
                return;
            }

            hideAllMainStages();
            populateSharedDebtorSummary();

            if (stageNum === 2) {
                document.getElementById('sharedDebtorSummaryCard').classList.remove('is-hidden');
                document.getElementById('currentStageStepBadge').textContent = 'Tahap 2 • Data Emisi GRK';
                document.getElementById('stage2EmissionSection').classList.remove('is-hidden');
                syncStage2EmissionUI();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // -------------------------------------------------------------------------
        // 7. STAGE 2: EMISSION DATA INPUT & PROJECTION CALCULATOR (SLIDES 8-10)
        // -------------------------------------------------------------------------
        function syncStage2EmissionUI() {
            const radios = document.querySelectorAll('input[name="hasEmissionRadio"]');
            radios.forEach(r => { r.checked = (r.value === appState.hasEmission); });

            const formYa = document.getElementById('emissionFormYa');
            const formTidak = document.getElementById('emissionFormTidak');
            const nextBtn = document.getElementById('btnStage2Next');

            if (appState.hasEmission === 'YA') {
                formYa.classList.remove('is-hidden');
                formTidak.classList.add('is-hidden');
                nextBtn.disabled = false;

                document.getElementById('emScope1Input').value = appState.emission.scope1;
                document.getElementById('emScope2Input').value = appState.emission.scope2;
                document.getElementById('emScope3Input').value = appState.emission.scope3;
                document.getElementById('emReductionInput').value = appState.emission.reduction;
                document.getElementById('emVerifierSelect').value = appState.emission.verifier || 'YA';
                document.getElementById('emTierSelect').value = appState.emission.tier || 'Tier 1';
                recalcEmissionYa();
            } else if (appState.hasEmission === 'TIDAK') {
                formTidak.classList.remove('is-hidden');
                formYa.classList.add('is-hidden');
                nextBtn.disabled = false;

                document.getElementById('projRevenueInput').value = appState.emission.revenue || 800000000;
                document.getElementById('projAssetInput').value = appState.emission.asset || 1000000000;
                recalcEmissionProjected();
            } else {
                formYa.classList.add('is-hidden');
                formTidak.classList.add('is-hidden');
                nextBtn.disabled = true;
            }
        }

        function handleEmissionAvailabilityChange(choice) {
            appState.hasEmission = choice;
            syncStage2EmissionUI();
        }

        function recalcEmissionYa() {
            const s1 = Math.max(0, parseFloat(document.getElementById('emScope1Input').value) || 0);
            const s2 = Math.max(0, parseFloat(document.getElementById('emScope2Input').value) || 0);
            const s3 = Math.max(0, parseFloat(document.getElementById('emScope3Input').value) || 0);
            const red = Math.max(0, parseFloat(document.getElementById('emReductionInput').value) || 0);
            const netTotal = Math.max(0, Math.round((s1 + s2 + s3 - red) * 100) / 100);

            appState.emission.scope1 = s1;
            appState.emission.scope2 = s2;
            appState.emission.scope3 = s3;
            appState.emission.reduction = red;
            appState.emission.total = netTotal;
            appState.emission.financedTotal = Math.round(netTotal * 0.3 * 100) / 100;
            appState.emission.verifier = document.getElementById('emVerifierSelect').value || 'YA';
            appState.emission.tier = document.getElementById('emTierSelect').value || 'Tier 1';

            document.getElementById('emTotalYaDisplay').textContent = netTotal;
        }

        function syncEmissionToState() {
            recalcEmissionYa();
        }

        function recalcEmissionProjected() {
            const rev = Math.max(0, parseFloat(document.getElementById('projRevenueInput').value) || 800000000);
            const asset = Math.max(0, parseFloat(document.getElementById('projAssetInput').value) || 1000000000);
            const factor = rev / 800000000;

            // Exact default numbers from Slide 10 when Revenue = 800,000,000
            const s1 = Math.round(120 * factor);
            const s2 = Math.round(450 * factor);
            const s3 = Math.round(630 * factor);
            const red = Math.round(80 * factor);
            const total = Math.round(1200 * factor);

            appState.emission.revenue = rev;
            appState.emission.asset = asset;
            appState.emission.scope1 = s1;
            appState.emission.scope2 = s2;
            appState.emission.scope3 = s3;
            appState.emission.reduction = red;
            appState.emission.total = total;
            appState.emission.financedTotal = Math.round(total * 0.3);
            appState.emission.verifier = 'Tidak';
            appState.emission.tier = 'Tier 4';

            document.getElementById('projScope1Display').textContent = s1;
            document.getElementById('projScope2Display').textContent = s2;
            document.getElementById('projScope3Display').textContent = s3;
            document.getElementById('projReductionDisplay').textContent = red;
            document.getElementById('projTotalDisplay').textContent = total;
        }

        function saveEmissionDraft() {
            const d = getSelectedDebtorObj();
            if (d && d.status === 'EMPTY') {
                d.status = 'DRAFT';
                renderDebtorOptions();
            }
            showToast('Data Emisi Gas Rumah Kaca berhasil disimpan sebagai draf.', 'success');
        }

        // -------------------------------------------------------------------------
        // 8. STAGE 3+: DECISION TREE ENGINE FOR TSC, SDT, & KONSUMTIF
        // -------------------------------------------------------------------------
        function resetAnswersBlank() {
            appState.answers = {
                TSC_HIJAU: [null, null, null],
                TSC_TRANSISI: [null, null, null, null],
                SDT_EO: [null, null, null],
                KONSUMTIF_EO: [null, null, null],
                DNSH: [null, null, null, null, null],
                RMT_2A: [null, null, null],
                RMT_2B: [null, null],
                RMT_2C: [null, null, null],
                SOCIAL: [null, null, null, null, null, null, null, null]
            };
        }

        function startCriteriaFlow() {
            const flow = getFlowType();
            appState.stepHistoryStack = [];

            if (flow === 'TSC') {
                appState.currentCriteriaStep = 'TSC_HIJAU';
            } else if (flow === 'SDT') {
                appState.currentCriteriaStep = 'SDT_EO';
            } else {
                appState.currentCriteriaStep = 'KONSUMTIF_EO';
            }

            renderCriteriaStepView();
        }

        function switchKonsumtifCategory(catCode) {
            appState.konsumtifCategory = catCode;
            appState.answers.KONSUMTIF_EO = [null, null, null];

            const d = getSelectedDebtorObj();
            const meta = KONSUMTIF_CATEGORY_META[catCode];
            if (d && meta) {
                d.konsumtifCat = catCode;
                d.kbliCode = meta.kbliCode;
                d.sektor = meta.sektor;
                d.eoUtama = meta.eoUtama;
                d.kbliLevels = meta.kbliLevels;
                d.definisi = meta.definisi;
                document.getElementById('autoKonsumtifSector').textContent = meta.title;
                populateSharedDebtorSummary();
            }

            renderCriteriaStepView();
            showToast(`Kategori Konsumtif diubah ke: ${meta.title}`, 'info');
        }

        function renderCriteriaStepView() {
            hideAllMainStages();
            populateSharedDebtorSummary();
            document.getElementById('sharedDebtorSummaryCard').classList.remove('is-hidden');
            document.getElementById('stage3CriteriaSection').classList.remove('is-hidden');

            const flow = getFlowType();
            const step = appState.currentCriteriaStep;

            document.getElementById('currentStageStepBadge').textContent = `Tahap 3 • ${flow} Decision Tree`;

            // Show/Hide Konsumtif Category Switcher
            const konsSwitcher = document.getElementById('konsumtifCategorySwitcher');
            if (flow === 'KONSUMTIF') {
                konsSwitcher.classList.remove('is-hidden');
                ['2a', '2b', '2c'].forEach(code => {
                    const btn = document.getElementById(`btnKonsumtifCat_${code}`);
                    if (code === appState.konsumtifCategory) {
                        btn.className = 'px-3 py-1.5 rounded-lg font-extrabold border border-[#006072] bg-[#006072] text-white cursor-pointer';
                    } else {
                        btn.className = 'px-3 py-1.5 rounded-lg font-bold border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer';
                    }
                });
            } else {
                konsSwitcher.classList.add('is-hidden');
            }

            const container = document.getElementById('criteriaDynamicContainer');
            const badgeEl = document.getElementById('criteriaFlowBadge');
            const subEl = document.getElementById('criteriaFlowSubtext');

            if (step === 'TSC_HIJAU') {
                badgeEl.textContent = 'ALUR TSC • LANGKAH 1';
                subEl.textContent = 'Tujuan EO Utama - Klasifikasi Hijau';
                container.innerHTML = renderSingleGroupCriteriaHTML('TSC_HIJAU', CRITERIA_BANK.TSC_HIJAU.title, CRITERIA_BANK.TSC_HIJAU.subtitle, CRITERIA_BANK.TSC_HIJAU.items);
            } else if (step === 'TSC_TRANSISI') {
                badgeEl.textContent = 'ALUR TSC • LANGKAH 2 (TRANSISI)';
                subEl.textContent = 'Tujuan EO Utama - Klasifikasi Transisi (Rencana 5 Tahun)';
                container.innerHTML = renderSingleGroupCriteriaHTML('TSC_TRANSISI', CRITERIA_BANK.TSC_TRANSISI.title, CRITERIA_BANK.TSC_TRANSISI.subtitle, CRITERIA_BANK.TSC_TRANSISI.items);
            } else if (step === 'SDT_EO') {
                badgeEl.textContent = 'ALUR SDT • LANGKAH 1';
                subEl.textContent = 'Penilaian EO Utama (Sector-Agnostic Decision Tree)';
                container.innerHTML = renderSingleGroupCriteriaHTML('SDT_EO', CRITERIA_BANK.SDT_EO.title, CRITERIA_BANK.SDT_EO.subtitle, CRITERIA_BANK.SDT_EO.items);
            } else if (step === 'KONSUMTIF_EO') {
                const meta = KONSUMTIF_CATEGORY_META[appState.konsumtifCategory];
                badgeEl.textContent = `ALUR KONSUMTIF • KATEGORI ${meta.code.toUpperCase()}`;
                subEl.textContent = meta.title;
                container.innerHTML = renderSingleGroupCriteriaHTML('KONSUMTIF_EO', `Penilaian EO Utama Konsumtif — ${meta.title}`, meta.definisi, meta.criteria);
            } else if (step === 'DNSH') {
                badgeEl.textContent = `ALUR ${flow} • KRITERIA DNSH`;
                subEl.textContent = 'Do No Significant Harm (DNSH) untuk Environmental Objective Lainnya';
                container.innerHTML = renderGroupedCriteriaHTML('DNSH', CRITERIA_BANK.DNSH.groups);
            } else if (step === 'RMT') {
                badgeEl.textContent = `ALUR ${flow} • REMEDIAL MEASURES (RMT)`;
                subEl.textContent = 'Evaluasi Upaya Perbaikan (RMT 2a, 2b, dan RMT 2c Rencana 5 Tahun)';
                container.innerHTML = renderRmtConditionalHTML();
            } else if (step === 'SOCIAL') {
                badgeEl.textContent = `ALUR ${flow} • ASPEK SOSIAL`;
                subEl.textContent = 'Perlindungan HAM & Ketenagakerjaan (K3)';
                container.innerHTML = renderGroupedCriteriaHTML('SOCIAL', CRITERIA_BANK.SOCIAL.groups);
            }

            updateInterimStatusBanner();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function renderSingleGroupCriteriaHTML(stepKey, title, subtitle, items) {
            const ansArr = appState.answers[stepKey];

            const rowsHTML = items.map((text, idx) => {
                const val = ansArr[idx];
                const yaInner = val === 'YA'
                    ? `<svg class="w-5 h-5 text-[#16A34A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><polyline points="20 6 9 17 4 12" /></svg>`
                    : '';
                const tidakInner = val === 'TIDAK'
                    ? `<svg class="w-5 h-5 text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>`
                    : '';

                return `
          <div class="criterion-item-box">
            <div class="text-xs sm:text-[13px] text-slate-900 leading-relaxed font-medium">
              <strong>${idx + 1}.</strong> ${text}
            </div>
            <div class="flex items-center gap-4 shrink-0">
              <button type="button" onclick="setCriterionAnswer('${stepKey}', ${idx}, 'YA')" class="sq-check-btn" aria-label="Pilih YA untuk butir ${idx + 1}">
                ${yaInner}
              </button>
              <button type="button" onclick="setCriterionAnswer('${stepKey}', ${idx}, 'TIDAK')" class="sq-check-btn" aria-label="Pilih TIDAK untuk butir ${idx + 1}">
                ${tidakInner}
              </button>
            </div>
          </div>
        `;
            }).join('');

            return `
        <div class="space-y-3">
          <div class="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-extrabold text-rose-700 m-0">${title}</h3>
              <p class="text-xs text-slate-600 m-0 mt-0.5">${subtitle}</p>
            </div>
            <div class="flex items-center gap-4 pr-2 text-[11px] font-extrabold text-slate-800 uppercase">
              <span class="w-7 text-center">YA</span>
              <span class="w-7 text-center">TIDAK</span>
            </div>
          </div>
          <div class="space-y-2.5">${rowsHTML}</div>
        </div>
      `;
        }

        function renderGroupedCriteriaHTML(stepKey, groups) {
            const ansArr = appState.answers[stepKey];
            let flatIndex = 0;

            return groups.map(grp => {
                const itemsHTML = grp.items.map(text => {
                    const idx = flatIndex++;
                    const val = ansArr[idx];
                    const yaInner = val === 'YA'
                        ? `<svg class="w-5 h-5 text-[#16A34A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><polyline points="20 6 9 17 4 12" /></svg>`
                        : '';
                    const tidakInner = val === 'TIDAK'
                        ? `<svg class="w-5 h-5 text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>`
                        : '';

                    return `
            <div class="criterion-item-box">
              <div class="text-xs sm:text-[13px] text-slate-900 leading-relaxed font-medium">
                ${text}
              </div>
              <div class="flex items-center gap-4 shrink-0">
                <button type="button" onclick="setCriterionAnswer('${stepKey}', ${idx}, 'YA')" class="sq-check-btn" aria-label="Pilih YA">
                  ${yaInner}
                </button>
                <button type="button" onclick="setCriterionAnswer('${stepKey}', ${idx}, 'TIDAK')" class="sq-check-btn" aria-label="Pilih TIDAK">
                  ${tidakInner}
                </button>
              </div>
            </div>
          `;
                }).join('');

                return `
          <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5">
            <div class="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h4 class="text-xs sm:text-sm font-extrabold text-rose-700 m-0">${grp.header}</h4>
                <p class="text-[11px] text-slate-600 m-0 mt-0.5">${grp.subHeader}</p>
              </div>
              <div class="flex items-center gap-4 pr-2 text-[10px] font-extrabold text-slate-800 uppercase">
                <span class="w-7 text-center">YA</span>
                <span class="w-7 text-center">TIDAK</span>
              </div>
            </div>
            <div class="space-y-2">${itemsHTML}</div>
          </div>
        `;
            }).join('');
        }

        function renderRmtConditionalHTML() {
            const r2a = appState.answers.RMT_2A;
            const r2b = appState.answers.RMT_2B;

            const r2aComplete = r2a.every(v => v !== null);
            const r2aPassed = r2a.every(v => v === 'YA');
            const r2bComplete = r2b.every(v => v !== null);
            const r2bPassed = r2b.every(v => v === 'YA');

            let html = renderSingleGroupCriteriaHTML('RMT_2A', CRITERIA_BANK.RMT_2A.header, CRITERIA_BANK.RMT_2A.subHeader, CRITERIA_BANK.RMT_2A.items);

            if (r2aComplete && r2aPassed) {
                html += `<div class="pt-3 border-t border-slate-200">` +
                    renderSingleGroupCriteriaHTML('RMT_2B', CRITERIA_BANK.RMT_2B.header, CRITERIA_BANK.RMT_2B.subHeader, CRITERIA_BANK.RMT_2B.items) +
                    `</div>`;

                if (r2bComplete && !r2bPassed) {
                    html += `<div class="pt-3 border-t border-slate-200">` +
                        renderSingleGroupCriteriaHTML('RMT_2C', CRITERIA_BANK.RMT_2C.header, CRITERIA_BANK.RMT_2C.subHeader, CRITERIA_BANK.RMT_2C.items) +
                        `</div>`;
                }
            } else if (r2aComplete && !r2aPassed) {
                html += `<div class="pt-3 border-t border-slate-200">` +
                    renderSingleGroupCriteriaHTML('RMT_2C', CRITERIA_BANK.RMT_2C.header, CRITERIA_BANK.RMT_2C.subHeader, CRITERIA_BANK.RMT_2C.items) +
                    `</div>`;
            }

            return html;
        }

        function setCriterionAnswer(stepKey, index, choice) {
            appState.answers[stepKey][index] = choice;
            renderCriteriaStepView();
        }

        function simulateCriteriaStep(mode) {
            const step = appState.currentCriteriaStep;

            if (step === 'RMT') {
                if (mode === 'ALL_YA') {
                    appState.answers.RMT_2A = ['YA', 'YA', 'YA'];
                    appState.answers.RMT_2B = ['YA', 'YA'];
                } else {
                    appState.answers.RMT_2A = ['TIDAK', 'TIDAK', 'TIDAK'];
                    appState.answers.RMT_2C = ['TIDAK', 'TIDAK', 'TIDAK'];
                }
                renderCriteriaStepView();
                return;
            }

            const arr = appState.answers[step];
            if (!arr) return;
            if (mode === 'ALL_YA') {
                appState.answers[step] = arr.map(() => 'YA');
            } else {
                appState.answers[step] = arr.map(() => 'TIDAK');
            }
            renderCriteriaStepView();
        }

        function updateInterimStatusBanner() {
            const step = appState.currentCriteriaStep;
            const flow = getFlowType();
            const statusEl = document.getElementById('interimStatusText');
            const hintEl = document.getElementById('interimNextBranchHint');

            if (step === 'RMT') {
                const r2a = appState.answers.RMT_2A;
                const r2b = appState.answers.RMT_2B;
                const r2c = appState.answers.RMT_2C;

                if (r2a.some(v => v === null)) {
                    statusEl.className = 'ml-1.5 text-slate-700';
                    statusEl.textContent = 'Belum Lengkap (Isi RMT 2a)';
                    hintEl.textContent = 'Lengkapi RMT 2a untuk menentukan langkah RMT berikutnya.';
                    return;
                }
                if (r2a.every(v => v === 'YA')) {
                    if (r2b.some(v => v === null)) {
                        statusEl.className = 'ml-1.5 text-amber-700';
                        statusEl.textContent = 'RMT 2a Terpenuhi — Lengkapi RMT 2b';
                        hintEl.textContent = 'Isi RMT 2b di bawah.';
                        return;
                    }
                    if (r2b.every(v => v === 'YA')) {
                        statusEl.className = 'ml-1.5 text-emerald-700';
                        statusEl.textContent = 'Terpenuhi (RMT 2a & 2b Lolos)';
                        hintEl.textContent = 'Selanjutnya akan diarahkan ke Kriteria Aspek Sosial.';
                        return;
                    }
                }
                if (r2c.some(v => v === null)) {
                    statusEl.className = 'ml-1.5 text-amber-700';
                    statusEl.textContent = 'Lengkapi RMT 2c (Rencana Implementasi 5 Tahun)';
                    hintEl.textContent = 'Isi RMT 2c di bawah.';
                    return;
                }
                if (r2c.every(v => v === 'YA')) {
                    statusEl.className = 'ml-1.5 text-emerald-700';
                    statusEl.textContent = flow === 'SDT' ? 'Terpenuhi via RMT 2c (Klasifikasi Transisi)' : 'Terpenuhi via RMT 2c';
                    hintEl.textContent = 'Selanjutnya akan diarahkan ke Kriteria Aspek Sosial.';
                } else {
                    statusEl.className = 'ml-1.5 text-rose-700';
                    statusEl.textContent = 'Tidak Terpenuhi';
                    hintEl.textContent = 'Selanjutnya akan langsung menghasilkan: Tidak Memenuhi Klasifikasi.';
                }
                return;
            }

            const arr = appState.answers[step];
            if (!arr || arr.some(v => v === null)) {
                statusEl.className = 'ml-1.5 text-slate-700';
                statusEl.textContent = 'Belum Lengkap';
                hintEl.textContent = 'Pilih YA atau TIDAK pada seluruh kriteria di atas.';
                return;
            }

            const allYes = arr.every(v => v === 'YA');
            if (allYes) {
                statusEl.className = 'ml-1.5 text-emerald-700';
                statusEl.textContent = 'Terpenuhi';
                if (step === 'TSC_HIJAU') hintEl.textContent = 'Lolos Hijau → Melewati Transisi, langsung ke Kriteria DNSH.';
                else if (step === 'TSC_TRANSISI') hintEl.textContent = 'Lolos Transisi → Lanjut ke Kriteria DNSH.';
                else if (step === 'SDT_EO') hintEl.textContent = 'Lolos EO Utama SDT → Lanjut ke Kriteria DNSH.';
                else if (step === 'KONSUMTIF_EO') hintEl.textContent = 'Lolos Kriteria Konsumtif → Langsung Selesai (HIJAU).';
                else if (step === 'DNSH') hintEl.textContent = 'Lolos DNSH → Melewati RMT, langsung ke Kriteria Aspek Sosial.';
                else if (step === 'SOCIAL') hintEl.textContent = 'Lolos Aspek Sosial → Lanjut ke Ringkasan Hasil Penilaian.';
            } else {
                statusEl.className = 'ml-1.5 text-rose-700';
                statusEl.textContent = 'Tidak Terpenuhi';
                if (step === 'TSC_HIJAU') hintEl.textContent = 'EO Utama Hijau tidak terpenuhi → Akan diarahkan ke Tujuan EO Utama - Klasifikasi Transisi.';
                else if (step === 'TSC_TRANSISI') hintEl.textContent = 'EO Transisi tidak terpenuhi → Langsung Tidak Memenuhi Klasifikasi.';
                else if (step === 'SDT_EO') hintEl.textContent = 'EO Utama SDT tidak terpenuhi → Langsung Tidak Memenuhi Klasifikasi.';
                else if (step === 'KONSUMTIF_EO') hintEl.textContent = 'Kriteria Konsumtif tidak terpenuhi → Langsung Tidak Memenuhi Klasifikasi.';
                else if (step === 'DNSH') hintEl.textContent = 'DNSH tidak terpenuhi → Akan diarahkan ke evaluasi RMT terlebih dahulu sebelum Aspek Sosial.';
                else if (step === 'SOCIAL') hintEl.textContent = 'Aspek Sosial tidak terpenuhi → Hasil akhir Tidak Memenuhi Klasifikasi.';
            }
        }

        function handleCriteriaPrevStep() {
            if (appState.stepHistoryStack.length > 0) {
                appState.currentCriteriaStep = appState.stepHistoryStack.pop();
                renderCriteriaStepView();
            } else {
                goToStage(2);
            }
        }

        function handleCriteriaNextStep() {
            const step = appState.currentCriteriaStep;
            const flow = getFlowType();

            // Validate completeness of current step
            if (step === 'RMT') {
                const r2a = appState.answers.RMT_2A;
                const r2b = appState.answers.RMT_2B;
                const r2c = appState.answers.RMT_2C;

                if (r2a.some(v => v === null)) {
                    showToast('Harap lengkapi semua pilihan YA / TIDAK pada RMT 2a.', 'info');
                    return;
                }
                const r2aPassed = r2a.every(v => v === 'YA');
                if (r2aPassed && r2b.some(v => v === null)) {
                    showToast('Harap lengkapi semua pilihan YA / TIDAK pada RMT 2b.', 'info');
                    return;
                }
                const r2bPassed = r2aPassed && r2b.every(v => v === 'YA');
                if (!r2bPassed && r2c.some(v => v === null)) {
                    showToast('Harap lengkapi semua pilihan YA / TIDAK pada RMT 2c (Rencana 5 Tahun).', 'info');
                    return;
                }

                const r2cPassed = !r2bPassed && r2c.every(v => v === 'YA');
                if (r2bPassed || r2cPassed) {
                    appState.stepHistoryStack.push('RMT');
                    appState.currentCriteriaStep = 'SOCIAL';
                    renderCriteriaStepView();
                } else {
                    goToSummaryStage();
                }
                return;
            }

            const arr = appState.answers[step];
            if (arr.some(v => v === null)) {
                showToast('Harap lengkapi seluruh pilihan YA / TIDAK sebelum melanjutkan.', 'info');
                return;
            }

            const allYes = arr.every(v => v === 'YA');

            if (step === 'TSC_HIJAU') {
                appState.stepHistoryStack.push('TSC_HIJAU');
                if (allYes) {
                    appState.currentCriteriaStep = 'DNSH';
                } else {
                    appState.currentCriteriaStep = 'TSC_TRANSISI';
                }
                renderCriteriaStepView();
            } else if (step === 'TSC_TRANSISI') {
                if (allYes) {
                    appState.stepHistoryStack.push('TSC_TRANSISI');
                    appState.currentCriteriaStep = 'DNSH';
                    renderCriteriaStepView();
                } else {
                    goToSummaryStage();
                }
            } else if (step === 'SDT_EO') {
                if (allYes) {
                    appState.stepHistoryStack.push('SDT_EO');
                    appState.currentCriteriaStep = 'DNSH';
                    renderCriteriaStepView();
                } else {
                    goToSummaryStage();
                }
            } else if (step === 'KONSUMTIF_EO') {
                goToSummaryStage();
            } else if (step === 'DNSH') {
                appState.stepHistoryStack.push('DNSH');
                if (allYes) {
                    appState.currentCriteriaStep = 'SOCIAL';
                } else {
                    appState.currentCriteriaStep = 'RMT';
                }
                renderCriteriaStepView();
            } else if (step === 'SOCIAL') {
                goToSummaryStage();
            }
        }

        // -------------------------------------------------------------------------
        // 9. FINAL CLASSIFICATION COMPUTATION & SUMMARY/REPORT VIEWS (SLIDES 18-20)
        // -------------------------------------------------------------------------
        function computeFinalClassificationAndPositions() {
            const flow = getFlowType();
            const d = getSelectedDebtorObj();
            const positions = [];

            if (flow === 'KONSUMTIF') {
                const meta = KONSUMTIF_CATEGORY_META[appState.konsumtifCategory];
                const passed = appState.answers.KONSUMTIF_EO.every(v => v === 'YA');
                positions.push({
                    kategori: `Konsumtif (${meta.code})`,
                    kriteria: meta.title,
                    detail: meta.shortTitle,
                    status: passed ? 'Terpenuhi' : 'Tidak Terpenuhi'
                });
                appState.finalClassification = passed ? 'HIJAU' : 'TIDAK MEMENUHI KLASIFIKASI';
                appState.evaluatedPositions = positions;
                return;
            }

            if (flow === 'TSC') {
                const hijauPassed = appState.answers.TSC_HIJAU.every(v => v === 'YA');
                positions.push({
                    kategori: 'TSC Hijau',
                    kriteria: 'Tujuan EO Utama - Klasifikasi Hijau',
                    detail: d.eoUtama,
                    status: hijauPassed ? 'Terpenuhi' : 'Tidak Terpenuhi'
                });

                let eoPath = 'HIJAU';
                if (!hijauPassed) {
                    const transisiPassed = appState.answers.TSC_TRANSISI.every(v => v === 'YA');
                    positions.push({
                        kategori: 'TSC Transisi',
                        kriteria: 'Tujuan EO Utama - Klasifikasi Transisi',
                        detail: 'Rencana Aksi IFMP 5 Tahun',
                        status: transisiPassed ? 'Terpenuhi' : 'Tidak Terpenuhi'
                    });
                    if (!transisiPassed) {
                        appState.finalClassification = 'TIDAK MEMENUHI KLASIFIKASI';
                        appState.evaluatedPositions = positions;
                        return;
                    }
                    eoPath = 'TRANSISI';
                }

                // Evaluate DNSH
                const dnshArr = appState.answers.DNSH;
                const dnshEo1 = dnshArr[0] === 'YA' && dnshArr[1] === 'YA';
                const dnshEo2 = dnshArr[2] === 'YA' && dnshArr[3] === 'YA';
                const dnshEo3 = dnshArr[4] === 'YA';
                positions.push(
                    { kategori: 'DNSH', kriteria: 'Kriteria DNSH EO1', detail: 'Mitigasi Perubahan Iklim', status: dnshEo1 ? 'Terpenuhi' : 'Tidak Terpenuhi' },
                    { kategori: 'DNSH', kriteria: 'Kriteria DNSH EO2', detail: 'Adaptasi Perubahan Iklim (CRVA)', status: dnshEo2 ? 'Terpenuhi' : 'Tidak Terpenuhi' },
                    { kategori: 'DNSH', kriteria: 'Kriteria DNSH EO3', detail: 'PROPER / Persetujuan Lingkungan', status: dnshEo3 ? 'Terpenuhi' : 'Tidak Terpenuhi' }
                );

                if (!(dnshEo1 && dnshEo2 && dnshEo3)) {
                    const r2aOk = appState.answers.RMT_2A.every(v => v === 'YA');
                    const r2bOk = r2aOk && appState.answers.RMT_2B.every(v => v === 'YA');
                    const r2cOk = !r2bOk && appState.answers.RMT_2C.every(v => v === 'YA');
                    const rmtPassed = r2bOk || r2cOk;
                    positions.push({
                        kategori: 'RMT',
                        kriteria: r2bOk ? 'RMT 2a & 2b (Telah Dilaksanakan)' : 'RMT 2c (Rencana Implementasi 5 Tahun)',
                        detail: 'Remedial Measures',
                        status: rmtPassed ? 'Terpenuhi' : 'Tidak Terpenuhi'
                    });
                    if (!rmtPassed) {
                        appState.finalClassification = 'TIDAK MEMENUHI KLASIFIKASI';
                        appState.evaluatedPositions = positions;
                        return;
                    }
                }

                // Evaluate Social
                const socArr = appState.answers.SOCIAL;
                const hamOk = socArr.slice(0, 5).every(v => v === 'YA');
                const k3Ok = socArr.slice(5, 8).every(v => v === 'YA');
                positions.push(
                    { kategori: 'Aspek Sosial', kriteria: 'Perlindungan dan Penghormatan Hak Asasi Manusia', detail: 'Entitas memiliki kebijakan/pedoman HAM di lingkungan kerja', status: hamOk ? 'Terpenuhi' : 'Tidak Terpenuhi' },
                    { kategori: 'Aspek Sosial', kriteria: 'Ketenagakerjaan & K3', detail: 'Penerapan SMK3 dan perlindungan kecelakaan kerja', status: k3Ok ? 'Terpenuhi' : 'Tidak Terpenuhi' }
                );

                appState.finalClassification = (hamOk && k3Ok) ? eoPath : 'TIDAK MEMENUHI KLASIFIKASI';
                appState.evaluatedPositions = positions;
                return;
            }

            // SDT FLOW
            const sdtPassed = appState.answers.SDT_EO.every(v => v === 'YA');
            positions.push({
                kategori: 'SDT EO Utama',
                kriteria: 'Penilaian EO Utama (SDT)',
                detail: d.eoUtama,
                status: sdtPassed ? 'Terpenuhi' : 'Tidak Terpenuhi'
            });

            if (!sdtPassed) {
                appState.finalClassification = 'TIDAK MEMENUHI KLASIFIKASI';
                appState.evaluatedPositions = positions;
                return;
            }

            let sdtViaRmt5Yr = false;
            const dnshArr = appState.answers.DNSH;
            const dnshEo1 = dnshArr[0] === 'YA' && dnshArr[1] === 'YA';
            const dnshEo2 = dnshArr[2] === 'YA' && dnshArr[3] === 'YA';
            const dnshEo3 = dnshArr[4] === 'YA';
            positions.push(
                { kategori: 'DNSH', kriteria: 'Kriteria DNSH EO1', detail: 'Mitigasi Perubahan Iklim', status: dnshEo1 ? 'Terpenuhi' : 'Tidak Terpenuhi' },
                { kategori: 'DNSH', kriteria: 'Kriteria DNSH EO2', detail: 'Adaptasi Perubahan Iklim', status: dnshEo2 ? 'Terpenuhi' : 'Tidak Terpenuhi' },
                { kategori: 'DNSH', kriteria: 'Kriteria DNSH EO3', detail: 'Persetujuan Lingkungan', status: dnshEo3 ? 'Terpenuhi' : 'Tidak Terpenuhi' }
            );

            if (!(dnshEo1 && dnshEo2 && dnshEo3)) {
                const r2aOk = appState.answers.RMT_2A.every(v => v === 'YA');
                const r2bOk = r2aOk && appState.answers.RMT_2B.every(v => v === 'YA');
                const r2cOk = !r2bOk && appState.answers.RMT_2C.every(v => v === 'YA');
                const rmtPassed = r2bOk || r2cOk;
                if (r2cOk) sdtViaRmt5Yr = true;

                positions.push({
                    kategori: 'RMT',
                    kriteria: r2bOk ? 'RMT 2a & 2b (Telah Dilaksanakan)' : 'RMT 2c (Rencana Implementasi 5 Tahun)',
                    detail: 'Remedial Measures SDT',
                    status: rmtPassed ? 'Terpenuhi' : 'Tidak Terpenuhi'
                });

                if (!rmtPassed) {
                    appState.finalClassification = 'TIDAK MEMENUHI KLASIFIKASI';
                    appState.evaluatedPositions = positions;
                    return;
                }
            }

            const socArr = appState.answers.SOCIAL;
            const hamOk = socArr.slice(0, 5).every(v => v === 'YA');
            const k3Ok = socArr.slice(5, 8).every(v => v === 'YA');
            positions.push(
                { kategori: 'Aspek Sosial', kriteria: 'Perlindungan dan Penghormatan Hak Asasi Manusia', detail: 'Kebijakan HAM lingkungan kerja', status: hamOk ? 'Terpenuhi' : 'Tidak Terpenuhi' },
                { kategori: 'Aspek Sosial', kriteria: 'Ketenagakerjaan & K3', detail: 'Penerapan SMK3 & perlindungan pekerja', status: k3Ok ? 'Terpenuhi' : 'Tidak Terpenuhi' }
            );

            if (hamOk && k3Ok) {
                appState.finalClassification = sdtViaRmt5Yr ? 'TRANSISI' : 'HIJAU';
            } else {
                appState.finalClassification = 'TIDAK MEMENUHI KLASIFIKASI';
            }
            appState.evaluatedPositions = positions;
        }

        function goToSummaryStage() {
            const d = getSelectedDebtorObj();
            if (!d) return;

            computeFinalClassificationAndPositions();
            hideAllMainStages();
            document.getElementById('sharedDebtorSummaryCard').classList.add('is-hidden');
            document.getElementById('stage4SummarySection').classList.remove('is-hidden');

            document.getElementById('resNamaGroup').textContent = `: ${d.group}`;
            document.getElementById('resNamaDebitur').textContent = `: ${d.name}`;
            document.getElementById('resSkalaUsaha').textContent = `: ${d.kategoriUsaha}`;
            document.getElementById('resSektor').textContent = `: ${d.sektor}`;
            document.getElementById('resKbli1').textContent = `: ${d.kbliLevels[0]}`;
            document.getElementById('resKbli2').textContent = `: ${d.kbliLevels[1]}`;
            document.getElementById('resKbli3').textContent = `: ${d.kbliLevels[2]}`;
            document.getElementById('resKbli4').textContent = `: ${d.kbliLevels[3]}`;
            document.getElementById('resKbli5').textContent = `: ${d.kbliLevels[4]}`;
            document.getElementById('resEoValue').textContent = `: ${d.eoUtama}`;

            const resBanner = document.getElementById('resLargeBanner');
            const resHeadline = document.getElementById('resHeadlineText');

            if (appState.finalClassification === 'HIJAU') {
                resHeadline.textContent = 'Hasil Penilaian: Hijau';
                resBanner.className = 'result-banner-hijau';
                resBanner.textContent = 'HIJAU';
            } else if (appState.finalClassification === 'TRANSISI') {
                resHeadline.textContent = 'Hasil Penilaian: Transisi';
                resBanner.className = 'result-banner-transisi';
                resBanner.textContent = 'TRANSISI';
            } else {
                resHeadline.textContent = 'Hasil Penilaian: Tidak Memenuhi Klasifikasi';
                resBanner.className = 'result-banner-tidak';
                resBanner.textContent = 'TIDAK MEMENUHI KLASIFIKASI';
            }

            // Show Comparison Box if in Update Mode
            const cmpBox = document.getElementById('updateComparisonBox');
            if (appState.isUpdateMode) {
                cmpBox.classList.remove('is-hidden');
                document.getElementById('cmpPrevResult').textContent = appState.previousResultSnapshot || 'TRANSISI';
                document.getElementById('cmpNewResult').textContent = appState.finalClassification;
                document.getElementById('cmpReasonText').textContent = (appState.updateReason || '').trim() || '(Belum diisi — wajib diisi sebelum simpan)';
            } else {
                cmpBox.classList.add('is-hidden');
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function openDetailedReportView() {
            const d = getSelectedDebtorObj();
            if (!d) return;

            hideAllMainStages();
            document.getElementById('stage4ReportDetailSection').classList.remove('is-hidden');

            const flow = getFlowType();
            document.getElementById('repMainTitle').textContent = `LAPORAN HASIL PENILAIAN ${flow} / TKBI`;
            document.getElementById('repGroup').textContent = d.group;
            document.getElementById('repDebtor').textContent = d.name;
            document.getElementById('repScale').textContent = d.kategoriUsaha;
            document.getElementById('repSector').textContent = d.sektor;
            document.getElementById('repKbli1').textContent = d.kbliLevels[0];
            document.getElementById('repKbli2').textContent = d.kbliLevels[1];
            document.getElementById('repKbli3').textContent = d.kbliLevels[2];
            document.getElementById('repKbli4').textContent = d.kbliLevels[3];
            document.getElementById('repKbli5').textContent = d.kbliLevels[4];
            document.getElementById('repEo').textContent = d.eoUtama;

            document.getElementById('repScope1').textContent = `${appState.emission.scope1} tCO2e`;
            document.getElementById('repScope2').textContent = `${appState.emission.scope2} tCO2e`;
            document.getElementById('repScope3').textContent = `${appState.emission.scope3} tCO2e`;
            document.getElementById('repTotalEmission').textContent = `${appState.emission.total} tCO2e`;
            document.getElementById('repReduction').textContent = `${appState.emission.reduction} tCO2e`;
            document.getElementById('repFinancedEmission').textContent = `${appState.emission.financedTotal} tCO2e`;
            document.getElementById('repTierVerifier').textContent = `${appState.emission.tier || 'Tier 4'} • Verifikator: ${appState.emission.verifier || 'Tidak'}`;

            const bannerBox = document.getElementById('repBannerBox');
            if (appState.finalClassification === 'HIJAU') {
                bannerBox.className = 'p-4 rounded-xl bg-[#15803D] text-white text-center space-y-1';
            } else if (appState.finalClassification === 'TRANSISI') {
                bannerBox.className = 'p-4 rounded-xl bg-amber-400 text-white text-center space-y-1';
            } else {
                bannerBox.className = 'p-4 rounded-xl bg-slate-500 text-white text-center space-y-1';
            }

            document.getElementById('repBannerSmall').textContent = `Hasil Penilaian: ${appState.finalClassification}`;
            document.getElementById('repBannerLarge').textContent = appState.finalClassification;
            document.getElementById('repPositionTitle').textContent = `Hasil Per-Posisi Penilaian: ${appState.finalClassification}`;

            document.getElementById('repPositionsTableBody').innerHTML = appState.evaluatedPositions.map(pos => {
                const isOk = pos.status === 'Terpenuhi';
                const statusCellClass = isOk
                    ? 'bg-emerald-100/80 text-emerald-800 font-extrabold'
                    : 'bg-rose-100/80 text-rose-800 font-extrabold';

                return `
          <tr>
            <td class="py-3 px-3.5 font-extrabold text-slate-900">${pos.kategori}</td>
            <td class="py-3 px-3.5 font-bold text-slate-800">${pos.kriteria}</td>
            <td class="py-3 px-3.5 text-slate-600">${pos.detail}</td>
            <td class="py-3 px-3.5 text-center ${statusCellClass}">${pos.status}</td>
          </tr>
        `;
            }).join('');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function backToSummaryView() {
            hideAllMainStages();
            document.getElementById('stage4SummarySection').classList.remove('is-hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // -------------------------------------------------------------------------
        // 10. FINALIZE / SAVE ASSESSMENT (CONVERTS DEBTOR TO GREEN + PENCIL ICON)
        // -------------------------------------------------------------------------
        function openConfirmFinishModal() {
            const d = getSelectedDebtorObj();
            if (!d) return;

            if (appState.isUpdateMode && !(appState.updateReason || '').trim()) {
                showToast('Harap isi "Alasan Perubahan / Update Penilaian" pada banner kuning di atas sebelum menyimpan update.', 'info');
                const reasonInput = document.getElementById('updateReasonInput');
                if (reasonInput) reasonInput.focus();
                return;
            }

            document.getElementById('confirmModalTitle').textContent = appState.isUpdateMode
                ? 'Konfirmasi Simpan Update Penilaian Nasabah'
                : 'Konfirmasi Penyelesaian Penilaian TKBI';

            document.getElementById('confirmModalBody').innerHTML = appState.isUpdateMode
                ? `Anda akan menyimpan pembaruan penilaian untuk <strong>${d.name}</strong> (${d.group}) dengan klasifikasi terbaru <strong>${appState.finalClassification}</strong> (sebelumnya: ${appState.previousResultSnapshot}) dan meneruskannya ke antrean review Financing Risk (${riskFor(TKBI.user.code)}).`
                : `Anda akan menyelesaikan penilaian awal TKBI untuk <strong>${d.name}</strong> (${d.group}) dengan hasil klasifikasi <strong>${appState.finalClassification}</strong> dan mengirimkannya ke antrean review Financing Risk (${riskFor(TKBI.user.code)}).`;

            openModal('confirmFinishModal');
        }

        function finalizeAndSaveDebtorAssessment() {
            const d = getSelectedDebtorObj();
            if (!d) return;

            // Mark debtor as DONE (Green) -> enables Pencil Icon in dropdown!
            d.status = 'DONE';
            d.savedAssessment = {
                prevResult: appState.finalClassification,
                prevPic: 'Asyrafi Malik Ibrahim',
                prevDate: '20 Nov 2026',
                hasEmission: appState.hasEmission || 'TIDAK',
                scope1: appState.emission.scope1,
                scope2: appState.emission.scope2,
                scope3: appState.emission.scope3,
                reduction: appState.emission.reduction,
                verifier: appState.emission.verifier,
                tier: appState.emission.tier,
                revenue: appState.emission.revenue,
                asset: appState.emission.asset,
                tscHijau: [...appState.answers.TSC_HIJAU],
                tscTransisi: [...appState.answers.TSC_TRANSISI],
                sdtEo: [...appState.answers.SDT_EO],
                konsumtifAnswers: [...appState.answers.KONSUMTIF_EO],
                dnsh: [...appState.answers.DNSH],
                rmt2a: [...appState.answers.RMT_2A],
                rmt2b: [...appState.answers.RMT_2B],
                rmt2c: [...appState.answers.RMT_2C],
                social: [...appState.answers.SOCIAL]
            };

            const wasUpdate = appState.isUpdateMode;
            closeModal('confirmFinishModal');
            exitUpdateModeUIOnly();
            renderDebtorOptions();
            resetToStage1();

            showToast(
                wasUpdate
                    ? `Update penilaian "${d.name}" (${appState.finalClassification}) berhasil disimpan dan dikirim ke Financing Risk!`
                    : `Penilaian "${d.name}" (${appState.finalClassification}) selesai! Status debitur kini berwarna Hijau dengan ikon pensil untuk pembaruan.`,
                'success'
            );
        }

        function downloadAssessmentReport() {
            const d = getSelectedDebtorObj();
            if (!d) return;

            const lines = [
                '====================================================================',
                `LAPORAN HASIL PENILAIAN ${getFlowType()} / TKBI`,
                'Taksonomi Keuangan Berkelanjutan Indonesia (TKBI)',
                '====================================================================',
                `Nama Group          : ${d.group}`,
                `Nama Debitur        : ${d.name} (CIF: ${d.customerCif || d.cif}, LD: ${d.loan || d.cif})`,
                `Skala Usaha         : ${d.kategoriUsaha}`,
                `Sektor              : ${d.sektor}`,
                `Kode Sektor KBLI    : ${d.kbliCode}`,
                `Tujuan EO Utama     : ${d.eoUtama}`,
                `Hasil Penilaian     : ${appState.finalClassification}`,
                '--------------------------------------------------------------------',
                'RINGKASAN EMISI GAS RUMAH KACA (GRK)',
                `Emisi Cakupan 1     : ${appState.emission.scope1} tCO2e`,
                `Emisi Cakupan 2     : ${appState.emission.scope2} tCO2e`,
                `Emisi Cakupan 3     : ${appState.emission.scope3} tCO2e`,
                `Total Emisi Debitur : ${appState.emission.total} tCO2e`,
                `Pengurangan Emisi   : ${appState.emission.reduction} tCO2e`,
                `Emisi Pembiayaan    : ${appState.emission.financedTotal} tCO2e`,
                `Kualitas Data Emisi : ${appState.emission.tier || 'Tier 4'} (Verifikator: ${appState.emission.verifier || 'Tidak'})`,
                '--------------------------------------------------------------------',
                'HASIL PER-POSISI PENILAIAN:',
                ...appState.evaluatedPositions.map((p, i) => `${i + 1}. [${p.kategori}] ${p.kriteria} -> ${p.status}`),
                '===================================================================='
            ].join('\n');

            try {
                const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `Laporan_TKBI_${d.name.replace(/[^a-zA-Z0-9]/g, '_')}_${d.cif}.txt`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } catch (e) {
                // Fallback if sandbox blocks blob download
            }

            showToast(`Laporan penilaian TKBI untuk ${d.name} berhasil diunduh.`, 'success');
        }

        // -------------------------------------------------------------------------
        // 11. DROPDOWN, MODAL, SIDEBAR & TOAST UTILITIES
        // -------------------------------------------------------------------------
        function closeAllDropdowns() {
            ['groupDropdownMenu', 'regionDropdownMenu', 'areaDropdownMenu', 'cabangDropdownMenu', 'debtorDropdownMenu', 'legendPopover'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('is-hidden');
            });
        }

        function toggleCustomDropdown(menuId) {
            const target = document.getElementById(menuId);
            const isCurrentlyHidden = target.classList.contains('is-hidden');
            closeAllDropdowns();
            if (isCurrentlyHidden) {
                target.classList.remove('is-hidden');
                if (menuId === 'groupDropdownMenu') renderGroupOptions();
                if (menuId === 'regionDropdownMenu') renderHierarchyOptions('REGION');
                if (menuId === 'areaDropdownMenu') renderHierarchyOptions('AREA');
                if (menuId === 'cabangDropdownMenu') renderHierarchyOptions('CABANG');
                if (menuId === 'debtorDropdownMenu') renderDebtorOptions();
            }
        }

        function toggleLegendPopover() {
            const pop = document.getElementById('legendPopover');
            const hidden = pop.classList.contains('is-hidden');
            closeAllDropdowns();
            if (hidden) pop.classList.remove('is-hidden');
        }

        function handleSidebarNav(menuName) {
            showToast(`Navigasi ke modul "${menuName}".`, 'info');
            const sidebar = document.getElementById('sidebar');
            if (sidebar.classList.contains('sidebar-open')) toggleSidebar();
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-open');
            document.getElementById('mobileBackdrop').classList.toggle('is-hidden');
        }

        function toggleBellDropdown() {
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
            }, 3600);
        }

        document.addEventListener('click', function (e) {
            const accWrap = document.getElementById('accountMenuWrapper'); const accPanel = document.getElementById('accountMenuPanel'); if (accPanel && !accPanel.hidden && accWrap && !accWrap.contains(e.target)) { accPanel.hidden = true; document.getElementById('accountMenuBtn').setAttribute('aria-expanded', 'false'); document.getElementById('accountMenuChevron').style.transform = ''; }

            if (
                !e.target.closest('#groupDropdownContainer') &&
                !e.target.closest('#regionDropdownContainer') &&
                !e.target.closest('#areaDropdownContainer') &&
                !e.target.closest('#cabangDropdownContainer') &&
                !e.target.closest('#debtorDropdownContainer') &&
                !e.target.closest('#legendInfoContainer')
            ) {
                closeAllDropdowns();
            }
            if (!e.target.closest('#bellDropdown') && !e.target.closest('button[aria-label="Notifikasi"]')) {
                document.getElementById('bellDropdown').classList.add('is-hidden');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeAllDropdowns();
                ['confirmFinishModal', 'guideModal'].forEach(closeModal);
            }
        });

        // Initial Bootstrap
        function initPenilaianApp() {
            hydrateUnitBusinessAccount();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initPenilaianApp);
        } else {
            initPenilaianApp();
        }
        window.onload = initPenilaianApp;
