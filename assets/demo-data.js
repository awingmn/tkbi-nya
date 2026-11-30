const originalDemo = {
  "debtors": [
    {
      "cif": "50000801",
      "name": "PT Bangkit",
      "group": "CB1G",
      "status": "EMPTY",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "01111 - Pertanian Jagung",
      "sektor": "Pertanian, Kehutanan, dan Perikanan (AFF)",
      "eoUtama": "EO 2",
      "kbliLevels": [
        "A - Pertanian, Kehutanan dan Perikanan (AFF)",
        "01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI",
        "011 - Pertanian Tanaman Semusim",
        "0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak",
        "01111 - Pertanian Jagung"
      ],
      "definisi": "Budidaya tanaman jagung semusim skala korporasi termasuk pengelolaan lahan, irigasi, dan pascapanen."
    },
    {
      "cif": "50000802",
      "name": "PT Bangkrut",
      "group": "CB1G",
      "status": "EMPTY",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "10431 - Industri Minyak Mentah Kelapa Sawit (CPO)",
      "sektor": "Manufaktur & Agroindustri",
      "eoUtama": "EO 2",
      "kbliLevels": [
        "C - Industri Pengolahan",
        "10 - Industri Makanan",
        "104 - Industri Minyak dan Lemak Nabati dan Hewani",
        "1043 - Industri Minyak Mentah dan Lemak Nabati",
        "10431 - Industri Minyak Mentah Kelapa Sawit (CPO)"
      ],
      "definisi": "Pengolahan tandan buah segar kelapa sawit menjadi minyak sawit mentah dengan pemanfaatan limbah POME."
    },
    {
      "cif": "50000803",
      "name": "PT Bangun Negeri",
      "group": "CB1G",
      "status": "EMPTY",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "41011 - Konstruksi Gedung Hunian",
      "sektor": "Konstruksi dan Real Estate",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "F - Konstruksi",
        "41 - Konstruksi Gedung",
        "410 - Konstruksi Gedung",
        "4101 - Konstruksi Gedung",
        "41011 - Konstruksi Gedung Hunian"
      ],
      "definisi": "Pembangunan gedung hunian bertingkat dengan standar efisiensi energi bangunan hijau."
    },
    {
      "cif": "50000805",
      "name": "PT Bangsa Bunga",
      "group": "CB1G",
      "status": "EMPTY",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "01111 - Pertanian Jagung",
      "sektor": "Pertanian, Kehutanan, dan Perikanan (AFF)",
      "eoUtama": "EO 2",
      "kbliLevels": [
        "A - Pertanian, Kehutanan dan Perikanan (AFF)",
        "01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI",
        "011 - Pertanian Tanaman Semusim",
        "0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak",
        "01111 - Pertanian Jagung"
      ],
      "definisi": "Aktivitas budidaya tanaman jagung semusim yang menerapkan praktik pertanian berkelanjutan serta pengendalian emisi GRK."
    },
    {
      "cif": "50000806",
      "name": "PT Bangga Padamu",
      "group": "CB1G",
      "status": "DRAFT",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "01111 - Pertanian Jagung",
      "sektor": "Pertanian, Kehutanan, dan Perikanan (AFF)",
      "eoUtama": "EO 2",
      "kbliLevels": [
        "A - Pertanian, Kehutanan dan Perikanan (AFF)",
        "01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI",
        "011 - Pertanian Tanaman Semusim",
        "0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak",
        "01111 - Pertanian Jagung"
      ],
      "definisi": "Budidaya pertanian tanaman pangan terintegrasi (drafting penilaian sedang berlangsung)."
    },
    {
      "cif": "50000807",
      "name": "PT Bangga Sekali",
      "group": "CB1G",
      "status": "DRAFT",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "35101 - Pembangkitan Tenaga Listrik",
      "sektor": "Energi dan Ketenagalistrikan",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "351 - Ketenagalistrikan",
        "3510 - Ketenagalistrikan",
        "35101 - Pembangkitan Tenaga Listrik Energi Terbarukan"
      ],
      "definisi": "Pembangkitan tenaga listrik berbasis energi surya dan biomassa."
    },
    {
      "cif": "50000808",
      "name": "PT Bangsaku",
      "group": "CB1G",
      "status": "DONE",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "01111 - Pertanian Jagung",
      "sektor": "Pertanian, Kehutanan, dan Perikanan (AFF)",
      "eoUtama": "EO 2",
      "kbliLevels": [
        "A - Pertanian, Kehutanan dan Perikanan (AFF)",
        "01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI",
        "011 - Pertanian Tanaman Semusim",
        "0111 - Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak",
        "01111 - Pertanian Jagung"
      ],
      "definisi": "Budidaya pertanian jagung berkelanjutan dengan sertifikasi standar internasional.",
      "savedAssessment": {
        "prevResult": "TRANSISI",
        "prevPic": "Asyrafi Malik Ibrahim",
        "prevDate": "28 Sep 2026",
        "hasEmission": "YA",
        "scope1": 120,
        "scope2": 450,
        "scope3": 630,
        "reduction": 80,
        "verifier": "YA",
        "tier": "Tier 1",
        "tscHijau": [
          "YA",
          "YA",
          "TIDAK"
        ],
        "tscTransisi": [
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "dnsh": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "rmt2a": [
          "YA",
          "YA",
          "YA"
        ],
        "rmt2b": [
          "YA",
          "YA"
        ],
        "rmt2c": [
          "YA",
          "YA",
          "YA"
        ],
        "social": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "50000809",
      "name": "PT Bangsamu",
      "group": "CB1G",
      "status": "DONE",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "35101 - Pembangkitan Tenaga Listrik PLTS",
      "sektor": "Energi dan Ketenagalistrikan",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "351 - Ketenagalistrikan",
        "3510 - Ketenagalistrikan",
        "35101 - Pembangkitan Tenaga Listrik PLTS"
      ],
      "definisi": "Pembangkit listrik tenaga surya skala utilitas untuk jaringan distribusi regional.",
      "savedAssessment": {
        "prevResult": "HIJAU",
        "prevPic": "Dina Maharani",
        "prevDate": "29 Sep 2026",
        "hasEmission": "YA",
        "scope1": 15,
        "scope2": 40,
        "scope3": 95,
        "reduction": 50,
        "verifier": "YA",
        "tier": "Tier 1",
        "tscHijau": [
          "YA",
          "YA",
          "YA"
        ],
        "tscTransisi": [
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "dnsh": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "rmt2a": [
          "YA",
          "YA",
          "YA"
        ],
        "rmt2b": [
          "YA",
          "YA"
        ],
        "rmt2c": [
          "YA",
          "YA",
          "YA"
        ],
        "social": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "50000810",
      "name": "PT Bangsanya",
      "group": "CB1G",
      "status": "DONE",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "24101 - Industri Besi dan Baja Dasar",
      "sektor": "Manufaktur",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "C - Industri Pengolahan",
        "24 - Industri Logam Dasar",
        "241 - Industri Besi dan Baja Dasar",
        "2410 - Industri Besi dan Baja Dasar",
        "24101 - Industri Besi dan Baja Dasar"
      ],
      "definisi": "Produksi baja konstruksi dengan efisiensi tungku pembakaran dan daur ulang skrap.",
      "savedAssessment": {
        "prevResult": "TRANSISI",
        "prevPic": "Rendra Pratama",
        "prevDate": "30 Sep 2026",
        "hasEmission": "TIDAK",
        "revenue": 950000000,
        "asset": 1200000000,
        "tscHijau": [
          "TIDAK",
          "YA",
          "TIDAK"
        ],
        "tscTransisi": [
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "dnsh": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "rmt2a": [
          "YA",
          "YA",
          "YA"
        ],
        "rmt2b": [
          "YA",
          "YA"
        ],
        "rmt2c": [
          "YA",
          "YA",
          "YA"
        ],
        "social": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "50000820",
      "name": "PT Nusantara Energi Hijau",
      "group": "CB2G",
      "status": "EMPTY",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "35101 - Pembangkitan Tenaga Listrik",
      "sektor": "Energi dan Ketenagalistrikan",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "351 - Ketenagalistrikan",
        "3510 - Ketenagalistrikan",
        "35101 - Pembangkitan Tenaga Listrik Hidro & Surya"
      ],
      "definisi": "Pengembangan pembangkit energi terbarukan berbasis surya dan mikrohidro."
    },
    {
      "cif": "50000821",
      "name": "PT Samudera Logistik Nusantara",
      "group": "CB3G",
      "status": "DONE",
      "kategoriUsaha": "Non UMKM",
      "analisis": "Analisis TSC",
      "kbliCode": "50111 - Angkutan Laut Dalam Negeri untuk Barang",
      "sektor": "Transportasi dan Pergudangan",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "H - Pengangkutan dan Pergudangan",
        "50 - Angkutan Perairan",
        "501 - Angkutan Laut",
        "5011 - Angkutan Laut Dalam Negeri",
        "50111 - Angkutan Laut Dalam Negeri untuk Barang"
      ],
      "definisi": "Operasional armada kapal kargo berbahan bakar rendah sulfur dengan sistem optimasi rute.",
      "savedAssessment": {
        "prevResult": "HIJAU",
        "prevPic": "Nadia Kusuma",
        "prevDate": "01 Okt 2026",
        "hasEmission": "YA",
        "scope1": 210,
        "scope2": 35,
        "scope3": 90,
        "reduction": 45,
        "verifier": "YA",
        "tier": "Tier 2",
        "tscHijau": [
          "YA",
          "YA",
          "YA"
        ],
        "tscTransisi": [
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "dnsh": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "rmt2a": [
          "YA",
          "YA",
          "YA"
        ],
        "rmt2b": [
          "YA",
          "YA"
        ],
        "rmt2c": [
          "YA",
          "YA",
          "YA"
        ],
        "social": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "50000901",
      "name": "CV Agro Makmur Sejahtera",
      "group": "SMG",
      "status": "EMPTY",
      "kategoriUsaha": "UMKM",
      "analisis": "Analisis SDT",
      "kbliCode": "01111 - Pertanian Jagung",
      "sektor": "Pertanian, Kehutanan, dan Perikanan (AFF)",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "A - Pertanian, Kehutanan dan Perikanan (AFF)",
        "01 - Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI",
        "011 - Pertanian Tanaman Semusim",
        "0111 - Pertanian Serealia (Bukan Padi)",
        "01111 - Pertanian Jagung"
      ],
      "definisi": "Usaha pertanian komoditas jagung skala UMKM menggunakan kerangka Sector-Agnostic Decision Tree (SDT)."
    },
    {
      "cif": "50000902",
      "name": "UD Daur Ulang Plastik Mandiri",
      "group": "SMG",
      "status": "DRAFT",
      "kategoriUsaha": "UMKM",
      "analisis": "Analisis SDT",
      "kbliCode": "38302 - Pemulihan Material Barang Bukan Logam",
      "sektor": "Pengelolaan Air, Limbah, dan Daur Ulang",
      "eoUtama": "EO 4",
      "kbliLevels": [
        "E - Treatment Air, Treatment Air Limbah, Treatment dan Pemulihan Material Sampah",
        "38 - Pengumpulan, Treatment dan Pembuangan Limbah dan Sampah serta Aktivitas Pemulihan Material",
        "383 - Pemulihan Material",
        "3830 - Pemulihan Material",
        "38302 - Pemulihan Material Barang Bukan Logam"
      ],
      "definisi": "Pengumpulan dan pencacahan sampah plastik menjadi bijih plastik daur ulang."
    },
    {
      "cif": "50000903",
      "name": "CV Surya Panel UMKM",
      "group": "SMG",
      "status": "DONE",
      "kategoriUsaha": "UMKM",
      "analisis": "Analisis SDT",
      "kbliCode": "43211 - Instalasi Listrik",
      "sektor": "Energi dan Ketenagalistrikan",
      "eoUtama": "EO 1",
      "kbliLevels": [
        "F - Konstruksi",
        "43 - Konstruksi Khusus",
        "432 - Instalasi Sistem Kelistrikan, Air dan Instalasi Konstruksi Lainnya",
        "4321 - Instalasi Listrik",
        "43211 - Instalasi Listrik & Panel Surya Atap"
      ],
      "definisi": "Jasa pemasangan modul fotovoltaik surya atap untuk rumah tangga dan usaha kecil.",
      "savedAssessment": {
        "prevResult": "HIJAU",
        "prevPic": "Bagus Santoso",
        "prevDate": "02 Okt 2026",
        "hasEmission": "TIDAK",
        "revenue": 450000000,
        "asset": 600000000,
        "sdtEo": [
          "YA",
          "YA",
          "YA"
        ],
        "dnsh": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "rmt2a": [
          "YA",
          "YA",
          "YA"
        ],
        "rmt2b": [
          "YA",
          "YA"
        ],
        "rmt2c": [
          "YA",
          "YA",
          "YA"
        ],
        "social": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "50000911",
      "name": "PT Tirta Bersih Komersial",
      "group": "CM1",
      "status": "EMPTY",
      "kategoriUsaha": "Komersial / Non UMKM",
      "analisis": "Analisis SDT",
      "kbliCode": "36001 - Penampungan, Penjernihan dan Penyaluran Air Minum",
      "sektor": "Pengelolaan Air, Limbah, dan Daur Ulang",
      "eoUtama": "EO 3",
      "kbliLevels": [
        "E - Treatment Air, Treatment Air Limbah, Treatment dan Pemulihan Material Sampah",
        "36 - Treatment Air",
        "360 - Treatment Air",
        "3600 - Treatment Air",
        "36001 - Penampungan, Penjernihan dan Penyaluran Air Minum"
      ],
      "definisi": "Pengelolaan instalasi penjernihan air bersih komersial dengan efisiensi kebocoran pipa."
    },
    {
      "cif": "50000912",
      "name": "PT Kemasan Ramah Alam",
      "group": "CM2",
      "status": "DONE",
      "kategoriUsaha": "Komersial / Non UMKM",
      "analisis": "Analisis SDT",
      "kbliCode": "17022 - Industri Kemasan dan Kotak dari Kertas dan Karton",
      "sektor": "Manufaktur",
      "eoUtama": "EO 4",
      "kbliLevels": [
        "C - Industri Pengolahan",
        "17 - Industri Kertas dan Barang dari Kertas",
        "170 - Industri Kertas dan Barang dari Kertas",
        "1702 - Industri Kertas dan Papan Kertas Bergelombang dan Wadah dari Kertas",
        "17022 - Industri Kemasan dan Kotak dari Kertas dan Karton Daur Ulang"
      ],
      "definisi": "Produksi kemasan karton biodegradable berbahan baku kertas daur ulang bersertifikat FSC.",
      "savedAssessment": {
        "prevResult": "TRANSISI",
        "prevPic": "Fajar Nugroho",
        "prevDate": "03 Okt 2026",
        "hasEmission": "YA",
        "scope1": 85,
        "scope2": 140,
        "scope3": 210,
        "reduction": 30,
        "verifier": "TIDAK",
        "tier": "Tier 3",
        "sdtEo": [
          "YA",
          "YA",
          "YA"
        ],
        "dnsh": [
          "TIDAK",
          "YA",
          "YA",
          "YA",
          "YA"
        ],
        "rmt2a": [
          "TIDAK",
          "YA",
          "YA"
        ],
        "rmt2b": [
          "TIDAK",
          "TIDAK"
        ],
        "rmt2c": [
          "YA",
          "YA",
          "YA"
        ],
        "social": [
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "60000101",
      "name": "EKY ARDA NUGROHO",
      "group": "PFG (CF1)",
      "status": "EMPTY",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2a",
      "kbliCode": "68111 - Real Estat yang Dimiliki Sendiri atau Disewa (KPR Hijau)",
      "sektor": "Konstruksi dan Real Estate",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "L - Aktivitas Real Estat",
        "68 - Aktivitas Real Estat",
        "681 - Real Estat Atas Dasar Balas Jasa atau Kontrak",
        "6811 - Real Estat yang Dimiliki Sendiri",
        "68111 - Kepemilikan Rumah Tinggal Berkelanjutan (KPR Hijau)"
      ],
      "definisi": "Pembiayaan kepemilikan rumah tapak atau hunian vertikal yang memiliki sertifikasi bangunan hijau (Greenship, EDGE, atau Bangunan Gedung Hijau) serta efisiensi energi dan air."
    },
    {
      "cif": "60000102",
      "name": "ZAKY ABID HUSAIN",
      "group": "PFG (CF1)",
      "status": "EMPTY",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2b",
      "kbliCode": "45103 - Perdagangan Eceran Mobil Baru (Kendaraan Listrik BEV)",
      "sektor": "Transportasi dan Pergudangan",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "G - Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
        "45 - Perdagangan, Reparasi dan Perawatan Mobil dan Sepeda Motor",
        "451 - Perdagangan Mobil",
        "4510 - Perdagangan Mobil Baru",
        "45103 - Pembiayaan Kendaraan Bermotor Listrik Berbasis Baterai (BEV)"
      ],
      "definisi": "Pembiayaan kepemilikan Kendaraan Bermotor Listrik Berbasis Baterai (Battery Electric Vehicle / BEV) murni dengan emisi gas buang langsung 0 gCO2/km."
    },
    {
      "cif": "60000103",
      "name": "ALI KUSUMA DARMAWAN",
      "group": "PFG (CF1)",
      "status": "EMPTY",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2c",
      "kbliCode": "35101 - Pembangkitan Tenaga Listrik (PLTS Atap Rumah Tangga)",
      "sektor": "Energi dan Ketenagalistrikan",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "351 - Ketenagalistrikan",
        "3510 - Ketenagalistrikan",
        "35101 - Instalasi Panel Surya Atap & Peralatan Hemat Energi Rumah Tangga"
      ],
      "definisi": "Pembiayaan ritel untuk pemasangan Panel Surya Atap (PLTS) rumah tangga maupun peralatan elektronik hemat energi berlabel Tanda Hemat Energi (SKEM) bintang tinggi."
    },
    {
      "cif": "60000104",
      "name": "ASYRAFFI MALIK WARDANA",
      "group": "PFG (CF1)",
      "status": "DRAFT",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2a",
      "kbliCode": "68111 - Real Estat yang Dimiliki Sendiri atau Disewa (KPR Hijau)",
      "sektor": "Konstruksi dan Real Estate",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "L - Aktivitas Real Estat",
        "68 - Aktivitas Real Estat",
        "681 - Real Estat Atas Dasar Balas Jasa atau Kontrak",
        "6811 - Real Estat yang Dimiliki Sendiri",
        "68111 - Kepemilikan Rumah Tinggal Berkelanjutan (KPR Hijau)"
      ],
      "definisi": "Pembiayaan kepemilikan rumah tapak atau hunian vertikal yang memiliki sertifikasi bangunan hijau (Greenship, EDGE, atau Bangunan Gedung Hijau) serta efisiensi energi dan air."
    },
    {
      "cif": "60000105",
      "name": "DAFFA DARLY FIRMAWAN",
      "group": "PFG (CF1)",
      "status": "DRAFT",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2b",
      "kbliCode": "45103 - Perdagangan Eceran Mobil Baru (Kendaraan Listrik BEV)",
      "sektor": "Transportasi dan Pergudangan",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "G - Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
        "45 - Perdagangan, Reparasi dan Perawatan Mobil dan Sepeda Motor",
        "451 - Perdagangan Mobil",
        "4510 - Perdagangan Mobil Baru",
        "45103 - Pembiayaan Kendaraan Bermotor Listrik Berbasis Baterai (BEV)"
      ],
      "definisi": "Pembiayaan kepemilikan Kendaraan Bermotor Listrik Berbasis Baterai (Battery Electric Vehicle / BEV) murni dengan emisi gas buang langsung 0 gCO2/km."
    },
    {
      "cif": "60000106",
      "name": "YOGA KAMARUN",
      "group": "PFG (CF1)",
      "status": "DONE",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2a",
      "kbliCode": "68111 - Real Estat yang Dimiliki Sendiri atau Disewa (KPR Hijau)",
      "sektor": "Konstruksi dan Real Estate",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "L - Aktivitas Real Estat",
        "68 - Aktivitas Real Estat",
        "681 - Real Estat Atas Dasar Balas Jasa atau Kontrak",
        "6811 - Real Estat yang Dimiliki Sendiri",
        "68111 - Kepemilikan Rumah Tinggal Berkelanjutan (KPR Hijau)"
      ],
      "definisi": "Pembiayaan kepemilikan rumah tapak atau hunian vertikal yang memiliki sertifikasi bangunan hijau (Greenship, EDGE, atau Bangunan Gedung Hijau) serta efisiensi energi dan air.",
      "savedAssessment": {
        "prevResult": "HIJAU",
        "prevPic": "Siti Aminah",
        "prevDate": "04 Okt 2026",
        "hasEmission": "TIDAK",
        "revenue": 300000000,
        "asset": 750000000,
        "konsumtifAnswers": [
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "60000107",
      "name": "FAREL MULYO SITEPU",
      "group": "PFG (CF1)",
      "status": "DONE",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2b",
      "kbliCode": "45103 - Perdagangan Eceran Mobil Baru (Kendaraan Listrik BEV)",
      "sektor": "Transportasi dan Pergudangan",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "G - Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
        "45 - Perdagangan, Reparasi dan Perawatan Mobil dan Sepeda Motor",
        "451 - Perdagangan Mobil",
        "4510 - Perdagangan Mobil Baru",
        "45103 - Pembiayaan Kendaraan Bermotor Listrik Berbasis Baterai (BEV)"
      ],
      "definisi": "Pembiayaan kepemilikan Kendaraan Bermotor Listrik Berbasis Baterai (Battery Electric Vehicle / BEV) murni dengan emisi gas buang langsung 0 gCO2/km.",
      "savedAssessment": {
        "prevResult": "HIJAU",
        "prevPic": "Siti Aminah",
        "prevDate": "05 Okt 2026",
        "hasEmission": "TIDAK",
        "revenue": 420000000,
        "asset": 650000000,
        "konsumtifAnswers": [
          "YA",
          "YA",
          "YA"
        ]
      }
    },
    {
      "cif": "60000108",
      "name": "KUSUMA UNKNOWN",
      "group": "MAG (CF2)",
      "status": "DONE",
      "kategoriUsaha": "Konsumtif / Perorangan",
      "analisis": "Analisis Konsumtif",
      "konsumtifCat": "2c",
      "kbliCode": "35101 - Pembangkitan Tenaga Listrik (PLTS Atap Rumah Tangga)",
      "sektor": "Energi dan Ketenagalistrikan",
      "eoUtama": "EO 1 (Mitigasi Perubahan Iklim)",
      "kbliLevels": [
        "D - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "35 - Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin",
        "351 - Ketenagalistrikan",
        "3510 - Ketenagalistrikan",
        "35101 - Instalasi Panel Surya Atap & Peralatan Hemat Energi Rumah Tangga"
      ],
      "definisi": "Pembiayaan ritel untuk pemasangan Panel Surya Atap (PLTS) rumah tangga maupun peralatan elektronik hemat energi berlabel Tanda Hemat Energi (SKEM) bintang tinggi.",
      "savedAssessment": {
        "prevResult": "HIJAU",
        "prevPic": "Rendra Pratama",
        "prevDate": "06 Okt 2026",
        "hasEmission": "TIDAK",
        "revenue": 250000000,
        "asset": 400000000,
        "konsumtifAnswers": [
          "YA",
          "YA",
          "YA"
        ]
      }
    }
  ],
  "criteria": {
    "TSC_HIJAU": {
      "title": "Tujuan EO Utama - Klasifikasi Hijau",
      "subtitle": "Evaluasi pemenuhan kriteria teknis Hijau pada Environmental Objective (EO) Utama.",
      "items": [
        "Memperoleh sertifikasi di tingkat nasional atau internasional yang selaras dengan standar yang diakui secara internasional;",
        "Menyediakan IFMP yang menjelaskan bentuk penerapan semua praktik inti yang berlaku dan relevan, atau sebanyak mungkin yang dapat diterapkan, untuk memastikan keselarasan dengan sertifikasi yang menjadi proksi. Penerapan praktik non-inti bersifat opsional;",
        "Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK di aktivitas pertanian tanaman semusim dan tahunan, mengikuti standar akuntansi karbon nasional maupun internasional untuk akuntansi karbon berbasis proyek atau berbasis organisasi. Penilaian GRK tidak perlu diverifikasi oleh pihak ketiga atau eksternal. Kriteria 3 dianggap terpenuhi jika penilaian GRK telah tercakup dalam IFMP sebagaimana dimaksud pada Kriteria 2, atau dalam sertifikasi sebagaimana dimaksud pada Kriteria 1."
      ]
    },
    "TSC_TRANSISI": {
      "title": "Tujuan EO Utama - Klasifikasi Transisi",
      "subtitle": "Karena EO Utama Hijau belum terpenuhi, evaluasi rencana transisi dalam kurun waktu 5 tahun.",
      "items": [
        "Menyediakan Rencana Aksi IFMP yang menjelaskan bentuk transformasi/transisi yang akan dilakukan. Rencana Aksi IFMP berisi rencana kerja dengan batas waktu yang jelas untuk memperoleh sertifikat di tingkat nasional atau internasional yang selaras dengan standar yang diakui secara internasional (Sertifikat didefinisikan pada Bagian C Buku TKBI Versi 3);",
        "Menyediakan Rencana Aksi IFMP dengan batas waktu yang jelas yang bertujuan untuk menerapkan semua praktik inti yang relevan, atau sebanyak mungkin yang dapat diterapkan, untuk memastikan keselarasan dengan sertifikasi yang menjadi proksi. Penerapan praktik non-inti bersifat opsional;",
        "Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK di Aktivitas Pertanian Tanaman Semusim dan Tahunan, mengikuti standar akuntansi karbon nasional maupun internasional untuk akuntansi karbon berbasis proyek atau berbasis organisasi. Penilaian GRK tidak perlu diverifikasi oleh pihak ketiga atau eksternal. Kriteria (3) dianggap terpenuhi jika penilaian GRK termasuk dalam Rencana Aksi IFMP sebagaimana dimaksud dalam Kriteria (2) atau dalam sertifikasi yang ingin dicapai sebagaimana dimaksud dalam Kriteria (1);",
        "Aktivitas dapat tetap berada pada klasifikasi \"Transisi\" selama 5 tahun kalender setelah klasifikasi \"Transisi\" pertama kali didapatkan atau hingga masa berlaku klasifikasi \"Transisi\" telah berakhir (jika relevan), yang mana yang tercapai lebih dahulu. Dalam kurun penilaian setelah masa 5 tahun kalender, Aktivitas harus bertransisi ke klasifikasi \"Hijau\" atau akan diklasifikasikan ulang menjadi \"Tidak Memenuhi Klasifikasi\" apabila Aktivitas tidak bisa bertransisi ke \"Hijau\"."
      ]
    },
    "SDT_EO": {
      "title": "Penilaian EO Utama (SDT - Sector-Agnostic Decision Tree)",
      "subtitle": "Jika kriteria EO Utama SDT tidak terpenuhi, maka aktivitas langsung diklasifikasikan Tidak Memenuhi Klasifikasi.",
      "items": [
        "Aktivitas ekonomi debitur berkontribusi secara substansial terhadap pencapaian tujuan lingkungan hidup (EO Utama) sesuai parameter teknis sektor UMKM/Komersial yang berlaku;",
        "Memiliki bukti perizinan usaha/lingkungan dasar (NIB, SPPL, atau dokumen pengelolaan lingkungan sesuai skala usaha) yang masih berlaku;",
        "Memiliki pencatatan operasional usaha yang dapat diverifikasi untuk memantau efisiensi penggunaan sumber daya dan pengendalian dampak lingkungan."
      ]
    },
    "DNSH": {
      "groups": [
        {
          "header": "Kriteria DNSH - EO1",
          "subHeader": "Aktivitas yang sudah di lakukan",
          "items": [
            "Memiliki rencana untuk mengelola dan meminimalisasi emisi sekurang-kurangnya Scope 1 dan Scope 2 dari Aktivitas terkait;",
            "Memiliki rencana mitigasi lain yang secara prinsip tidak berdampak buruk terhadap EO1."
          ]
        },
        {
          "header": "Kriteria DNSH - EO2",
          "subHeader": "Melakukan Climate Risk and Vulnerability Assessment (CRVA) atau melakukan langkah-langkah paling sedikit sebagai berikut:",
          "items": [
            "Melakukan pengumpulan data terkait kejadian iklim ekstrem historis, proyeksi perubahan iklim dan kondisi kerentanan (keterpaparan, sensitivitas, dan kapasitas adaptasi), serta melakukan penilaian risiko. (Sumber data dapat menggunakan aplikasi Sistem Informasi Data Indeks Kerentanan (SIDIK) yang dimiliki oleh Kementerian Lingkungan Hidup dan Kehutanan Republik Indonesia, atau sumber lainnya). Dokumen berupa: Feasibility Study/UKL-UPL/AMDAL/dokumen kajian lingkungan sejenis;",
            "Menyusun dan melakukan aksi adaptasi (kriteria tambahan). (contoh: membuat drainase, membangun jalan bukan aspal, pengolahan sampah). Dokumen berupa rencana aksi adaptasi dan pemantauan implementasi berkala."
          ]
        },
        {
          "header": "Kriteria DNSH - EO3",
          "subHeader": "Memiliki PROPER minimal BIRU atau memenuhi kriteria berikut:",
          "items": [
            "Memiliki EIA/ESIA Persetujuan Lingkungan dapat berupa dokumen AMDAL (Analisis Mengenai Dampak Lingkungan Hidup)/UKL-UPL (Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan)/SPPL (Surat Pernyataan Kesanggupan Pengelolaan dan Pemantauan Lingkungan Hidup);"
          ]
        }
      ]
    },
    "RMT_2A": {
      "header": "RMT 2a - Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian.",
      "subHeader": "Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian.",
      "items": [
        "Apakah aktivitas ekonomi memulihkan dampak negatif melalui berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain untuk mengurangi dampak negatif yang timbul",
        "Apakah tindakan yang dilakukan berkontribusi terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)",
        "Jika aktivitas ekonomi tersebut baru dan belum dimulai, apakah telah terdapat rencana upaya perbaikan dalam mengatasi potensi kerugian/dampak negatif yang mungkin timbul ke depan"
      ]
    },
    "RMT_2B": {
      "header": "RMT 2b - Aktivitas ekonomi tidak lagi merugikan/berdampak negatif terhadap EO lainnya.",
      "subHeader": "Memastikan aktivitas ekonomi tidak lagi menimbulkan kerugian signifikan bagi EO lain pada saat penilaian.",
      "items": [
        "Apakah hasil pemantauan lingkungan membuktikan bahwa dampak negatif sebelumnya telah dipulihkan sehingga tidak lagi merugikan EO lainnya;",
        "Apakah seluruh baku mutu lingkungan (air, udara, limbah, dan lahan) saat ini telah terpenuhi sesuai ketentuan peraturan perundang-undangan."
      ]
    },
    "RMT_2C": {
      "header": "RMT 2c - Belum ada upaya perbaikan dan masih merugikan.",
      "subHeader": "Dalam hal belum terdapat upaya perbaikan atau masih merugikan/berdampak negatif terhadap EO lainnya, maka perlu ditetapkan rencana upaya perbaikan yang konkrit guna mengatasi kerugian/dampak negatif residual dalam jangka waktu tertentu (misalnya dalam 5 tahun)?.",
      "items": [
        "Apakah terdapat upaya perbaikan yang direncanakan sesuai dengan jangka waktu yang ditentukan?",
        "Apakah upaya perbaikan dan penilaian yang dilakukan telah tepat/proporsional berdasarkan skala operasi bisnis dan tolok ukur industri?",
        "Siapa saja pemangku kepentingan yang terlibat secara langsung dalam rantai pasok aktivitas ekonomi tersebut? Tindakan apa saja yang telah diusulkan dan kontribusinya terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?"
      ]
    },
    "SOCIAL": {
      "groups": [
        {
          "header": "Kriteria Aspek Sosial - Perlindungan dan Penghormatan Hak Asasi Manusia",
          "subHeader": "Entitas memiliki kebijakan atau pedoman yang menjunjung tinggi hak asasi manusia di lingkungan kerja.",
          "items": [
            "Kebebasan berserikat dan pengakuan efektif atas hak untuk berunding bersama.",
            "Penghapusan segala bentuk kerja paksa atau kerja wajib*.",
            "Penghapusan efektif pekerja anak*.",
            "Penghapusan diskriminasi dalam pekerjaan dan jabatan*.",
            "Lingkungan kerja yang aman, selamat dan sehat*."
          ]
        },
        {
          "header": "Kriteria Aspek Sosial - Ketenagakerjaan & K3",
          "subHeader": "Entitas menerapkan praktik untuk menjaga kesehatan dan keselamatan kerja.",
          "items": [
            "Pemenuhan Norma Keselamatan dan Kesehatan Kerja (K3) dan/atau Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).",
            "Setiap pekerja yang mengalami Kecelakaan Kerja (KK) atau Penyakit Akibat Kerja (PAK) maupun penyakit lainnya mendapatkan pelayanan kesehatan secara memadai (sesuai ketentuan).",
            "Setiap pekerja yang menjadi korban KK atau PAK mendapatkan kompensasi berupa pelayanan kesehatan maupun kompensasi lainnya sesuai peraturan perundang-undangan."
          ]
        }
      ]
    }
  }
};

const originalMaster = {
  "sectors": [
    {
      "id": 1,
      "sektor": "Energi dan Ketenagalistrikan",
      "kbli": "35101",
      "metode": "TSC",
      "eoUtama": "Mitigasi Perubahan Iklim",
      "eoShort": "Mitigasi Iklim",
      "status": "Aktif",
      "order": 8,
      "tscItems": [
        {
          "text": "Pembangkitan tenaga listrik dari sumber energi baru dan terbarukan (surya, angin, hidro, panas bumi) dengan intensitas emisi siklus hidup di bawah 100 gCO2e/kWh.",
          "operator": "DAN"
        },
        {
          "text": "Memiliki dokumen studi kelayakan teknis dan rencana pemantauan emisi GRK tahunan yang terverifikasi.",
          "operator": "DAN"
        }
      ],
      "sdtItems": []
    },
    {
      "id": 2,
      "sektor": "Pertanian, Kehutanan, dan Perikanan (AFF)",
      "kbli": "01111",
      "metode": "TSC",
      "eoUtama": "Transisi ke Ekonomi Sirkular dan Pencegahan Polusi",
      "eoShort": "Transisi Ekonomi",
      "status": "Draf",
      "order": 7,
      "tscItems": [
        {
          "text": "Memperoleh sertifikasi di tingkat nasional atau internasional yang selaras dengan standar pertanian/kehutanan berkelanjutan yang diakui secara internasional.",
          "operator": "DAN"
        },
        {
          "text": "Menyediakan IFMP yang menjelaskan bentuk penerapan semua praktik inti yang berlaku dan relevan untuk memastikan keselarasan dengan sertifikasi proksi.",
          "operator": "ATAU"
        },
        {
          "text": "Melakukan penilaian mandiri terhadap sumber dan penyerapan GRK mengikuti standar akuntansi karbon nasional maupun internasional.",
          "operator": "DAN"
        }
      ],
      "sdtItems": []
    },
    {
      "id": 3,
      "sektor": "Information and Communication (IC)",
      "kbli": "62019",
      "metode": "TSC",
      "eoUtama": "Mitigasi Perubahan Iklim",
      "eoShort": "Mitigasi Iklim",
      "status": "Aktif",
      "order": 6,
      "tscItems": [
        {
          "text": "Pengembangan solusi digital, perangkat lunak, atau analitik data yang secara langsung memungkinkan pemantauan, pengurangan, atau penghindaran emisi GRK pada sektor pengguna akhir.",
          "operator": "DAN"
        },
        {
          "text": "Didukung oleh kajian penghematan emisi siklus hidup yang terukur dan dapat diverifikasi secara independen.",
          "operator": "DAN"
        }
      ],
      "sdtItems": []
    },
    {
      "id": 4,
      "sektor": "Professional, Scientific, and Technical (PST)",
      "kbli": "71102",
      "metode": "TSC",
      "eoUtama": "Adaptasi Perubahan Iklim",
      "eoShort": "Adaptasi Iklim",
      "status": "Aktif",
      "order": 5,
      "tscItems": [
        {
          "text": "Jasa konsultansi rekayasa teknis, riset ilmiah, atau pemodelan iklim yang memfasilitasi peningkatan ketahanan fisik infrastruktur terhadap risiko perubahan iklim.",
          "operator": "DAN"
        },
        {
          "text": "Output kajian selaras dengan rencana aksi adaptasi perubahan iklim nasional maupun daerah.",
          "operator": "DAN"
        }
      ],
      "sdtItems": []
    },
    {
      "id": 5,
      "sektor": "Konstruksi dan Real Estate",
      "kbli": "41011",
      "metode": "SDT",
      "eoUtama": "-(Decision Tree)",
      "eoShort": "Mitigasi Iklim",
      "status": "Aktif",
      "order": 4,
      "tscItems": [],
      "sdtItems": [
        {
          "question": "Apakah aktivitas konstruksi/renovasi gedung secara substansial menurunkan konsumsi energi primer minimal 20% dibandingkan standar bangunan nasional?",
          "logicNote": "Jika Ya -> Lanjut Pertanyaan 2 | Jika Tidak -> Evaluasi kategori Transisi"
        },
        {
          "question": "Apakah proyek konstruksi menerapkan pengelolaan limbah konstruksi dan pemilihan material rendah karbon?",
          "logicNote": "Jika Ya -> Memenuhi kriteria kontribusi substansial SDT | Jika Tidak -> Belum memenuhi"
        }
      ]
    },
    {
      "id": 6,
      "sektor": "Manufaktur",
      "kbli": "24101",
      "metode": "SDT",
      "eoUtama": "-(Decision Tree)",
      "eoShort": "Mitigasi Iklim",
      "status": "Draf",
      "order": 3,
      "tscItems": [],
      "sdtItems": [
        {
          "question": "Apakah proses manufaktur menggunakan teknologi efisiensi energi atau bahan baku daur ulang yang menurunkan intensitas emisi GRK per ton produk?",
          "logicNote": "Jika Ya -> Lanjut Pertanyaan 2 | Jika Tidak -> Tidak memenuhi SDT"
        },
        {
          "question": "Apakah fasilitas manufaktur memiliki peta jalan dekarbonisasi terukur hingga tahun 2030?",
          "logicNote": "Jika Ya -> Memenuhi kontribusi substansial SDT | Jika Tidak -> Draf/Transisi"
        }
      ]
    },
    {
      "id": 7,
      "sektor": "Perumahan Berkelanjutan (KPR Hijau)",
      "kbli": "KONSUMTIF-01",
      "metode": "Konsumtif",
      "eoUtama": "Mitigasi Perubahan Iklim",
      "eoShort": "Mitigasi Iklim",
      "status": "Aktif",
      "order": 2,
      "tscItems": [
        {
          "text": "Unit hunian yang dibiayai memiliki sertifikasi bangunan hijau yang diakui (Greenship, EDGE, atau Bangunan Gedung Hijau PUPR minimal peringkat Madya).",
          "operator": "ATAU"
        },
        {
          "text": "Perumahan dilengkapi instalasi panel surya atap serta sistem efisiensi air dan pengelolaan sampah terpadu kawasan.",
          "operator": "DAN"
        }
      ],
      "sdtItems": []
    },
    {
      "id": 8,
      "sektor": "Kendaraan Listrik (KKB EV)",
      "kbli": "KONSUMTIF-02",
      "metode": "Konsumtif",
      "eoUtama": "Mitigasi Perubahan Iklim",
      "eoShort": "Mitigasi Iklim",
      "status": "Aktif",
      "order": 1,
      "tscItems": [
        {
          "text": "Kendaraan bermotor listrik berbasis baterai (Battery Electric Vehicle / BEV) murni dengan emisi gas buang langsung 0 gCO2/km.",
          "operator": "DAN"
        },
        {
          "text": "Dilengkapi Sertifikat Uji Tipe (SUT) dan Sertifikat Registrasi Uji Tipe (SRUT) resmi dari Kementerian Perhubungan.",
          "operator": "DAN"
        }
      ],
      "sdtItems": []
    }
  ],
  "dnsh": [
    {
      "id": "dnsh-1",
      "scope": "UMUM",
      "scopeLabel": "Umum (Semua Sektor TSC & SDT)",
      "eoTag": "EO1",
      "topicTitle": "DNSH untuk EO 1",
      "subPill": "Aktivitas yang dilakukan",
      "items": [
        "Memiliki rencana untuk mengelola dan meminimalisasi emisi sekurang-kurangnya Scope 1 dan Scope 2 dari Aktivitas terkait.",
        "Memiliki rencana mitigasi lain yang secara prinsip tidak berdampak buruk terhadap EO 1 (Mitigasi Perubahan Iklim)."
      ]
    },
    {
      "id": "dnsh-2",
      "scope": "UMUM",
      "scopeLabel": "Umum (Semua Sektor TSC & SDT)",
      "eoTag": "EO3",
      "topicTitle": "DNSH untuk EO 3",
      "subPill": "Memiliki PROPER minimal BIRU atau memenuhi kriteria berikut:",
      "items": [
        "Jika Aktivitas memiliki potensi dampak negatif yang terkait dengan penggunaan sumber daya air, maka Aktivitas perlu mengelola risiko yang berpotensi menurunkan kualitas air dan mengganggu kuantitas air dengan melakukan konsumsi air pada tingkat yang wajar serta memiliki rencana penggunaan air dan pengelolaan konservasi sesuai dengan ketentuan yang berlaku.",
        "Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas udara, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas udara sesuai dengan ketentuan yang berlaku.",
        "Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas tanah, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas tanah sesuai dengan ketentuan yang berlaku."
      ]
    },
    {
      "id": "dnsh-3",
      "scope": "ENABLING",
      "scopeLabel": "Khusus Enabling (Sektor IC & PST)",
      "eoTag": "EO4",
      "topicTitle": "DNSH untuk EO 1 & EO 4 (Sektor Enabling IC & PST)",
      "subPill": "Pengelolaan Efisiensi Energi & Limbah Elektronik (E-Waste)",
      "items": [
        "Pusat data (data center), infrastruktur TIK, dan fasilitas riset teknis menerapkan standar efisiensi energi terukur (PUE) serta rencana transisi menuju energi rendah karbon.",
        "Memiliki prosedur pengelolaan limbah peralatan listrik dan elektronik (e-waste) melalui pengolah berizin untuk mencegah pencemaran lingkungan dan mendorong ekonomi sirkular."
      ]
    },
    {
      "id": "dnsh-4",
      "scope": "AFF",
      "scopeLabel": "Khusus AFF (Agriculture, Forestry & Fishing)",
      "eoTag": "EO3",
      "topicTitle": "DNSH untuk EO 3 & EO 4 (Sektor AFF)",
      "subPill": "Perlindungan Lahan Gambut, Kawasan Konservasi & Tata Kelola Agrokimia",
      "items": [
        "Aktivitas pertanian, kehutanan, dan perikanan tidak dilakukan melalui pembukaan hutan alam primer, kawasan lindung/konservasi, maupun pembakaran lahan gambut baru.",
        "Menerapkan pengelolaan pupuk kimia, pestisida, dan limbah organik budidaya sesuai baku mutu lingkungan agar tidak mencemari daerah aliran sungai dan ekosistem perairan."
      ]
    }
  ],
  "rmt": [
    {
      "id": "rmt-1",
      "topicTitle": "RMT 2a - Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian",
      "items": [
        "Apakah aktivitas ekonomi memulihkan dampak negatif melalui berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain untuk mengurangi dampak negatif yang timbul?",
        "Apakah tindakan yang dilakukan berkontribusi terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?",
        "Jika aktivitas ekonomi tersebut baru dan belum dimulai, apakah telah terdapat rencana upaya perbaikan dalam mengatasi potensi kerugian/dampak negatif yang mungkin timbul ke depan?"
      ]
    },
    {
      "id": "rmt-2",
      "topicTitle": "RMT 2b - Tidak lagi menimbulkan kerugian/dampak negatif yang signifikan bagi EO lain pada saat dilakukan penilaian",
      "items": [
        "Apakah hasil pemantauan independen atau dokumen verifikasi lingkungan membuktikan bahwa dampak negatif sebelumnya telah dipulihkan sepenuhnya dan tidak lagi menimbulkan kerugian signifikan bagi Environmental Objective (EO) lainnya?"
      ]
    },
    {
      "id": "rmt-3",
      "topicTitle": "RMT 2c - Belum ada upaya perbaikan dan masih merugikan",
      "items": [
        "Apakah terdapat upaya perbaikan yang direncanakan sesuai dengan jangka waktu yang ditentukan?",
        "Apakah upaya perbaikan dan penilaian yang dilakukan telah tepat/proporsional berdasarkan skala operasi bisnis dan tolak ukur industri?",
        "Siapa saja pemangku kepentingan yang terlibat secara langsung dalam rantai pasok aktivitas ekonomi tersebut? Tindakan apa saja yang telah diusulkan dan kontribusinya terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?"
      ]
    }
  ],
  "social": [
    {
      "id": "soc-1",
      "topicTitle": "Kriteria Aspek Sosial - Perlindungan dan Penghormatan Hak Asasi Manusia",
      "items": [
        "Kebebasan berserikat dan pengakuan efektif atas hak untuk berunding bersama.",
        "Penghapusan segala bentuk kerja paksa atau kerja wajib*.",
        "Penghapusan efektif pekerja anak*.",
        "Penghapusan diskriminasi dalam pekerjaan dan jabatan*.",
        "Lingkungan kerja yang aman, selamat dan sehat*."
      ]
    },
    {
      "id": "soc-2",
      "topicTitle": "Kriteria Aspek Sosial - Ketenagakerjaan mencakup pekerjaan layak, pencegahan kerja paksa, perlindungan terhadap pekerja perempuan dan anak, serta pengembangan sumber daya manusia",
      "items": [
        "Pemenuhan Norma Keselamatan dan Kesehatan Kerja (K3) dan/atau Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).",
        "Setiap pekerja yang mengalami Kecelakaan Kerja (KK) atau Penyakit Akibat Kerja (PAK) maupun penyakit lainnya mendapatkan pelayanan kesehatan secara memadai (sesuai ketentuan).",
        "Setiap pekerja yang menjadi korban KK atau PAK mendapatkan kompensasi berupa pelayanan kesehatan maupun kompensasi lainnya sesuai peraturan perundang-undangan."
      ]
    }
  ]
};

const originalPortfolio = {
  "recap": [
    {
      "name": "PT Bangsa Bunga",
      "loan": "5000080500",
      "os": 1450000000000,
      "result": "Hijau",
      "scope1": 4250.5,
      "scope2": 1890.25,
      "scope3": 3120,
      "reduction": 1450,
      "tier": "Tier 1",
      "verified": "Ya"
    },
    {
      "name": "PT Tambang Mineral Sejahtera",
      "loan": "5000081200",
      "os": 2780000000000,
      "result": "Transisi",
      "scope1": 48200,
      "scope2": 19450.8,
      "scope3": 12300,
      "reduction": 6200,
      "tier": "Tier 2",
      "verified": "Ya"
    },
    {
      "name": "CV Sumber Bencana",
      "loan": "6123456700",
      "os": 28500000000,
      "result": "Tidak Memenuhi",
      "scope1": 3120.4,
      "scope2": 890.1,
      "scope3": 0,
      "reduction": 0,
      "tier": "Tier 4",
      "verified": "Tidak"
    },
    {
      "name": "PT Baja Utama",
      "loan": "6178902300",
      "os": 890000000000,
      "result": "Transisi",
      "scope1": 31400,
      "scope2": 12150,
      "scope3": 8400,
      "reduction": 4100,
      "tier": "Tier 2",
      "verified": "Ya"
    },
    {
      "name": "PT Mineral Alam Sutera",
      "loan": "6230987600",
      "os": 615000000000,
      "result": "Transisi",
      "scope1": 18900.2,
      "scope2": 6420.5,
      "scope3": 4100,
      "reduction": 2350,
      "tier": "Tier 3",
      "verified": "Tidak"
    },
    {
      "name": "CV Mitra Kontruksi",
      "loan": "7010908000",
      "os": 52400000000,
      "result": "Hijau",
      "scope1": 980,
      "scope2": 410.5,
      "scope3": 620,
      "reduction": 340,
      "tier": "Tier 3",
      "verified": "Tidak"
    },
    {
      "name": "PT Energi Power Indonesia",
      "loan": "7543890200",
      "os": 3620000000000,
      "result": "Hijau",
      "scope1": 1120,
      "scope2": 540,
      "scope3": 1890,
      "reduction": 42500,
      "tier": "Tier 1",
      "verified": "Ya"
    },
    {
      "name": "PT Sawit Lestari Nusantara",
      "loan": "7810293400",
      "os": 1290000000000,
      "result": "Hijau",
      "scope1": 6850,
      "scope2": 1420,
      "scope3": 3200,
      "reduction": 4800,
      "tier": "Tier 1",
      "verified": "Ya"
    },
    {
      "name": "PT Semen Hijau Indonesia",
      "loan": "7920384500",
      "os": 1840000000000,
      "result": "Transisi",
      "scope1": 64500,
      "scope2": 14800,
      "scope3": 9200,
      "reduction": 9400,
      "tier": "Tier 1",
      "verified": "Ya"
    },
    {
      "name": "PT Transportasi Listrik Terpadu",
      "loan": "8019283700",
      "os": 790000000000,
      "result": "Hijau",
      "scope1": 420,
      "scope2": 2890,
      "scope3": 950,
      "reduction": 11200,
      "tier": "Tier 2",
      "verified": "Tidak"
    },
    {
      "name": "PT Tekstil Nusantara Jaya",
      "loan": "8120394800",
      "os": 245000000000,
      "result": "Tidak Memenuhi",
      "scope1": 9450,
      "scope2": 6120,
      "scope3": 3800,
      "reduction": 0,
      "tier": "Tier 3",
      "verified": "Tidak"
    },
    {
      "name": "PT Pengelolaan Limbah Terpadu",
      "loan": "8239405100",
      "os": 128000000000,
      "result": "Hijau",
      "scope1": 780,
      "scope2": 390,
      "scope3": 410,
      "reduction": 8900,
      "tier": "Tier 2",
      "verified": "Tidak"
    },
    {
      "name": "PT Pelabuhan Logistik Maritim",
      "loan": "8340516200",
      "os": 1120000000000,
      "result": "Transisi",
      "scope1": 11200,
      "scope2": 5400,
      "scope3": 3900,
      "reduction": 2100,
      "tier": "Tier 2",
      "verified": "Ya"
    },
    {
      "name": "PT Kawasan Industri Hijau Cikarang",
      "loan": "8451627300",
      "os": 2050000000000,
      "result": "Hijau",
      "scope1": 3210,
      "scope2": 4120,
      "scope3": 2450,
      "reduction": 7600,
      "tier": "Tier 1",
      "verified": "Ya"
    }
  ],
  "history": [
    {
      "name": "PT CIMANGGIS CIBITUNG TOLLWAYS",
      "id": "50000805",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "28 Mar 2026",
          "bakiDebet": 1850000000000,
          "reviewer": "Andi Wijaya (CRR)",
          "note": "Jalan tol konvensional tanpa jalur khusus armada nol-emisi maupun sertifikasi green infrastructure."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "27 Jun 2026",
          "bakiDebet": 1820000000000,
          "reviewer": "Andi Wijaya (CRR)",
          "note": "Belum terdapat dokumen Rencana Mitigasi Risiko (RMT) yang diajukan debitur."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "29 Sep 2026",
          "bakiDebet": 1790000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Evaluasi berkala TW 3 mempertahankan klasifikasi Tidak Memenuhi."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "18 Nov 2026",
          "bakiDebet": 1765000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Status akhir tahun konsisten Tidak Memenuhi Klasifikasi."
        }
      ]
    },
    {
      "name": "CIANJUR ARTA MAKMUR",
      "id": "50001212",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "25 Mar 2026",
          "bakiDebet": 420000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Fasilitas pengolahan limbah biogas masih dalam tahap konstruksi (progres 65%)."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Transisi",
          "date": "24 Jun 2026",
          "bakiDebet": 410000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Uji coba instalasi biogas selesai; menunggu sertifikasi AMDAL & audit pihak ketiga."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "26 Sep 2026",
          "bakiDebet": 398000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Sertifikat efisiensi energi & IPAL terverifikasi. Upgrade klasifikasi dari Transisi menjadi Hijau."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "17 Nov 2026",
          "bakiDebet": 385000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Kinerja penurunan emisi metana melampaui target tahunan; status Hijau dipertahankan."
        }
      ]
    },
    {
      "name": "KRAKATAU SARANA INFRASTRUKTUR",
      "id": "61372468",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "29 Mar 2026",
          "bakiDebet": 1520000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Kawasan industri baja dalam program transisi elektrifikasi dan PLTS atap tahap 1."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Transisi",
          "date": "28 Jun 2026",
          "bakiDebet": 1490000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Penerapan sistem daur ulang air industri & pengurangan intensitas karbon 18%."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "28 Sep 2026",
          "bakiDebet": 1460000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Memenuhi ambang batas TSC kawasan industri hijau & sertifikasi ISO 14064."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "19 Nov 2026",
          "bakiDebet": 1430000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Validasi akhir tahun selesai tanpa catatan temuan lingkungan."
        }
      ]
    },
    {
      "name": "WIDYA TIRTA SELARAS",
      "id": "61900002",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Hijau",
          "date": "21 Mar 2026",
          "bakiDebet": 640000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Pertanian berkelanjutan bersertifikat GAP & bebas pembukaan lahan gambut."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "22 Jun 2026",
          "bakiDebet": 625000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Sistem irigasi presisi hemat air berjalan optimal di seluruh kebun mitra."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "23 Sep 2026",
          "bakiDebet": 610000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Tidak ada perubahan profil risiko lingkungan maupun sosial."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "15 Nov 2026",
          "bakiDebet": 595000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Klasifikasi Hijau konsisten sepanjang 4 triwulan tahun 2026."
        }
      ]
    },
    {
      "name": "SAHUNG BRANTAS ENERGI",
      "id": "65432101",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "24 Mar 2026",
          "bakiDebet": 890000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Pembangkit Minihidro (PLTM) menunggu penyelesaian audit keanekaragaman hayati sungai."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "20 Jun 2026",
          "bakiDebet": 875000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Laporan biodiversitas & DNSH ekosistem air lulus verifikasi; naik menjadi Hijau."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "24 Sep 2026",
          "bakiDebet": 860000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Produksi listrik EBT tersalur 100% ke jaringan PLN."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "16 Nov 2026",
          "bakiDebet": 845000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Status Hijau terkonfirmasi penuh pada evaluasi akhir tahun."
        }
      ]
    },
    {
      "name": "PT MEDCO POWER INDONESIA",
      "id": "72098765",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Hijau",
          "date": "20 Mar 2026",
          "bakiDebet": 2450000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Portofolio infrastruktur energi bersih & koridor rendah emisi terverifikasi penuh."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "19 Jun 2026",
          "bakiDebet": 2410000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Laporan Sustainability Report teraudit memenuhi standar GRI & TKBI."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "21 Sep 2026",
          "bakiDebet": 2370000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Pemantauan berkala tanpa deviasi kriteria teknis."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "18 Nov 2026",
          "bakiDebet": 2330000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Konsisten Hijau selama 4 triwulan berturut-turut."
        }
      ]
    },
    {
      "name": "BUMI MINERAL SULAWESI PT",
      "id": "79988665",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Hijau",
          "date": "26 Mar 2026",
          "bakiDebet": 1340000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Awal tahun menggunakan bauran pasokan PLTA untuk fasilitas smelter rendah karbon."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Transisi",
          "date": "29 Jun 2026",
          "bakiDebet": 1320000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Penambahan unit pembangkit captive non-EBT menurunkan porsi energi bersih; turun ke Transisi."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "30 Sep 2026",
          "bakiDebet": 1295000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Debitur tidak menyampaikan RMT dekarbonisasi hingga batas waktu TW 3; status turun ke TMK."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "19 Nov 2026",
          "bakiDebet": 1270000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Menunggu persetujuan RMT baru untuk periode penilaian tahun 2027."
        }
      ]
    },
    {
      "name": "PT SURYA ENERGI NUSANTARA",
      "id": "81002341",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Hijau",
          "date": "22 Mar 2026",
          "bakiDebet": 920000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "PLTS Utilitas Skala Besar 100% energi terbarukan."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "21 Jun 2026",
          "bakiDebet": 900000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Kinerja operasional sesuai kriteria TSC TKBI."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "22 Sep 2026",
          "bakiDebet": 880000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Evaluasi berkala tanpa temuan."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "15 Nov 2026",
          "bakiDebet": 860000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Status Hijau terverifikasi."
        }
      ]
    },
    {
      "name": "CV AGRO MAKMUR SENTOSA",
      "id": "82004519",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "25 Mar 2026",
          "bakiDebet": 45000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Konversi pupuk organik bertahap 50%."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Transisi",
          "date": "25 Jun 2026",
          "bakiDebet": 43000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Konversi pupuk organik mencapai 80%."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Transisi",
          "date": "25 Sep 2026",
          "bakiDebet": 41000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Proses sertifikasi organik nasional."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "16 Nov 2026",
          "bakiDebet": 39000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Sertifikat organik terbit; upgrade klasifikasi ke Hijau."
        }
      ]
    },
    {
      "name": "PT LOGISTIK MARITIM NUSANTARA",
      "id": "83006782",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "27 Mar 2026",
          "bakiDebet": 780000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Program penggunaan biodiesel B35 & retrofit efisiensi mesin kapal."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Transisi",
          "date": "27 Jun 2026",
          "bakiDebet": 760000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Target penurunan intensitas emisi armada sesuai jadwal RMT."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Transisi",
          "date": "27 Sep 2026",
          "bakiDebet": 740000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Pemantauan berkala menunjukkan kepatuhan jadwal transisi."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Transisi",
          "date": "18 Nov 2026",
          "bakiDebet": 720000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Status Transisi konsisten sesuai roadmap 2026–2028."
        }
      ]
    },
    {
      "name": "PT TEKSTIL MODERN BANDUNG",
      "id": "84008910",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "28 Mar 2026",
          "bakiDebet": 310000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Komitmen perbaikan sistem pengolahan limbah cair tekstil."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "28 Jun 2026",
          "bakiDebet": 300000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Temuan baku mutu limbah cair melebihi ambang DNSH; status turun ke TMK."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "28 Sep 2026",
          "bakiDebet": 290000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Perbaikan instalasi IPAL masih berlangsung."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Tidak Memenuhi Klasifikasi",
          "date": "17 Nov 2026",
          "bakiDebet": 280000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Menunggu hasil uji laboratorium lingkungan terbaru."
        }
      ]
    },
    {
      "name": "PT KAWASAN INDUSTRI HIJAU BATAM",
      "id": "85001122",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "23 Mar 2026",
          "bakiDebet": 1120000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Integrasi microgrid PLTS kawasan mencapai 45%."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "23 Jun 2026",
          "bakiDebet": 1100000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Sertifikasi Eco-Industrial Park terbit; naik menjadi Hijau."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "23 Sep 2026",
          "bakiDebet": 1080000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Kinerja pengelolaan air & energi terbarukan optimal."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "18 Nov 2026",
          "bakiDebet": 1060000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Status Hijau terkonfirmasi pada akhir tahun."
        }
      ]
    },
    {
      "name": "PT PENGELOLAAN AIR BERSIH TIRTA",
      "id": "86003344",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Hijau",
          "date": "21 Mar 2026",
          "bakiDebet": 540000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Infrastruktur air bersih berkelanjutan dengan tingkat kehilangan air (NRW) < 18%."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "21 Jun 2026",
          "bakiDebet": 525000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Evaluasi TW 2 mempertahankan status Hijau."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "21 Sep 2026",
          "bakiDebet": 510000000000,
          "reviewer": "Budi Santoso (CRR)",
          "note": "Evaluasi TW 3 mempertahankan status Hijau."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "16 Nov 2026",
          "bakiDebet": 495000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Konsisten Hijau sepanjang tahun 2026."
        }
      ]
    },
    {
      "name": "PT DAUR ULANG PLASTIK INDONESIA",
      "id": "87005566",
      "quarters": [
        {
          "q": 1,
          "label": "Triwulan 1",
          "status": "Transisi",
          "date": "24 Mar 2026",
          "bakiDebet": 88000000000,
          "reviewer": "Rina Kartika (CRR)",
          "note": "Peningkatan kapasitas lini daur ulang rPET food-grade."
        },
        {
          "q": 2,
          "label": "Triwulan 2",
          "status": "Hijau",
          "date": "24 Jun 2026",
          "bakiDebet": 85000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Lini daur ulang beroperasi penuh; upgrade menjadi Hijau."
        },
        {
          "q": 3,
          "label": "Triwulan 3",
          "status": "Hijau",
          "date": "24 Sep 2026",
          "bakiDebet": 82000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Ekonomi sirkular terverifikasi tanpa temuan."
        },
        {
          "q": 4,
          "label": "Triwulan 4",
          "status": "Hijau",
          "date": "18 Nov 2026",
          "bakiDebet": 79000000000,
          "reviewer": "Anisa Rahma (ESG Admin)",
          "note": "Status Hijau terkonfirmasi penuh."
        }
      ]
    }
  ]
};
