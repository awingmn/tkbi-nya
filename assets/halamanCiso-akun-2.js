// -------------------------------------------------------------------------
        // 1. MASTER DATASET: 8 GROUP PACKAGES (1 ADMIN GRUP + N DEPARTMENTS)
        // -------------------------------------------------------------------------
        const ROLE_FOLDER_MAP = {
            'Unit Bisnis': { operFolder: 'halamanBisnis/overview.html', adminFolder: 'halamanBisnis/kelola_akun.html', shortPath: 'halamanBisnis/', badgeClass: 'bg-teal-100 text-[#006072]' },
            'Financing Risk': { operFolder: 'halamanRisk/overview.html', adminFolder: 'halamanRisk/kelola_akun.html', shortPath: 'halamanRisk/', badgeClass: 'bg-amber-100 text-amber-800' },
            'Unit ESG': { operFolder: 'halamanESG/overview.html', adminFolder: 'halamanESG/kelola_akun.html', shortPath: 'halamanESG/', badgeClass: 'bg-emerald-100 text-emerald-800' },
            'Grup CISO': { operFolder: 'halamanCiso/akun.html', adminFolder: 'halamanCiso/akun.html', shortPath: 'halamanCiso/', badgeClass: 'bg-sky-100 text-sky-900' }
        };

        const GROUP_PACKAGES = [
            {
                id: 'GRP-CB1',
                code: 'CB1',
                slug: 'cb1g',
                name: 'Wholesale Banking Group 1',
                role: 'Unit Bisnis',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.cb1g@bank.co.id',
                    picName: 'Hadi Kusuma',
                    picNip: '19880514',
                    lastLogin: 'Hari ini, 08:15 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'CB1-D1', code: 'DEPT-01', name: 'Departemen Wholesale Korporasi', email: 'dept1.cb1g@bank.co.id', picName: 'Rendra Pratama', picNip: '19920415', lastLogin: 'Hari ini, 09:42 WIB', status: 'Aktif' },
                    { id: 'CB1-D2', code: 'DEPT-02', name: 'Departemen Wholesale Sindikasi', email: 'dept2.cb1g@bank.co.id', picName: 'Siti Nurhaliza', picNip: '19930721', lastLogin: 'Hari ini, 10:05 WIB', status: 'Aktif' },
                    { id: 'CB1-D3', code: 'DEPT-03', name: 'Departemen Wholesale Energi & Tambang', email: 'dept3.cb1g@bank.co.id', picName: 'Bima Sakti', picNip: '19911209', lastLogin: 'Kemarin, 16:30 WIB', status: 'Aktif' }
                ]
            },
            {
                id: 'GRP-CB2',
                code: 'CB2',
                slug: 'cb2g',
                name: 'Wholesale Banking Group 2',
                role: 'Unit Bisnis',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.cb2g@bank.co.id',
                    picName: 'Ratna Sari Dewi',
                    picNip: '19890322',
                    lastLogin: 'Hari ini, 08:40 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'CB2-D1', code: 'DEPT-01', name: 'Departemen Wholesale Agribisnis', email: 'dept1.cb2g@bank.co.id', picName: 'Andi Wijaya', picNip: '19940118', lastLogin: 'Hari ini, 11:12 WIB', status: 'Aktif' },
                    { id: 'CB2-D2', code: 'DEPT-02', name: 'Departemen Wholesale Manufaktur', email: 'dept2.cb2g@bank.co.id', picName: 'Maya Putri', picNip: '19950603', lastLogin: 'Kemarin, 15:48 WIB', status: 'Aktif' }
                ]
            },
            {
                id: 'GRP-SMG',
                code: 'SMG',
                slug: 'smg',
                name: 'SME & Micro Banking Group',
                role: 'Unit Bisnis',
                status: 'Perlu Reset Password',
                adminAccount: {
                    email: 'admin.smg@bank.co.id',
                    picName: 'Budi Santoso',
                    picNip: '19900219',
                    lastLogin: 'Terkunci (Lupa Password)',
                    status: 'Perlu Reset Password'
                },
                departments: [
                    { id: 'SMG-D1', code: 'DEPT-01', name: 'Departemen UMKM Regional Barat', email: 'dept1.smg@bank.co.id', picName: 'Dedi Kurniawan', picNip: '19930511', lastLogin: 'Hari ini, 09:20 WIB', status: 'Aktif' },
                    { id: 'SMG-D2', code: 'DEPT-02', name: 'Departemen UMKM Regional Timur', email: 'dept2.smg@bank.co.id', picName: 'Lina Marlina', picNip: '19940825', lastLogin: 'Hari ini, 10:44 WIB', status: 'Aktif' },
                    { id: 'SMG-D3', code: 'DEPT-03', name: 'Departemen Pembiayaan Mikro & KUR', email: 'dept3.smg@bank.co.id', picName: 'Rizky Ramadhan', picNip: '19960317', lastLogin: 'Kemarin, 17:10 WIB', status: 'Aktif' }
                ]
            },
            {
                id: 'GRP-MBG', code: 'MBG', slug: 'mbg', name: 'Micro Banking Group (UMKM Mikro)',
                role: 'Unit Bisnis', status: 'Aktif',
                adminAccount: {email:'admin.mbg@bank.co.id',picName:'Rizal Hidayat',picNip:'D-MBG',lastLogin:'—',status:'Aktif'},
                departments: [{id:'MBG-D1',code:'DEPT-01',name:'Departemen Pembiayaan Mikro',email:'dept1.mbg@bank.co.id',picName:'Rizal Hidayat',picNip:'D-MBG',lastLogin:'—',status:'Aktif'}]
            },
            {
                id: 'GRP-CM1',
                code: 'CM1',
                slug: 'cm1',
                name: 'Commercial Banking Group 1',
                role: 'Unit Bisnis',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.cm1@bank.co.id',
                    picName: 'Wahyu Nugroho',
                    picNip: '19871108',
                    lastLogin: 'Hari ini, 07:55 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'CM1-D1', code: 'DEPT-01', name: 'Departemen Commercial Jabodetabek', email: 'dept1.cm1@bank.co.id', picName: 'Indah Permata', picNip: '19920930', lastLogin: 'Hari ini, 13:05 WIB', status: 'Aktif' },
                    { id: 'CM1-D2', code: 'DEPT-02', name: 'Departemen Commercial Non-Jabodetabek', email: 'dept2.cm1@bank.co.id', picName: 'Gilang Pratama', picNip: '19931114', lastLogin: 'Kemarin, 14:22 WIB', status: 'Aktif' }
                ]
            },
            {
                id: 'GRP-PFG',
                code: 'PFG / CF1',
                slug: 'cf1',
                name: 'Consumer & Retail Financing Group',
                role: 'Unit Bisnis',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.cf1@bank.co.id',
                    picName: 'Nisa Rahmawati',
                    picNip: '19910615',
                    lastLogin: 'Hari ini, 08:30 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'CF1-D1', code: 'DEPT-01', name: 'Departemen Pembiayaan KPR & Properti', email: 'dept1.cf1@bank.co.id', picName: 'Arief Budiman', picNip: '19940407', lastLogin: 'Hari ini, 11:50 WIB', status: 'Aktif' },
                    { id: 'CF1-D2', code: 'DEPT-02', name: 'Departemen Pembiayaan Kendaraan Bermotor', email: 'dept2.cf1@bank.co.id', picName: 'Yuni Astuti', picNip: '19950228', lastLogin: 'Hari ini, 09:15 WIB', status: 'Aktif' }
                ]
            },
            {
                id: 'GRP-CRR',
                code: 'CRR',
                slug: 'crr',
                name: 'Credit & Financing Risk Review',
                role: 'Financing Risk',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.crr@bank.co.id',
                    picName: 'Asyrafi Malik Wardana',
                    picNip: '19940812',
                    lastLogin: 'Hari ini, 08:05 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'CRR-D1', code: 'DEPT-01', name: 'Departemen Risk Wholesale & Sindikasi', email: 'dept1.crr@bank.co.id', picName: 'Farhan Hakim', picNip: '19920519', lastLogin: 'Hari ini, 14:10 WIB', status: 'Aktif' },
                    { id: 'CRR-D2', code: 'DEPT-02', name: 'Departemen Risk Commercial & UMKM', email: 'dept2.crr@bank.co.id', picName: 'Nadia Utami', picNip: '19930824', lastLogin: 'Hari ini, 12:35 WIB', status: 'Aktif' },
                    { id: 'CRR-D3', code: 'DEPT-03', name: 'Departemen Risk Konsumtif & Kebijakan', email: 'dept3.crr@bank.co.id', picName: 'Eko Prasetyo', picNip: '19911002', lastLogin: 'Kemarin, 16:55 WIB', status: 'Permintaan Reset' }
                ]
            },
            {
                id: 'GRP-ESG',
                code: 'ESG',
                slug: 'esg',
                name: 'Environmental, Social & Governance Unit',
                role: 'Unit ESG',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.esg@bank.co.id',
                    picName: 'Dina Maharani',
                    picNip: '19911103',
                    lastLogin: 'Hari ini, 08:18 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'ESG-D1', code: 'DEPT-01', name: 'Departemen Validasi Taksonomi & Emisi', email: 'dept1.esg@bank.co.id', picName: 'Tara Kusumawardhani', picNip: '19930312', lastLogin: 'Hari ini, 14:40 WIB', status: 'Aktif' },
                    { id: 'ESG-D2', code: 'DEPT-02', name: 'Departemen Tata Kelola & Pelaporan OJK', email: 'dept2.esg@bank.co.id', picName: 'Rama Aditya', picNip: '19920729', lastLogin: 'Hari ini, 11:02 WIB', status: 'Aktif' }
                ]
            },
            {
                id: 'GRP-CISO',
                code: 'CISO',
                slug: 'ciso',
                name: 'Chief Information Security Office',
                role: 'Grup CISO',
                status: 'Aktif',
                adminAccount: {
                    email: 'admin.ciso@bank.co.id',
                    picName: 'Hendra Wijaya',
                    picNip: '19890721',
                    lastLogin: 'Hari ini, 07:45 WIB',
                    status: 'Aktif'
                },
                departments: [
                    { id: 'CISO-D1', code: 'DEPT-01', name: 'Departemen Pengelolaan Akun & Akses', email: 'dept1.ciso@bank.co.id', picName: 'Yoga Pratama', picNip: '19900918', lastLogin: 'Hari ini, 13:50 WIB', status: 'Aktif' },
                    { id: 'CISO-D2', code: 'DEPT-02', name: 'Departemen Kepatuhan & Audit Sistem', email: 'dept2.ciso@bank.co.id', picName: 'Sekar Arum', picNip: '19921205', lastLogin: 'Hari ini, 10:25 WIB', status: 'Aktif' }
                ]
            }
        ];

        // -------------------------------------------------------------------------
        // 2. PERMINTAAN BANTUAN & PERUBAHAN AKUN (FAMILIAR OFFICE WORKFLOW)
        // -------------------------------------------------------------------------
        const HELP_REQUESTS = [
            {
                id: 'REQ-2026-089',
                type: 'Lupa Password',
                groupId: 'GRP-SMG',
                groupCode: 'SMG',
                unitName: 'SME & Micro Banking Group',
                requesterName: 'Budi Santoso',
                requesterNip: '19900219',
                requesterEmail: 'admin.smg@bank.co.id',
                description: 'Akun Admin Grup SMG (admin.smg@bank.co.id) terkunci karena lupa password setelah rotasi koordinator. Mohon diterbitkan password sementara baru.',
                submittedAt: 'Hari ini, 09:15 WIB',
                status: 'Menunggu Tindakan',
                actionType: 'RESET_ADMIN_SMG'
            },
            {
                id: 'REQ-2026-090',
                type: 'Tambah Akun Departemen',
                groupId: 'GRP-CB1',
                groupCode: 'CB1',
                unitName: 'Wholesale Banking Group 1',
                requesterName: 'Hadi Kusuma',
                requesterNip: '19880514',
                requesterEmail: 'admin.cb1g@bank.co.id',
                description: 'Pengajuan pembuatan akun departemen ke-4: Departemen Wholesale Infrastruktur & Energi (dept4.cb1g@bank.co.id) dengan PIC Taufik Hidayat (NIP 19930914).',
                submittedAt: 'Hari ini, 10:30 WIB',
                status: 'Menunggu Tindakan',
                actionType: 'ADD_DEPT_CB1G',
                payload: {
                    deptCode: 'DEPT-04',
                    deptName: 'Departemen Wholesale Infrastruktur & Energi',
                    deptEmail: 'dept4.cb1g@bank.co.id',
                    picName: 'Taufik Hidayat',
                    picNip: '19930914'
                }
            },
            {
                id: 'REQ-2026-091',
                type: 'Mutasi / Pindah Tugas',
                groupId: 'GRP-CRR',
                groupCode: 'CRR',
                unitName: 'Credit & Financing Risk Review',
                requesterName: 'Divisi SDM / HR',
                requesterNip: 'SK-412/2026',
                requesterEmail: 'admin.crr@bank.co.id',
                description: 'Mutasi jabatan Koordinator Admin Grup CRR (admin.crr@bank.co.id) dari Asyrafi Malik Wardana kepada pejabat pengganti Fajar Siddiq (NIP 19900427).',
                submittedAt: 'Hari ini, 11:45 WIB',
                status: 'Menunggu Tindakan',
                actionType: 'MUTATION_ADMIN_CRR',
                payload: {
                    newAdminName: 'Fajar Siddiq',
                    newAdminNip: '19900427'
                }
            },
            {
                id: 'REQ-2026-085',
                type: 'Mutasi / Pindah Tugas',
                groupId: 'GRP-CB2',
                groupCode: 'CB2',
                unitName: 'Wholesale Banking Group 2',
                requesterName: 'Ratna Sari Dewi',
                requesterNip: '19890322',
                requesterEmail: 'admin.cb2g@bank.co.id',
                description: 'Penyesuaian nama koordinator Admin Grup CB2 selesai diproses dan data PIC telah diperbarui.',
                submittedAt: 'Kemarin, 15:10 WIB',
                status: 'Selesai Diproses',
                actionType: 'COMPLETED'
            }
        ];

        // -------------------------------------------------------------------------
        // 3. APPLICATION STATE & HR EMPLOYEE LOOKUP DIRECTORY
        // -------------------------------------------------------------------------
        const HR_EMPLOYEE_DIRECTORY = [
            { nip: '19881204', name: 'Prasetyo Wibowo' },
            { nip: '19900427', name: 'Fajar Siddiq' },
            { nip: '19910819', name: 'Kartika Sari' },
            { nip: '19930914', name: 'Taufik Hidayat' },
            { nip: '19920611', name: 'Novianto Nugroho' }
        ];

        const cisoState = {
            activeTab: 'directory',
            kpiFilter: 'ALL',
            expandedGroupIds: new Set(['GRP-CB1']),
            reqStatusFilter: 'ALL',
            lastCredentialSummary: '',
            resetContext: null,
            addDeptTargetGroupId: null,
            freezeTargetGroupId: null,
            createDeptDrafts: [],
            hrCycleIndex: 0
        };

        // -------------------------------------------------------------------------
        // 4. TAB NAVIGATION & HEADER BREADCRUMB SYNC
        // -------------------------------------------------------------------------
        const TAB_META = {
            directory: {
                breadcrumb: 'Direktori Paket Grup',
                title: 'Manajemen Paket Akun Grup & Permintaan Bantuan Unit Kerja'
            },
            requests: {
                breadcrumb: 'Permintaan Bantuan & Perubahan Akun',
                title: 'Daftar Permintaan Bantuan, Lupa Password & Mutasi Pegawai'
            }
        };

        function switchCisoTab(tabKey) {
            cisoState.activeTab = tabKey;

            ['directory', 'requests'].forEach(key => {
                const viewEl = document.getElementById(`view_${key}`);
                const navBtn = document.getElementById(`navBtn_${key}`);
                if (viewEl) {
                    if (key === tabKey) viewEl.classList.remove('is-hidden');
                    else viewEl.classList.add('is-hidden');
                }
                if (navBtn) {
                    if (key === tabKey) navBtn.classList.add('nav-active');
                    else navBtn.classList.remove('nav-active');
                }
            });

            const meta = TAB_META[tabKey] || TAB_META.directory;
            document.getElementById('headerBreadcrumbCurrent').textContent = meta.breadcrumb;
            document.getElementById('headerMainTitle').textContent = meta.title;

            // Close mobile sidebar if open
            document.getElementById('sidebar').classList.remove('sidebar-open');
            document.getElementById('mobileBackdrop').classList.add('is-hidden');
        }

        // -------------------------------------------------------------------------
        // 5. KPI CARDS, BELL BADGE & REQUEST COUNTERS
        // -------------------------------------------------------------------------
        function updateAllCountersAndKpis() {
            const totalGroups = GROUP_PACKAGES.length;
            const totalAccounts = GROUP_PACKAGES.reduce((sum, g) => sum + 1 + g.departments.length, 0);
            const bisnisGroups = GROUP_PACKAGES.filter(g => g.role === 'Unit Bisnis').length;
            const nonBisnisGroups = GROUP_PACKAGES.filter(g => g.role !== 'Unit Bisnis').length;
            const pendingRequests = HELP_REQUESTS.filter(r => r.status === 'Menunggu Tindakan');

            // Update Directory KPI Cards
            document.getElementById('kpiVal_ALL').textContent = `${totalGroups} Grup`;
            document.getElementById('kpiSub_ALL').textContent = `${totalAccounts} Total Akun Terdaftar`;
            document.getElementById('kpiVal_BISNIS').textContent = `${bisnisGroups} Grup`;
            document.getElementById('kpiVal_NON_BISNIS').textContent = `${nonBisnisGroups} Grup`;
            document.getElementById('kpiVal_REQUESTS').textContent = `${pendingRequests.length} Pengajuan`;

            // Update Badges (Sidebar, Top Header Bell, Tab 2 Pill)
            const sidebarBadge = document.getElementById('sidebarRequestBadge');
            const headerBellBadge = document.getElementById('headerBellBadge');
            const bellCountText = document.getElementById('bellDropdownCount');
            const bellList = document.getElementById('bellDropdownList');
            const reqCounterPill = document.getElementById('requestsPendingCounterPill');

            sidebarBadge.textContent = pendingRequests.length;
            headerBellBadge.textContent = pendingRequests.length;
            bellCountText.textContent = `${pendingRequests.length} Menunggu`;
            if (reqCounterPill) {
                reqCounterPill.textContent = `${pendingRequests.length} Menunggu Tindakan`;
            }

            // Filter pill counts on Tab 2
            document.getElementById('reqCount_ALL').textContent = HELP_REQUESTS.length;
            document.getElementById('reqCount_PENDING').textContent = pendingRequests.length;
            document.getElementById('reqCount_DONE').textContent = HELP_REQUESTS.filter(r => r.status === 'Selesai Diproses').length;

            if (pendingRequests.length === 0) {
                sidebarBadge.classList.add('is-hidden');
                headerBellBadge.classList.add('is-hidden');
                bellList.innerHTML = `<div class="p-4 text-center text-slate-500">Semua permintaan bantuan sudah selesai diproses.</div>`;
            } else {
                sidebarBadge.classList.remove('is-hidden');
                headerBellBadge.classList.remove('is-hidden');
                bellList.innerHTML = pendingRequests.map(r => `
          <div class="p-3 hover:bg-amber-50/60 space-y-1">
            <div class="flex items-center justify-between">
              <span class="font-mono font-extrabold text-[#006072]">${r.id} &bull; ${r.groupCode}</span>
              <span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">${r.type}</span>
            </div>
            <div class="font-bold text-slate-800 leading-snug">${r.requesterName} (${r.unitName})</div>
          </div>
        `).join('');
            }
        }

        // -------------------------------------------------------------------------
        // 6. TAB 1: FILTERING & EXPANDABLE DIRECTORY TABLE RENDERING
        // -------------------------------------------------------------------------
        function applyKpiQuickFilter(kpiKey) {
            cisoState.kpiFilter = kpiKey;

            ['ALL', 'BISNIS', 'NON_BISNIS'].forEach(k => {
                const el = document.getElementById(`kpiBtn_${k}`);
                if (el) {
                    if (k === kpiKey) el.classList.add('kpi-selected');
                    else el.classList.remove('kpi-selected');
                }
            });

            document.getElementById('filterRoleSelect').value = 'ALL';
            document.getElementById('filterStatusSelect').value = 'ALL';
            renderDirectoryTable();
        }

        function handleToolbarFilterChange() {
            cisoState.kpiFilter = 'ALL';
            ['ALL', 'BISNIS', 'NON_BISNIS'].forEach(k => {
                const el = document.getElementById(`kpiBtn_${k}`);
                if (el) el.classList.remove('kpi-selected');
            });
            document.getElementById('kpiBtn_ALL').classList.add('kpi-selected');
            renderDirectoryTable();
        }

        function getFilteredGroupPackages() {
            const roleFilter = document.getElementById('filterRoleSelect').value;
            const statusFilter = document.getElementById('filterStatusSelect').value;
            const query = (document.getElementById('directorySearchInput').value || '').trim().toLowerCase();

            return GROUP_PACKAGES.filter(grp => {
                if (cisoState.kpiFilter === 'BISNIS' && grp.role !== 'Unit Bisnis') return false;
                if (cisoState.kpiFilter === 'NON_BISNIS' && grp.role === 'Unit Bisnis') return false;

                if (roleFilter !== 'ALL' && grp.role !== roleFilter) return false;
                if (statusFilter !== 'ALL' && grp.status !== statusFilter) return false;

                if (query) {
                    const deptBlob = grp.departments.map(d => `${d.code} ${d.name} ${d.email} ${d.picName} ${d.picNip}`).join(' ');
                    const hay = `${grp.code} ${grp.name} ${grp.role} ${grp.adminAccount.email} ${grp.adminAccount.picName} ${grp.adminAccount.picNip} ${deptBlob}`.toLowerCase();
                    if (!hay.includes(query)) return false;
                }

                return true;
            });
        }

        function getGroupStatusBadgeHTML(status) {
            if (status === 'Aktif') {
                return `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[11px]">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Aktif
          </span>
        `;
            }
            if (status === 'Perlu Reset Password') {
                return `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 font-extrabold text-[11px]">
            <span class="w-2 h-2 rounded-full bg-amber-500 dot-pulse-amber"></span>
            Perlu Reset Password
          </span>
        `;
            }
            return `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-300 text-rose-700 font-extrabold text-[11px]">
          <span class="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
          Dibekukan
        </span>
      `;
        }

        function getDeptStatusBadgeHTML(status) {
            if (status === 'Aktif') {
                return `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[10px]">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Aktif
          </span>
        `;
            }
            if (status === 'Permintaan Reset') {
                return `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-800 font-extrabold text-[10px]">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500 dot-pulse-amber"></span>
            Permintaan Reset
          </span>
        `;
            }
            return `
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-slate-600 font-bold text-[10px]">
          <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
          Nonaktif
        </span>
      `;
        }

        function toggleGroupRowExpand(groupId) {
            if (cisoState.expandedGroupIds.has(groupId)) {
                cisoState.expandedGroupIds.delete(groupId);
            } else {
                cisoState.expandedGroupIds.add(groupId);
            }
            renderDirectoryTable();
        }

        function toggleExpandAllGroups() {
            const visibleGroups = getFilteredGroupPackages();
            const allExpanded = visibleGroups.length > 0 && visibleGroups.every(g => cisoState.expandedGroupIds.has(g.id));

            if (allExpanded) {
                visibleGroups.forEach(g => cisoState.expandedGroupIds.delete(g.id));
            } else {
                visibleGroups.forEach(g => cisoState.expandedGroupIds.add(g.id));
            }
            renderDirectoryTable();
        }

        function renderDirectoryTable() {
            updateAllCountersAndKpis();
            const filtered = getFilteredGroupPackages();

            document.getElementById('directoryCountPill').textContent = `${filtered.length} Paket Grup`;

            const allExpanded = filtered.length > 0 && filtered.every(g => cisoState.expandedGroupIds.has(g.id));
            document.getElementById('btnToggleExpandAllText').textContent = allExpanded ? 'Tutup Semua Rincian' : 'Buka Semua Rincian';

            const tbody = document.getElementById('groupDirectoryTableBody');
            if (filtered.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="7" class="py-12 px-4 text-center text-slate-500">
              <div class="font-extrabold text-slate-700 text-sm">Tidak ada paket grup yang sesuai dengan filter saat ini.</div>
              <div class="text-xs mt-1">Klik kartu KPI <strong>Total Paket Grup</strong> atau hapus kata kunci pencarian.</div>
            </td>
          </tr>
        `;
                return;
            }

            tbody.innerHTML = filtered.map(grp => {
                const isExpanded = cisoState.expandedGroupIds.has(grp.id);
                const roleMeta = ROLE_FOLDER_MAP[grp.role] || ROLE_FOLDER_MAP['Unit Bisnis'];
                const totalAcc = 1 + grp.departments.length;
                const isFrozen = grp.status === 'Dibekukan';

                const parentRowHTML = `
          <tr onclick="toggleGroupRowExpand('${grp.id}')" class="group-parent-row ${isExpanded ? 'row-expanded' : ''}">
            <td class="py-3.5 px-3 text-center">
              <button type="button" class="w-7 h-7 rounded-lg border border-slate-300 bg-white hover:border-[#006072] text-slate-700 font-black text-xs inline-flex items-center justify-center cursor-pointer" aria-label="Buka atau Tutup Rincian Grup">
                ${isExpanded ? '&#9662;' : '&#9656;'}
              </button>
            </td>

            <td class="py-3.5 px-3.5">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-md bg-[#006072] text-white font-mono font-extrabold text-[11px]">
                  ${grp.code}
                </span>
                <span class="font-extrabold text-slate-900">${grp.name}</span>
              </div>
            </td>

            <td class="py-3.5 px-3.5 whitespace-nowrap">
              <div>
                <span class="px-2.5 py-0.5 rounded-full font-extrabold text-[11px] ${roleMeta.badgeClass}">
                  ${grp.role}
                </span>
              </div>
              <div class="font-mono text-[11px] text-slate-600 font-bold mt-1">
                ${roleMeta.shortPath}
              </div>
            </td>

            <td class="py-3.5 px-3.5">
              <div class="font-mono font-extrabold text-[#006072]">${grp.adminAccount.email}</div>
              <div class="text-[11px] text-slate-600 mt-0.5">
                PIC: <strong class="text-slate-800">${grp.adminAccount.picName}</strong> <span class="font-mono">(NIP ${grp.adminAccount.picNip})</span>
              </div>
            </td>

            <td class="py-3.5 px-3.5 whitespace-nowrap">
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-slate-900 font-extrabold text-[11px]">
                ${totalAcc} Akun
              </span>
              <div class="text-[11px] text-slate-600 font-semibold mt-1">
                1 Admin Grup + ${grp.departments.length} Departemen
              </div>
            </td>

            <td class="py-3.5 px-3.5 whitespace-nowrap">
              ${getGroupStatusBadgeHTML(grp.status)}
            </td>

            <td class="py-3.5 px-3.5" onclick="event.stopPropagation()">
              <div class="flex items-center justify-center gap-1.5 flex-wrap">
                <button type="button" onclick="openCisoResetModal('${grp.id}', 'ADMIN', null)" class="tbl-act-btn border-amber-300 bg-amber-50/80 hover:bg-amber-100 text-amber-800" title="Reset Password Akun Induk Admin Grup">
                  <span>Reset Password Admin</span>
                </button>
                <button type="button" onclick="openCisoAddDeptModal('${grp.id}')" class="tbl-act-btn border-teal-300 bg-teal-50/80 hover:bg-teal-100 text-[#006072]" title="Tambah Sub-Akun Departemen ke Grup Ini">
                  <span>+ Tambah Dept</span>
                </button>
                <button type="button" onclick="openFreezeGroupModal('${grp.id}')" class="tbl-act-btn ${isFrozen ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-700' : 'border-rose-200 bg-white hover:bg-rose-50 text-rose-700'}" title="${isFrozen ? 'Aktifkan Kembali Paket Grup' : 'Bekukan Sementara Paket Grup'}">
                  <span>${isFrozen ? 'Aktifkan Grup' : 'Bekukan'}</span>
                </button>
              </div>
            </td>
          </tr>
        `;

                if (!isExpanded) return parentRowHTML;

                const adminPageTarget = grp.role === 'Grup CISO' ? 'halamanCiso/akun.html' : `${roleMeta.shortPath}kelola_akun.html`;

                const detailRowHTML = `
          <tr class="bg-slate-50/90">
            <td colspan="7" class="p-4 sm:p-5 border-b-2 border-[#006072]/25">
              <div class="rounded-xl border border-slate-300 bg-white p-4 space-y-4 shadow-2xs">

                <!-- (A) Akun Induk Admin Grup -->
                <div class="p-3.5 rounded-xl bg-teal-50/75 border border-teal-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="px-2 py-0.5 rounded bg-[#006072] text-white text-[10px] font-extrabold uppercase tracking-wider">
                        (A) Akun Induk Admin Grup
                      </span>
                      <span class="font-mono font-extrabold text-[#006072] text-xs">${grp.adminAccount.email}</span>
                      <button type="button" onclick="copyPlainText('${grp.adminAccount.email}', 'E-mail ${grp.adminAccount.email} berhasil disalin.')" class="px-2 py-0.5 rounded bg-white hover:bg-teal-100 border border-slate-300 text-[10px] font-bold text-slate-700 cursor-pointer">
                        Salin
                      </button>
                      <span class="text-slate-600">&bull; Koordinator: <strong class="text-slate-900">${grp.adminAccount.picName}</strong> (NIP ${grp.adminAccount.picNip})</span>
                    </div>
                    <p class="m-0 text-[11px] text-slate-600">
                      <strong>Halaman Tujuan:</strong> <code class="px-1.5 py-0.5 bg-white border border-teal-200 rounded font-mono font-bold text-[#006072]">${adminPageTarget}</code> &mdash; Khusus mengelola akun departemen di grup <strong>${grp.code}</strong> (tanpa menu penilaian atau review).
                    </p>
                  </div>

                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[11px] text-slate-500">Login terakhir: <strong class="text-slate-700">${grp.adminAccount.lastLogin}</strong></span>
                    <button type="button" onclick="openCisoResetModal('${grp.id}', 'ADMIN', null)" class="tbl-act-btn border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900">
                      Reset Password Admin
                    </button>
                  </div>
                </div>

                <!-- (B) Sub-Akun Operasional Departemen -->
                <div class="space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                      (B) Sub-Akun Operasional Departemen (${grp.departments.length} Departemen &rarr; <span class="font-mono text-[#006072]">${roleMeta.operFolder}</span>)
                    </div>
                    <button type="button" onclick="openCisoAddDeptModal('${grp.id}')" class="text-[11px] font-extrabold text-[#006072] hover:underline bg-transparent border-0 p-0 cursor-pointer">
                      + Tambah Sub-Akun Departemen
                    </button>
                  </div>

                  <div class="overflow-x-auto border border-slate-200 rounded-lg">
                    <table class="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr class="bg-slate-100 border-b border-slate-200 text-slate-600 font-extrabold uppercase text-[10px]">
                          <th class="py-2.5 px-3">Nama Departemen</th>
                          <th class="py-2.5 px-3">E-mail Departemen</th>
                          <th class="py-2.5 px-3">PIC Koordinator Aktif &amp; NIP</th>
                          <th class="py-2.5 px-3">Login Terakhir</th>
                          <th class="py-2.5 px-3">Status</th>
                          <th class="py-2.5 px-3 text-center">Bantuan CISO</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-200 bg-white">
                        ${grp.departments.map(dept => {
                    const isDeptOff = dept.status === 'Nonaktif';
                    return `
                            <tr class="hover:bg-slate-50">
                              <td class="py-2.5 px-3">
                                <span class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono font-bold text-[10px] text-slate-700 mr-1.5">${dept.code}</span>
                                <span class="font-bold text-slate-900">${dept.name}</span>
                              </td>
                              <td class="py-2.5 px-3 font-mono font-semibold text-slate-800 whitespace-nowrap">
                                ${dept.email}
                              </td>
                              <td class="py-2.5 px-3">
                                <span class="font-bold text-slate-900">${dept.picName}</span>
                                <span class="font-mono text-[11px] text-slate-500">(NIP ${dept.picNip})</span>
                              </td>
                              <td class="py-2.5 px-3 text-slate-600 whitespace-nowrap">${dept.lastLogin}</td>
                              <td class="py-2.5 px-3 whitespace-nowrap">${getDeptStatusBadgeHTML(dept.status)}</td>
                              <td class="py-2.5 px-3">
                                <div class="flex items-center justify-center gap-1.5">
                                  <button type="button" onclick="openCisoResetModal('${grp.id}', 'DEPT', '${dept.id}')" class="tbl-act-btn border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-800">
                                    Reset Password
                                  </button>
                                  <button type="button" onclick="toggleDepartmentStatusOverride('${grp.id}', '${dept.id}')" class="tbl-act-btn ${isDeptOff ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-white hover:bg-rose-50 text-rose-700'}">
                                    ${isDeptOff ? 'Aktifkan' : 'Nonaktifkan'}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          `;
                }).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </td>
          </tr>
        `;

                return parentRowHTML + detailRowHTML;
            }).join('');
        }

        // -------------------------------------------------------------------------
        // 7. TAB 2: PERMINTAAN BANTUAN & PERUBAHAN AKUN (RENDER & ACTIONS)
        // -------------------------------------------------------------------------
        function applyRequestStatusFilter(statusVal) {
            cisoState.reqStatusFilter = statusVal;

            const pillMap = {
                'ALL': 'reqPill_ALL',
                'Menunggu Tindakan': 'reqPill_PENDING',
                'Selesai Diproses': 'reqPill_DONE'
            };

            Object.entries(pillMap).forEach(([key, id]) => {
                const el = document.getElementById(id);
                if (el) {
                    if (key === statusVal) el.classList.add('pill-active');
                    else el.classList.remove('pill-active');
                }
            });

            renderHelpRequestsTable();
        }

        function getRequestTypeBadgeHTML(type) {
            if (type === 'Lupa Password') {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-[11px]">Lupa Password</span>`;
            }
            if (type === 'Mutasi / Pindah Tugas') {
                return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-800 font-extrabold text-[11px]">Mutasi / Pindah Tugas</span>`;
            }
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-100 border border-teal-300 text-[#006072] font-extrabold text-[11px]">Tambah Akun Departemen</span>`;
        }

        function getRequestStatusBadgeHTML(status) {
            if (status === 'Menunggu Tindakan') {
                return `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 font-extrabold text-[11px]">
            <span class="w-2 h-2 rounded-full bg-amber-500 dot-pulse-amber"></span>
            Menunggu Tindakan
          </span>
        `;
            }
            if (status === 'Selesai Diproses') {
                return `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold text-[11px]">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Selesai Diproses
          </span>
        `;
            }
            return `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[11px]">
          Ditolak
        </span>
      `;
        }

        function renderHelpRequestsTable() {
            updateAllCountersAndKpis();

            const typeFilter = document.getElementById('reqTypeFilterSelect').value;
            const query = (document.getElementById('reqSearchInput').value || '').trim().toLowerCase();

            const filtered = HELP_REQUESTS.filter(req => {
                if (cisoState.reqStatusFilter !== 'ALL' && req.status !== cisoState.reqStatusFilter) return false;
                if (typeFilter !== 'ALL' && req.type !== typeFilter) return false;
                if (query) {
                    const hay = `${req.id} ${req.groupCode} ${req.unitName} ${req.requesterName} ${req.requesterNip} ${req.requesterEmail} ${req.type} ${req.description}`.toLowerCase();
                    if (!hay.includes(query)) return false;
                }
                return true;
            });

            const tbody = document.getElementById('helpRequestsTableBody');
            if (filtered.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="7" class="py-12 px-4 text-center text-slate-500">
              <div class="font-extrabold text-slate-700 text-sm">Tidak ada permintaan bantuan yang cocok dengan filter saat ini.</div>
              <div class="text-xs mt-1">Pilih tab <strong>Semua Permintaan</strong> atau ubah pilihan jenis permintaan.</div>
            </td>
          </tr>
        `;
                return;
            }

            tbody.innerHTML = filtered.map(req => {
                const isPending = req.status === 'Menunggu Tindakan';

                let primaryBtnLabel = 'Setujui & Proses';
                let primaryBtnClass = 'bg-[#006072] hover:bg-[#004856] text-white border-0';
                if (req.type === 'Lupa Password') {
                    primaryBtnLabel = 'Reset Password';
                    primaryBtnClass = 'bg-amber-600 hover:bg-amber-700 text-white border-0';
                } else if (req.type === 'Mutasi / Pindah Tugas') {
                    primaryBtnLabel = 'Sesuaikan Akun';
                    primaryBtnClass = 'bg-[#006072] hover:bg-[#004856] text-white border-0';
                } else if (req.type === 'Tambah Akun Departemen') {
                    primaryBtnLabel = 'Setujui & Buat Akun';
                    primaryBtnClass = 'bg-emerald-700 hover:bg-emerald-800 text-white border-0';
                }

                return `
          <tr class="${isPending ? 'bg-amber-50/20 hover:bg-amber-50/40' : 'hover:bg-slate-50'} transition-colors">
            <!-- 1. No. Pengajuan -->
            <td class="py-3.5 px-3.5 whitespace-nowrap">
              <span class="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-300 font-mono font-extrabold text-slate-800 text-[11px]">
                ${req.id}
              </span>
            </td>

            <!-- 2. Pemohon & Unit Kerja -->
            <td class="py-3.5 px-3.5">
              <div class="font-extrabold text-slate-900">${req.requesterName} <span class="font-mono font-normal text-[11px] text-slate-500">(${req.requesterNip})</span></div>
              <div class="text-[11px] font-bold text-[#006072] mt-0.5">${req.groupCode} &bull; ${req.unitName}</div>
              <div class="font-mono text-[10px] text-slate-500">${req.requesterEmail}</div>
            </td>

            <!-- 3. Jenis Permintaan -->
            <td class="py-3.5 px-3.5 whitespace-nowrap">
              ${getRequestTypeBadgeHTML(req.type)}
            </td>

            <!-- 4. Keterangan Pengajuan -->
            <td class="py-3.5 px-3.5 text-slate-700 leading-relaxed">
              ${req.description}
            </td>

            <!-- 5. Waktu Masuk -->
            <td class="py-3.5 px-3.5 font-mono text-[11px] text-slate-600 whitespace-nowrap">
              ${req.submittedAt}
            </td>

            <!-- 6. Status -->
            <td class="py-3.5 px-3.5 whitespace-nowrap">
              ${getRequestStatusBadgeHTML(req.status)}
            </td>

            <!-- 7. Tindakan -->
            <td class="py-3.5 px-3.5">
              ${isPending ? `
                <div class="flex items-center justify-center gap-1.5 flex-wrap">
                  <button type="button" onclick="processHelpRequest('${req.id}')" class="px-3 py-1.5 rounded-lg font-extrabold text-[11px] cursor-pointer transition-colors ${primaryBtnClass}">
                    ${primaryBtnLabel}
                  </button>
                  <button type="button" onclick="rejectHelpRequest('${req.id}')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-[11px] cursor-pointer">
                    Tolak
                  </button>
                </div>
              ` : `
                <div class="text-center text-[11px] font-semibold text-slate-400">
                  Tidak perlu tindakan
                </div>
              `}
            </td>
          </tr>
        `;
            }).join('');
        }

        function processHelpRequest(reqId) {
            const req = HELP_REQUESTS.find(r => r.id === reqId);
            if (!req || req.status !== 'Menunggu Tindakan') return;

            const grp = GROUP_PACKAGES.find(g => g.id === req.groupId);
            req.status = 'Selesai Diproses';

            if (req.actionType === 'RESET_ADMIN_SMG' && grp) {
                const tempPass = generateTempPassword('TkbiAdmin');
                grp.status = 'Aktif';
                grp.adminAccount.status = 'Aktif';
                grp.adminAccount.lastLogin = 'Menunggu Login Pertama';

                renderHelpRequestsTable();
                renderDirectoryTable();

                openCredentialSummaryModal(
                    `Password Baru Admin Grup ${grp.code} Telah Diterbitkan`,
                    `Pengajuan ${req.id} (${req.type}) telah selesai diproses & akun SMG kembali Aktif`,
                    `No. Pengajuan      : ${req.id}\nGrup Unit Kerja    : ${grp.code} — ${grp.name}\nE-mail Admin Grup  : ${grp.adminAccount.email}\nPassword Sementara : ${tempPass}\nKoordinator PIC    : ${grp.adminAccount.picName} (NIP ${grp.adminAccount.picNip})`
                );
            } else if (req.actionType === 'ADD_DEPT_CB1G' && grp && req.payload) {
                const tempPass = generateTempPassword('TkbiDept');
                grp.departments.push({
                    id: `CB1-D4-${Date.now()}`,
                    code: req.payload.deptCode,
                    name: req.payload.deptName,
                    email: req.payload.deptEmail,
                    picName: req.payload.picName,
                    picNip: req.payload.picNip,
                    lastLogin: 'Belum Pernah Login',
                    status: 'Aktif'
                });
                cisoState.expandedGroupIds.add(grp.id);

                renderHelpRequestsTable();
                renderDirectoryTable();

                openCredentialSummaryModal(
                    `Akun Departemen Baru (${req.payload.deptCode} — ${grp.code}) Berhasil Dibuat`,
                    `Pengajuan ${req.id} disetujui. Data grup ${grp.code} di Direktori Paket Grup telah diperbarui.`,
                    `No. Pengajuan      : ${req.id}\nGrup Induk         : ${grp.code} — ${grp.name}\nDepartemen Baru    : ${req.payload.deptCode} — ${req.payload.deptName}\nE-mail Login Dept  : ${req.payload.deptEmail}\nPassword Sementara : ${tempPass}\nKoordinator PIC    : ${req.payload.picName} (NIP ${req.payload.picNip})`
                );
            } else if (req.actionType === 'MUTATION_ADMIN_CRR' && grp && req.payload) {
                grp.adminAccount.picName = req.payload.newAdminName;
                grp.adminAccount.picNip = req.payload.newAdminNip;
                cisoState.expandedGroupIds.add(grp.id);

                renderHelpRequestsTable();
                renderDirectoryTable();

                showToast(
                    `Pengajuan ${req.id} selesai: Koordinator Admin Grup CRR berhasil diperbarui ke ${req.payload.newAdminName} (NIP ${req.payload.newAdminNip}).`,
                    'success'
                );
            }
        }

        function rejectHelpRequest(reqId) {
            const req = HELP_REQUESTS.find(r => r.id === reqId);
            if (!req || req.status !== 'Menunggu Tindakan') return;

            req.status = 'Ditolak';
            renderHelpRequestsTable();
            showToast(`Pengajuan ${req.id} (${req.type}) ditolak.`, 'warning');
        }

        // -------------------------------------------------------------------------
        // 8. MODAL 1: CREATE NEW GROUP PACKAGE (+ BUAT PAKET AKUN GRUP)
        // -------------------------------------------------------------------------
        function openCreatePackageModal() {
            document.getElementById('cpGroupCodeInput').value = '';
            document.getElementById('cpGroupNameInput').value = '';
            document.getElementById('cpRoleUnitSelect').value = 'Unit Bisnis';
            document.getElementById('cpAdminEmailInput').value = '';
            document.getElementById('cpAdminNameInput').value = '';
            document.getElementById('cpAdminNipInput').value = '';
            document.getElementById('cpHrStatusNote').classList.add('is-hidden');

            cisoState.createDeptDrafts = [
                { name: 'Departemen Operasional 1', picName: '', picNip: '' },
                { name: 'Departemen Operasional 2', picName: '', picNip: '' },
                { name: 'Departemen Operasional 3', picName: '', picNip: '' }
            ];

            syncCreatePackageRoleFolder();
            renderCreatePackageDeptRows();
            openModal('createPackageModal');
        }

        function syncCreatePackageRoleFolder() {
            const roleVal = document.getElementById('cpRoleUnitSelect').value;
            const meta = ROLE_FOLDER_MAP[roleVal] || ROLE_FOLDER_MAP['Unit Bisnis'];
            document.getElementById('cpFolderOperasionalBadge').textContent = meta.operFolder;
            document.getElementById('cpFolderAdminBadge').textContent = meta.adminFolder;
        }

        function syncCreatePackageEmails() {
            const rawCode = document.getElementById('cpGroupCodeInput').value.trim();
            const slug = rawCode.toLowerCase().replace(/[^a-z0-9]/g, '') || 'grup';
            document.getElementById('cpAdminEmailInput').value = rawCode ? `admin.${slug}@bank.co.id` : '';
            renderCreatePackageDeptRows();
        }

        function simulateCheckHrEmployee() {
            const inputNip = document.getElementById('cpAdminNipInput').value.trim();
            const found = HR_EMPLOYEE_DIRECTORY.find(item => item.nip === inputNip);
            const selected = found || HR_EMPLOYEE_DIRECTORY[cisoState.hrCycleIndex % HR_EMPLOYEE_DIRECTORY.length];
            cisoState.hrCycleIndex += 1;

            document.getElementById('cpAdminNipInput').value = selected.nip;
            document.getElementById('cpAdminNameInput').value = selected.name;
            document.getElementById('cpHrStatusNote').classList.remove('is-hidden');
            showToast(`Data Pegawai HR Ditemukan: ${selected.name} (NIP ${selected.nip}) aktif.`, 'info');
        }

        function addCreatePackageDeptRow() {
            const nextNum = cisoState.createDeptDrafts.length + 1;
            cisoState.createDeptDrafts.push({
                name: `Departemen Operasional ${nextNum}`,
                picName: '',
                picNip: ''
            });
            renderCreatePackageDeptRows();
        }

        function removeCreatePackageDeptRow(idx) {
            if (cisoState.createDeptDrafts.length <= 1) {
                showToast('Minimal harus terdapat 1 akun departemen dalam paket grup.', 'warning');
                return;
            }
            cisoState.createDeptDrafts.splice(idx, 1);
            renderCreatePackageDeptRows();
        }

        function updateCreateDeptDraft(idx, field, val) {
            if (cisoState.createDeptDrafts[idx]) {
                cisoState.createDeptDrafts[idx][field] = val;
            }
        }

        function renderCreatePackageDeptRows() {
            const rawCode = document.getElementById('cpGroupCodeInput').value.trim();
            const slug = rawCode.toLowerCase().replace(/[^a-z0-9]/g, '') || 'grup';
            const container = document.getElementById('cpDeptRowsContainer');

            container.innerHTML = cisoState.createDeptDrafts.map((d, idx) => {
                const num = idx + 1;
                const emailPreview = `dept${num}.${slug}@bank.co.id`;
                return `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <div class="sm:col-span-4">
              <div class="text-[10px] font-mono font-extrabold text-[#006072] mb-1">DEPT-0${num} &bull; ${emailPreview}</div>
              <input
                type="text"
                required
                value="${d.name}"
                oninput="updateCreateDeptDraft(${idx}, 'name', this.value)"
                placeholder="Nama Departemen"
                class="ciso-input bg-white"
              />
            </div>
            <div class="sm:col-span-4">
              <label class="block text-[10px] font-bold text-slate-500 mb-1">PIC Koordinator Aktif</label>
              <input
                type="text"
                required
                value="${d.picName}"
                oninput="updateCreateDeptDraft(${idx}, 'picName', this.value)"
                placeholder="Nama Koordinator PIC"
                class="ciso-input bg-white"
              />
            </div>
            <div class="sm:col-span-3">
              <label class="block text-[10px] font-bold text-slate-500 mb-1">NIP PIC</label>
              <input
                type="text"
                required
                maxlength="10"
                value="${d.picNip}"
                oninput="updateCreateDeptDraft(${idx}, 'picNip', this.value)"
                placeholder="19940101"
                class="ciso-input font-mono bg-white"
              />
            </div>
            <div class="sm:col-span-1 flex justify-end pt-4 sm:pt-0">
              <button type="button" onclick="removeCreatePackageDeptRow(${idx})" class="p-2 rounded-lg text-rose-600 hover:bg-rose-50 bg-transparent border-0 cursor-pointer font-bold" title="Hapus Baris Departemen">
                &times;
              </button>
            </div>
          </div>
        `;
            }).join('');
        }

        function generateTempPassword(prefix) {
            const digits = Math.floor(1000 + Math.random() * 9000);
            const symbols = ['#', '@', '!'];
            const sym = symbols[Math.floor(Math.random() * symbols.length)];
            return `${prefix}${sym}${digits}`;
        }

        function handleCreatePackageSubmit(e) {
            e.preventDefault();
            const code = document.getElementById('cpGroupCodeInput').value.trim().toUpperCase();
            const slug = code.toLowerCase().replace(/[^a-z0-9]/g, '') || 'grup';
            const name = document.getElementById('cpGroupNameInput').value.trim();
            const role = document.getElementById('cpRoleUnitSelect').value;
            const adminEmail = document.getElementById('cpAdminEmailInput').value.trim();
            const adminName = document.getElementById('cpAdminNameInput').value.trim();
            const adminNip = document.getElementById('cpAdminNipInput').value.trim();

            const adminTempPass = generateTempPassword('TkbiAdmin');
            const newGroupId = `GRP-${slug.toUpperCase()}-${Date.now()}`;

            const deptRecords = cisoState.createDeptDrafts.map((d, idx) => {
                const num = idx + 1;
                return {
                    id: `${slug.toUpperCase()}-D${num}-${Date.now()}`,
                    code: `DEPT-${String(num).padStart(2, '0')}`,
                    name: d.name.trim(),
                    email: `dept${num}.${slug}@bank.co.id`,
                    picName: d.picName.trim(),
                    picNip: d.picNip.trim(),
                    lastLogin: 'Belum Pernah Login',
                    status: 'Aktif',
                    tempPass: generateTempPassword('TkbiDept')
                };
            });

            GROUP_PACKAGES.unshift({
                id: newGroupId,
                code,
                slug,
                name,
                role,
                status: 'Aktif',
                adminAccount: {
                    email: adminEmail,
                    picName: adminName,
                    picNip: adminNip,
                    lastLogin: 'Belum Pernah Login',
                    status: 'Aktif'
                },
                departments: deptRecords.map(({ tempPass, ...rest }) => rest)
            });

            cisoState.expandedGroupIds.add(newGroupId);

            const roleMeta = ROLE_FOLDER_MAP[role] || ROLE_FOLDER_MAP['Unit Bisnis'];
            const lines = [
                `============================================================`,
                `PAKET AKUN GRUP TKBI ASSESSMENT — ${code} (${name})`,
                `Role Unit          : ${role}`,
                `Halaman Admin Grup : ${roleMeta.adminFolder}`,
                `Halaman Departemen : ${roleMeta.operFolder}`,
                `============================================================`,
                `[1] AKUN INDUK ADMIN GRUP`,
                `    E-mail             : ${adminEmail}`,
                `    Password Sementara : ${adminTempPass}`,
                `    Koordinator PIC    : ${adminName} (NIP ${adminNip})`,
                `------------------------------------------------------------`,
                `[2] SUB-AKUN OPERASIONAL DEPARTEMEN (${deptRecords.length} AKUN)`,
                ...deptRecords.map(d =>
                    `    • ${d.code} — ${d.name}\n      E-mail: ${d.email} | Password: ${d.tempPass} | PIC: ${d.picName} (NIP ${d.picNip})`
                ),
                `============================================================`
            ];

            closeModal('createPackageModal');
            renderDirectoryTable();

            openCredentialSummaryModal(
                `Paket Akun Grup ${code} Berhasil Diterbitkan`,
                `1 Akun Admin Grup + ${deptRecords.length} Akun Departemen siap diserahkan`,
                lines.join('\n')
            );
        }

        function openCredentialSummaryModal(title, subtitle, contentText) {
            cisoState.lastCredentialSummary = contentText;
            document.getElementById('csModalTitle').textContent = title;
            document.getElementById('csModalSub').textContent = subtitle;
            document.getElementById('csCredentialPreBox').textContent = contentText;
            openModal('credentialSummaryModal');
        }

        function copyCredentialSummaryText() {
            copyPlainText(cisoState.lastCredentialSummary, 'Seluruh ringkasan kredensial berhasil disalin ke clipboard.');
        }

        // -------------------------------------------------------------------------
        // 9. MODAL 3: RESET PASSWORD (ADMIN GRUP & DEPARTMENT)
        // -------------------------------------------------------------------------
        function openCisoResetModal(groupId, tier, deptId) {
            const grp = GROUP_PACKAGES.find(g => g.id === groupId);
            if (!grp) return;

            cisoState.resetContext = { groupId, tier, deptId };
            document.getElementById('crpUpdatePicCheck').checked = false;
            document.getElementById('crpPicFieldsBox').classList.add('is-hidden');
            document.getElementById('crpNewPicName').value = '';
            document.getElementById('crpNewPicNip').value = '';

            if (tier === 'ADMIN') {
                document.getElementById('crpModalTitle').textContent = `Reset Password Admin Grup — ${grp.code}`;
                document.getElementById('crpTierBadge').textContent = 'AKUN INDUK ADMIN GRUP';
                document.getElementById('crpTargetEmail').textContent = grp.adminAccount.email;
                document.getElementById('crpTargetTitle').textContent = `${grp.code} — ${grp.name}`;
                document.getElementById('crpCurrentPic').textContent = `PIC Saat Ini: ${grp.adminAccount.picName} (NIP ${grp.adminAccount.picNip})`;
                document.getElementById('crpTempPassInput').value = generateTempPassword('TkbiAdmin');
            } else {
                const dept = grp.departments.find(d => d.id === deptId);
                if (!dept) return;
                document.getElementById('crpModalTitle').textContent = `Reset Password Departemen — ${dept.code}`;
                document.getElementById('crpTierBadge').textContent = `SUB-AKUN DEPARTEMEN (${grp.code})`;
                document.getElementById('crpTargetEmail').textContent = dept.email;
                document.getElementById('crpTargetTitle').textContent = `${dept.code} — ${dept.name}`;
                document.getElementById('crpCurrentPic').textContent = `PIC Saat Ini: ${dept.picName} (NIP ${dept.picNip})`;
                document.getElementById('crpTempPassInput').value = generateTempPassword('TkbiDept');
            }

            openModal('cisoResetPasswordModal');
        }

        function regenerateCisoResetPass() {
            if (!cisoState.resetContext) return;
            const prefix = cisoState.resetContext.tier === 'ADMIN' ? 'TkbiAdmin' : 'TkbiDept';
            document.getElementById('crpTempPassInput').value = generateTempPassword(prefix);
        }

        function toggleCrpPicFields(checked) {
            const box = document.getElementById('crpPicFieldsBox');
            const nameInp = document.getElementById('crpNewPicName');
            const nipInp = document.getElementById('crpNewPicNip');
            if (checked) {
                box.classList.remove('is-hidden');
                nameInp.required = true;
                nipInp.required = true;
            } else {
                box.classList.add('is-hidden');
                nameInp.required = false;
                nipInp.required = false;
            }
        }

        function copySingleResetCredential() {
            const email = document.getElementById('crpTargetEmail').textContent;
            const pass = document.getElementById('crpTempPassInput').value;
            copyPlainText(`E-mail: ${email}\nPassword Sementara: ${pass}`, 'E-mail & password sementara berhasil disalin.');
        }

        function handleCisoResetPasswordSubmit(e) {
            e.preventDefault();
            if (!cisoState.resetContext) return;

            const { groupId, tier, deptId } = cisoState.resetContext;
            const grp = GROUP_PACKAGES.find(g => g.id === groupId);
            if (!grp) return;

            const updatePic = document.getElementById('crpUpdatePicCheck').checked;
            const newPicName = document.getElementById('crpNewPicName').value.trim();
            const newPicNip = document.getElementById('crpNewPicNip').value.trim();

            if (tier === 'ADMIN') {
                grp.status = 'Aktif';
                grp.adminAccount.status = 'Aktif';
                grp.adminAccount.lastLogin = 'Menunggu Login Pertama';

                if (updatePic) {
                    grp.adminAccount.picName = newPicName;
                    grp.adminAccount.picNip = newPicNip;
                }
                showToast(`Password sementara Admin Grup ${grp.adminAccount.email} berhasil diterbitkan.`, 'success');
            } else {
                const dept = grp.departments.find(d => d.id === deptId);
                if (dept) {
                    dept.status = 'Aktif';
                    if (updatePic) {
                        dept.picName = newPicName;
                        dept.picNip = newPicNip;
                    }
                    showToast(`Password sementara ${dept.email} berhasil diterbitkan.`, 'success');
                }
            }

            closeModal('cisoResetPasswordModal');
            renderDirectoryTable();
        }

        // -------------------------------------------------------------------------
        // 10. MODAL 4 & 5: ADD DEPT TO EXISTING GROUP & FREEZE/UNFREEZE GROUP
        // -------------------------------------------------------------------------
        function openCisoAddDeptModal(groupId) {
            const grp = GROUP_PACKAGES.find(g => g.id === groupId);
            if (!grp) return;

            cisoState.addDeptTargetGroupId = groupId;
            const nextNum = grp.departments.length + 1;
            document.getElementById('cadModalSub').textContent = `Tambahkan sub-akun departemen ke paket grup ${grp.code} (${grp.name})`;
            document.getElementById('cadDeptCodeInput').value = `DEPT-${String(nextNum).padStart(2, '0')}`;
            document.getElementById('cadDeptNameInput').value = '';
            document.getElementById('cadDeptEmailInput').value = `dept${nextNum}.${grp.slug}@bank.co.id`;
            document.getElementById('cadPicNameInput').value = '';
            document.getElementById('cadPicNipInput').value = '';

            openModal('cisoAddDeptModal');
        }

        function handleCisoAddDeptSubmit(e) {
            e.preventDefault();
            const grp = GROUP_PACKAGES.find(g => g.id === cisoState.addDeptTargetGroupId);
            if (!grp) return;

            const deptCode = document.getElementById('cadDeptCodeInput').value.trim();
            const deptName = document.getElementById('cadDeptNameInput').value.trim();
            const deptEmail = document.getElementById('cadDeptEmailInput').value.trim();
            const picName = document.getElementById('cadPicNameInput').value.trim();
            const picNip = document.getElementById('cadPicNipInput').value.trim();
            const tempPass = generateTempPassword('TkbiDept');

            grp.departments.push({
                id: `${grp.slug.toUpperCase()}-D${Date.now()}`,
                code: deptCode,
                name: deptName,
                email: deptEmail,
                picName,
                picNip,
                lastLogin: 'Belum Pernah Login',
                status: 'Aktif'
            });

            cisoState.expandedGroupIds.add(grp.id);
            closeModal('cisoAddDeptModal');
            renderDirectoryTable();

            openCredentialSummaryModal(
                `Sub-Akun ${deptCode} (${grp.code}) Berhasil Ditambahkan`,
                `Kredensial departemen siap diserahkan kepada PIC Koordinator`,
                `Grup Induk         : ${grp.code} — ${grp.name}\nDepartemen         : ${deptCode} — ${deptName}\nE-mail Login       : ${deptEmail}\nPassword Sementara : ${tempPass}\nKoordinator PIC    : ${picName} (NIP ${picNip})`
            );
        }

        function openFreezeGroupModal(groupId) {
            const grp = GROUP_PACKAGES.find(g => g.id === groupId);
            if (!grp) return;

            cisoState.freezeTargetGroupId = groupId;
            const isFrozen = grp.status === 'Dibekukan';

            const header = document.getElementById('fgModalHeader');
            const title = document.getElementById('fgModalTitle');
            const desc = document.getElementById('fgModalDesc');
            const btn = document.getElementById('fgConfirmBtn');

            if (isFrozen) {
                header.className = 'px-6 py-4 bg-emerald-700 text-white flex items-center justify-between';
                title.textContent = 'Konfirmasi Aktivasi Kembali Paket Grup';
                desc.innerHTML = 'Mengaktifkan kembali paket grup akan memulihkan akses login bagi <strong>Admin Grup</strong> dan seluruh <strong>Akun Departemen</strong> di bawahnya:';
                btn.className = 'px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold border-0 cursor-pointer';
                btn.textContent = 'Ya, Aktifkan Grup';
            } else {
                header.className = 'px-6 py-4 bg-rose-700 text-white flex items-center justify-between';
                title.textContent = 'Konfirmasi Pembekuan Paket Grup';
                desc.innerHTML = 'Membekukan paket grup akan menangguhkan sementara login untuk <strong>Admin Grup</strong> beserta <strong>seluruh Akun Departemen</strong> di dalam grup tersebut:';
                btn.className = 'px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold border-0 cursor-pointer';
                btn.textContent = 'Ya, Bekukan Grup';
            }

            document.getElementById('fgModalTargetInfo').textContent =
                `${grp.code} — ${grp.name} (1 Admin Grup + ${grp.departments.length} Akun Departemen)`;

            openModal('freezeGroupModal');
        }

        function confirmToggleGroupFreeze() {
            const grp = GROUP_PACKAGES.find(g => g.id === cisoState.freezeTargetGroupId);
            if (!grp) return;

            const nextStatus = grp.status === 'Dibekukan' ? 'Aktif' : 'Dibekukan';
            grp.status = nextStatus;

            closeModal('freezeGroupModal');
            renderDirectoryTable();
            showToast(`Status paket grup ${grp.code} berhasil diubah menjadi ${nextStatus}.`, nextStatus === 'Aktif' ? 'success' : 'warning');
        }

        function toggleDepartmentStatusOverride(groupId, deptId) {
            const grp = GROUP_PACKAGES.find(g => g.id === groupId);
            if (!grp) return;
            const dept = grp.departments.find(d => d.id === deptId);
            if (!dept) return;

            dept.status = dept.status === 'Nonaktif' ? 'Aktif' : 'Nonaktif';
            renderDirectoryTable();
            showToast(`Status ${dept.email} diubah menjadi ${dept.status}.`, 'info');
        }

        // -------------------------------------------------------------------------
        // 11. SESSION HYDRATION, LOGOUT & UI UTILITIES
        // -------------------------------------------------------------------------
        function hydrateCisoSession() {
            try {
                const raw = sessionStorage.getItem('tkbi_auth_session') || localStorage.getItem('tkbi_auth_session');
                if (!raw) return;
                const sess = JSON.parse(raw);
                if (sess && sess.fullName && sess.roleKey === 'CISO') {
                    document.getElementById('ssoUserNameDisplay').textContent = `${sess.fullName} • Grup CISO`;
                }
            } catch (e) {
                // Default Hendra Wijaya
            }
        }

        function handleCisoLogout() {
            try {
                localStorage.removeItem('tkbi_auth_session');
                sessionStorage.removeItem('tkbi_auth_session');
            } catch (e) {
                // Ignore storage restrictions
            }
        }

        function copyPlainText(text, successMsg) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand('copy');
                showToast(successMsg || 'Teks berhasil disalin ke clipboard.', 'info');
            } catch (e) {
                showToast('Gagal menyalin otomatis. Silakan salin secara manual.', 'warning');
            }
            document.body.removeChild(ta);
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-open');
            document.getElementById('mobileBackdrop').classList.toggle('is-hidden');
        }

        function openModal(id) {
            document.getElementById(id).classList.remove('is-hidden');
        }

        function closeModal(id) {
            document.getElementById(id).classList.add('is-hidden');
        }

        function togglePopover(id) {
            const target = document.getElementById(id);
            const willOpen = target.classList.contains('is-hidden');
            closeAllPopovers();
            if (willOpen) target.classList.remove('is-hidden');
        }

        function closeAllPopovers() {
            document.getElementById('bellDropdown').classList.add('is-hidden');
        }

        document.addEventListener('click', e => {
            if (!e.target.closest('#bellPopoverContainer')) {
                closeAllPopovers();
            }
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                [
                    'createPackageModal',
                    'credentialSummaryModal',
                    'cisoResetPasswordModal',
                    'cisoAddDeptModal',
                    'freezeGroupModal',
                    'accountPolicyModal'
                ].forEach(closeModal);
                closeAllPopovers();
            }
        });

        function showToast(message, type = 'success') {
            const container = document.getElementById('toastContainer');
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
            }, 3600);
        }

        // Initialize Application
        window.addEventListener('DOMContentLoaded', () => {
            hydrateCisoSession();
            renderDirectoryTable();
            renderHelpRequestsTable();
        });
