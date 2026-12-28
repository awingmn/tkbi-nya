// -------------------------------------------------------------------------
        // 1. MASTER DICTIONARY: ADMIN GROUPS DATA & GLOBAL getActiveGroup()
        // -------------------------------------------------------------------------
        const ADMIN_GROUPS_DATA = {
            CB1: {
                code: 'CB1',
                slug: 'cb1g',
                name: 'Wholesale Banking Group 1',
                roleLabel: 'Unit Bisnis (1st Line)',
                operTarget: 'halamanBisnis/overview.html',
                adminEmail: 'admin.cb1g@bank.co.id',
                adminName: 'Bima Sakti',
                adminNip: '19930518',
                maxDeptQuota: 6,
                departments: [
                    {
                        id: 'CB1-D1',
                        code: 'DEPT-01',
                        name: 'Departemen Wholesale Korporasi',
                        email: 'dept1.cb1g@bank.co.id',
                        picName: 'Rendra Pratama',
                        picNip: '19920415',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 09:42 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'CB1-D2',
                        code: 'DEPT-02',
                        name: 'Departemen Wholesale Sindikasi',
                        email: 'dept2.cb1g@bank.co.id',
                        picName: 'Siti Nurhaliza',
                        picNip: '19930721',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 10:05 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'CB1-D3',
                        code: 'DEPT-03',
                        name: 'Departemen Wholesale Energi & Tambang',
                        email: 'dept3.cb1g@bank.co.id',
                        picName: 'Andika Pratama',
                        picNip: '19911209',
                        hrisVerified: true,
                        lastLogin: 'Kemarin, 16:30 WIB',
                        status: 'Aktif'
                    }
                ],
                auditLogs: [
                    {
                        time: 'Hari ini, 08:20 WIB',
                        action: 'Reset Password',
                        target: 'dept2.cb1g@bank.co.id',
                        detail: 'Penerbitan password sementara untuk PIC Siti Nurhaliza oleh Admin Grup CB1.'
                    },
                    {
                        time: 'Kemarin, 14:15 WIB',
                        action: 'Update PIC',
                        target: 'dept3.cb1g@bank.co.id',
                        detail: 'Pembaruan koordinator PIC ke Andika Pratama (NIP 19911209) — Mutasi Pegawai Internal.'
                    }
                ]
            },
            SMG: {
                code: 'SMG',
                slug: 'smg',
                name: 'SME & Micro Banking Group',
                roleLabel: 'Unit Bisnis (1st Line)',
                operTarget: 'halamanBisnis/overview.html',
                adminEmail: 'admin.smg@bank.co.id',
                adminName: 'Budi Santoso',
                adminNip: '19900219',
                maxDeptQuota: 6,
                departments: [
                    {
                        id: 'SMG-D1',
                        code: 'DEPT-01',
                        name: 'Departemen UMKM Regional Barat',
                        email: 'dept1.smg@bank.co.id',
                        picName: 'Dedi Kurniawan',
                        picNip: '19930511',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 09:20 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'SMG-D2',
                        code: 'DEPT-02',
                        name: 'Departemen UMKM Regional Timur',
                        email: 'dept2.smg@bank.co.id',
                        picName: 'Lina Marlina',
                        picNip: '19940825',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 10:44 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'SMG-D3',
                        code: 'DEPT-03',
                        name: 'Departemen Pembiayaan Mikro & KUR',
                        email: 'dept3.smg@bank.co.id',
                        picName: 'Rizky Ramadhan',
                        picNip: '19960317',
                        hrisVerified: true,
                        lastLogin: '3 hari lalu',
                        status: 'Nonaktif'
                    }
                ],
                auditLogs: [
                    {
                        time: '3 hari lalu, 16:00 WIB',
                        action: 'Nonaktifkan Akun',
                        target: 'dept3.smg@bank.co.id',
                        detail: 'Penonaktifan sementara selama restrukturisasi tim mikro SMG.'
                    }
                ]
            },
            MBG: {code:'MBG',slug:'mbg',name:'Micro Banking Group (UMKM Mikro)',roleLabel:'Unit Bisnis (1st Line)',
                operTarget:'halamanBisnis/overview.html',adminEmail:'admin.mbg@bank.co.id',adminName:'Rizal Hidayat',adminNip:'D-MBG',maxDeptQuota:6,
                departments:[{id:'MBG-D1',code:'DEPT-01',name:'Departemen Pembiayaan Mikro',email:'dept1.mbg@bank.co.id',picName:'Rizal Hidayat',picNip:'D-MBG',hrisVerified:true,lastLogin:'—',status:'Aktif'}],
                auditLogs:[]},
            CRR: {
                code: 'CRR',
                slug: 'crr',
                name: 'Credit & Financing Risk Review',
                roleLabel: 'Financing Risk (2nd Line)',
                operTarget: 'halamanRisk/overview.html',
                adminEmail: 'admin.crr@bank.co.id',
                adminName: 'Asyrafi Malik Wardana',
                adminNip: '19940812',
                maxDeptQuota: 5,
                departments: [
                    {
                        id: 'CRR-D1',
                        code: 'DEPT-01',
                        name: 'Departemen Risk Wholesale & Sindikasi',
                        email: 'dept1.crr@bank.co.id',
                        picName: 'Farhan Hakim',
                        picNip: '19920519',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 14:10 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'CRR-D2',
                        code: 'DEPT-02',
                        name: 'Departemen Risk Commercial & UMKM',
                        email: 'dept2.crr@bank.co.id',
                        picName: 'Nadia Utami',
                        picNip: '19930824',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 12:35 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'CRR-D3',
                        code: 'DEPT-03',
                        name: 'Departemen Risk Konsumtif & Kebijakan',
                        email: 'dept3.crr@bank.co.id',
                        picName: 'Eko Prasetyo',
                        picNip: '19911002',
                        hrisVerified: true,
                        lastLogin: 'Kemarin, 16:55 WIB',
                        status: 'Aktif'
                    }
                ],
                auditLogs: [
                    {
                        time: 'Hari ini, 09:05 WIB',
                        action: 'Verifikasi HRIS',
                        target: 'dept1.crr@bank.co.id',
                        detail: 'Sinkronisasi data PIC Farhan Hakim (NIP 19920519) terverifikasi aktif.'
                    }
                ]
            },
            ESG: {
                code: 'ESG',
                slug: 'esg',
                name: 'Environmental, Social & Governance Unit',
                roleLabel: 'Unit ESG (Validator)',
                operTarget: 'halamanESG/overview.html',
                adminEmail: 'admin.esg@bank.co.id',
                adminName: 'Dina Maharani',
                adminNip: '19911103',
                maxDeptQuota: 4,
                departments: [
                    {
                        id: 'ESG-D1',
                        code: 'DEPT-01',
                        name: 'Departemen Validasi Taksonomi & Emisi',
                        email: 'dept1.esg@bank.co.id',
                        picName: 'Tara Kusumawardhani',
                        picNip: '19930312',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 14:40 WIB',
                        status: 'Aktif'
                    },
                    {
                        id: 'ESG-D2',
                        code: 'DEPT-02',
                        name: 'Departemen Tata Kelola & Pelaporan OJK',
                        email: 'dept2.esg@bank.co.id',
                        picName: 'Rama Aditya',
                        picNip: '19920729',
                        hrisVerified: true,
                        lastLogin: 'Hari ini, 11:02 WIB',
                        status: 'Aktif'
                    }
                ],
                auditLogs: [
                    {
                        time: 'Kemarin, 11:30 WIB',
                        action: 'Tambah Departemen',
                        target: 'dept2.esg@bank.co.id',
                        detail: 'Penerbitan akun Departemen Tata Kelola & Pelaporan OJK dengan PIC Rama Aditya.'
                    }
                ]
            }
        };

        const HRIS_SAMPLE_EMPLOYEES = [
            { nip: '19930914', name: 'Taufik Hidayat' },
            { nip: '19950618', name: 'Novianto Nugroho' },
            { nip: '19941122', name: 'Kartika Sari Dewi' },
            { nip: '19920805', name: 'Galih Pratama' },
            { nip: '19960119', name: 'Putri Ayuningtyas' }
        ];

        let activeGroupCode = 'CB1';
        let activeKpiFilter = 'ALL';
        let targetResetDeptId = null;
        let targetEditPicDeptId = null;
        let lastCreatedCredentialText = '';
        let hrisCycleIdx = 0;

        // Explicitly defined global getActiveGroup() with safe fallback to 'CB1'
        function getActiveGroup() {
            if (!ADMIN_GROUPS_DATA[activeGroupCode]) {
                activeGroupCode = 'CB1';
            }
            return ADMIN_GROUPS_DATA[activeGroupCode];
        }

        // -------------------------------------------------------------------------
        // 2. SESSION HYDRATION & GROUP CONTEXT SWITCHING
        // -------------------------------------------------------------------------
        function hydrateSessionFromStorage() {
            try {
                const raw = localStorage.getItem('tkbi_auth_session') || sessionStorage.getItem('tkbi_auth_session');
                if (!raw) return;

                const session = JSON.parse(raw);
                if (!session) return;

                let detectedCode = (session.groupCode || '').toUpperCase();
                if (!ADMIN_GROUPS_DATA[detectedCode] && session.email) {
                    const emailLower = session.email.toLowerCase();
                    if (emailLower.includes('mbg')) detectedCode = 'MBG';
                    else if (emailLower.includes('smg')) detectedCode = 'SMG';
                    else if (emailLower.includes('crr') || emailLower.includes('risk')) detectedCode = 'CRR';
                    else if (emailLower.includes('esg')) detectedCode = 'ESG';
                    else if (emailLower.includes('cb1')) detectedCode = 'CB1';
                }

                if (ADMIN_GROUPS_DATA[detectedCode]) {
                    activeGroupCode = detectedCode;
                    if (session.roleKey === 'ADMIN_GRUP' && session.fullName) {
                        const cleanName = session.fullName.replace(/\s*\(.*?\)\s*/g, '').trim();
                        if (cleanName) {
                            ADMIN_GROUPS_DATA[detectedCode].adminName = cleanName;
                        }
                        if (session.nip) {
                            ADMIN_GROUPS_DATA[detectedCode].adminNip = session.nip;
                        }
                    }
                }
            } catch (e) {
                activeGroupCode = 'CB1';
            }
        }

        function switchAdminGroupContext(code) {
            if (!ADMIN_GROUPS_DATA[code]) return;
            activeGroupCode = code;
            activeKpiFilter = 'ALL';
            document.getElementById('deptStatusFilterSelect').value = 'ALL';
            document.getElementById('deptSearchInput').value = '';
            renderAll();
            showToast(`Konteks Admin Grup dialihkan ke ${code} (${getActiveGroup().name}).`, 'info');
        }

        function handleLogout() {
            try {
                localStorage.removeItem('tkbi_auth_session');
                sessionStorage.removeItem('tkbi_auth_session');
            } catch (e) {
                // Ignore storage restrictions
            }
        }

        // -------------------------------------------------------------------------
        // 3. UI RENDERING: HEADER, KPI CARDS, SECTION A, SECTION B, SECTION C
        // -------------------------------------------------------------------------
        function getInitials(name) {
            return (name || 'AG')
                .split(' ')
                .filter(Boolean)
                .slice(0, 2)
                .map(w => w[0].toUpperCase())
                .join('');
        }

        function renderAll() {
            const grp = getActiveGroup();

            // Sync dropdown
            const selector = document.getElementById('groupContextSelector');
            if (selector) selector.value = grp.code;

            // Update Sidebar & Header
            document.getElementById('sidebarGroupBadge').textContent = grp.code;
            document.getElementById('headerGroupCodePill').textContent = grp.code;
            document.getElementById('headerGroupFullName').textContent = `${grp.name} — Administrasi Akun Departemen`;
            document.getElementById('headerAvatarInitials').textContent = getInitials(grp.adminName);
            document.getElementById('headerAdminName').textContent = `${grp.adminName} • Admin ${grp.code}`;
            document.getElementById('headerAdminNip').textContent = `NIP ${grp.adminNip}`;

            // Update 4 KPI Cards
            const totalDepts = grp.departments.length;
            const totalPackageAccounts = 1 + totalDepts;
            const activeDepts = grp.departments.filter(d => d.status === 'Aktif').length;
            const verifiedPics = grp.departments.filter(d => d.hrisVerified).length;
            const logCount = grp.auditLogs.length;

            document.getElementById('kpiVal_TOTAL').textContent = `${totalPackageAccounts} Akun`;
            document.getElementById('kpiSub_TOTAL').textContent = `1 Admin + ${totalDepts} Dept (Kuota Maks ${grp.maxDeptQuota})`;
            document.getElementById('kpiVal_ACTIVE').textContent = `${activeDepts} Aktif`;
            document.getElementById('kpiSub_ACTIVE').textContent = `Dari ${totalDepts} akun departemen terdaftar`;
            document.getElementById('kpiVal_PIC').textContent = `${verifiedPics} PIC HRIS`;
            document.getElementById('kpiVal_LOGS').textContent = `${logCount} Aktivitas`;

            // Update KPI Selection State
            document.getElementById('kpiCard_ALL').classList.toggle('kpi-selected', activeKpiFilter === 'ALL');
            document.getElementById('kpiCard_ACTIVE').classList.toggle('kpi-selected', activeKpiFilter === 'Aktif');

            // Update Section A — Akun Induk Admin Grup
            document.getElementById('secAAdminEmail').textContent = grp.adminEmail;
            document.getElementById('secARoleLabel').textContent = grp.roleLabel;
            document.getElementById('secAAdminPic').textContent = `${grp.adminName} (NIP ${grp.adminNip})`;
            document.getElementById('secAOperTarget').textContent = grp.operTarget;
            document.getElementById('secAQuotaText').textContent = `${totalDepts} / ${grp.maxDeptQuota} Departemen`;
            const quotaPct = Math.min(100, Math.round((totalDepts / grp.maxDeptQuota) * 100));
            document.getElementById('secAQuotaBar').style.width = `${quotaPct}%`;

            // Render Section B & Section C
            renderDepartmentsTable();
            renderAuditLogsTable();
        }

        function applyKpiFilter(statusVal) {
            activeKpiFilter = statusVal;
            document.getElementById('deptStatusFilterSelect').value = statusVal;
            renderAll();
        }

        function handleDeptFilterChange() {
            const val = document.getElementById('deptStatusFilterSelect').value;
            activeKpiFilter = val === 'Aktif' ? 'Aktif' : 'ALL';
            document.getElementById('kpiCard_ALL').classList.toggle('kpi-selected', activeKpiFilter === 'ALL');
            document.getElementById('kpiCard_ACTIVE').classList.toggle('kpi-selected', activeKpiFilter === 'Aktif');
            renderDepartmentsTable();
        }

        function renderDepartmentsTable() {
            const grp = getActiveGroup();
            const statusFilter = document.getElementById('deptStatusFilterSelect').value;
            const query = (document.getElementById('deptSearchInput').value || '').trim().toLowerCase();

            const filtered = grp.departments.filter(dept => {
                if (statusFilter !== 'ALL' && dept.status !== statusFilter) return false;
                if (query) {
                    const hay = `${dept.code} ${dept.name} ${dept.email} ${dept.picName} ${dept.picNip}`.toLowerCase();
                    if (!hay.includes(query)) return false;
                }
                return true;
            });

            document.getElementById('deptTableCountBadge').textContent = `${filtered.length} Departemen`;

            const tbody = document.getElementById('departmentTableBody');
            if (filtered.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="6" class="py-10 px-4 text-center text-slate-500">
              <div class="font-extrabold text-slate-700 text-sm">Tidak ada akun departemen yang cocok dengan pencarian atau filter.</div>
              <div class="text-xs mt-1">Ubah kata kunci pencarian atau pilih <strong>Semua Status</strong>.</div>
            </td>
          </tr>
        `;
                return;
            }

            tbody.innerHTML = filtered.map(dept => {
                const isActive = dept.status === 'Aktif';
                const statusBadge = isActive
                    ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[11px]">
               <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
               Aktif
             </span>`
                    : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-300 text-slate-600 font-bold text-[11px]">
               <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
               Nonaktif
             </span>`;

                return `
          <tr class="hover:bg-slate-50/90 transition-colors">
            <!-- 1. Kode & Nama Departemen -->
            <td class="py-3.5 px-3.5">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono font-extrabold text-[11px] text-slate-800">
                  ${dept.code}
                </span>
                <span class="font-extrabold text-slate-900">${dept.name}</span>
              </div>
            </td>

            <!-- 2. E-mail Akun Departemen -->
            <td class="py-3.5 px-3.5 whitespace-nowrap">
              <div class="inline-flex items-center gap-2">
                <span class="font-mono font-bold text-[#006072]">${dept.email}</span>
                <button type="button" onclick="copyTextToClipboard('${dept.email}', this)" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-teal-100 border border-slate-300 text-[10px] font-bold text-slate-700 cursor-pointer" title="Salin E-mail Departemen">
                  Salin
                </button>
              </div>
            </td>

            <!-- 3. Koordinator PIC Aktif -->
            <td class="py-3.5 px-3.5">
              <div class="font-bold text-slate-900">${dept.picName}</div>
              <div class="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                <span class="font-mono">NIP ${dept.picNip}</span>
                ${dept.hrisVerified ? '<span class="px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[9px]">HRIS</span>' : ''}
              </div>
            </td>

            <!-- 4. Login Terakhir -->
            <td class="py-3.5 px-3.5 text-slate-600 whitespace-nowrap">
              ${dept.lastLogin}
            </td>

            <!-- 5. Status -->
            <td class="py-3.5 px-3.5 whitespace-nowrap">
              ${statusBadge}
            </td>

            <!-- 6. Aksi Pengelolaan (3 Tombol) -->
            <td class="py-3.5 px-3.5">
              <div class="flex items-center justify-center gap-1.5 flex-wrap">
                <button type="button" onclick="openResetPasswordModal('${dept.id}')" class="tbl-act-btn border-amber-300 bg-amber-50/80 hover:bg-amber-100 text-amber-800">
                  Reset Password
                </button>
                <button type="button" onclick="openEditPicModal('${dept.id}')" class="tbl-act-btn border-teal-300 bg-teal-50/80 hover:bg-teal-100 text-[#006072]">
                  Update PIC
                </button>
                <button type="button" onclick="toggleDeptStatus('${dept.id}')" class="tbl-act-btn ${isActive ? 'border-rose-200 bg-white hover:bg-rose-50 text-rose-700' : 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-700'}">
                  ${isActive ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
              </div>
            </td>
          </tr>
        `;
            }).join('');
        }

        function renderAuditLogsTable() {
            const grp = getActiveGroup();
            document.getElementById('auditLogCountBadge').textContent = `${grp.auditLogs.length} Catatan Aktivitas`;

            const tbody = document.getElementById('auditLogTableBody');
            tbody.innerHTML = grp.auditLogs.map(log => `
        <tr class="hover:bg-slate-50">
          <td class="py-2.5 px-3.5 font-mono text-[11px] text-slate-600 whitespace-nowrap">${log.time}</td>
          <td class="py-2.5 px-3.5 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-[#006072] font-extrabold text-[11px]">
              ${log.action}
            </span>
          </td>
          <td class="py-2.5 px-3.5 font-mono font-bold text-slate-800 whitespace-nowrap">${log.target}</td>
          <td class="py-2.5 px-3.5 text-slate-700">${log.detail}</td>
        </tr>
      `).join('');
        }

        function appendAuditLog(action, target, detail) {
            const grp = getActiveGroup();
            const now = new Date();
            const hh = String(now.getHours()).padStart(2, '0');
            const mm = String(now.getMinutes()).padStart(2, '0');
            grp.auditLogs.unshift({
                time: `Hari ini, ${hh}:${mm} WIB`,
                action,
                target,
                detail
            });
        }

        // -------------------------------------------------------------------------
        // 4. MODAL 1: TAMBAH AKUN DEPARTEMEN
        // -------------------------------------------------------------------------
        function openAddDepartmentModal() {
            const grp = getActiveGroup();
            if (grp.departments.length >= grp.maxDeptQuota) {
                showToast(`Kuota departemen grup ${grp.code} sudah mencapai batas maksimum (${grp.maxDeptQuota} departemen). Hubungi Grup CISO untuk penambahan kuota.`, 'warning');
                return;
            }

            const nextNum = grp.departments.length + 1;
            document.getElementById('addDeptModalSubtitle').textContent = `Grup ${grp.code} — ${grp.name} (Sisa Kuota: ${grp.maxDeptQuota - grp.departments.length} departemen)`;
            document.getElementById('addDeptCodeInput').value = `DEPT-${String(nextNum).padStart(2, '0')}`;
            document.getElementById('addDeptNameInput').value = '';
            document.getElementById('addDeptEmailInput').value = `dept${nextNum}.${grp.slug}@bank.co.id`;
            document.getElementById('addDeptPicNameInput').value = '';
            document.getElementById('addDeptPicNipInput').value = '';
            document.getElementById('addDeptHrisBadge').classList.add('is-hidden');

            generateTempPasswordInput('addDeptTempPass');
            openModal('addDepartmentModal');
        }

        function handleSaveNewDepartment(event) {
            event.preventDefault();
            const grp = getActiveGroup();

            const code = document.getElementById('addDeptCodeInput').value.trim();
            const name = document.getElementById('addDeptNameInput').value.trim();
            const email = document.getElementById('addDeptEmailInput').value.trim();
            const picName = document.getElementById('addDeptPicNameInput').value.trim();
            const picNip = document.getElementById('addDeptPicNipInput').value.trim();
            const tempPass = document.getElementById('addDeptTempPass').value.trim();

            if (!name || !email || !picName || !picNip) {
                showToast('Harap lengkapi seluruh data departemen dan koordinator PIC.', 'warning');
                return;
            }

            grp.departments.push({
                id: `${grp.code}-D${Date.now()}`,
                code,
                name,
                email,
                picName,
                picNip,
                hrisVerified: true,
                lastLogin: 'Belum Pernah Login',
                status: 'Aktif'
            });

            appendAuditLog(
                'Tambah Departemen',
                email,
                `Penerbitan akun ${code} (${name}) dengan PIC ${picName} (NIP ${picNip}) oleh ${grp.adminName}.`
            );

            lastCreatedCredentialText =
                `AKUN DEPARTEMEN BARU — TKBI ASSESSMENT\n` +
                `Grup Unit Kerja    : ${grp.code} — ${grp.name}\n` +
                `Departemen         : ${code} — ${name}\n` +
                `E-mail Login       : ${email}\n` +
                `Password Sementara : ${tempPass}\n` +
                `Koordinator PIC    : ${picName} (NIP ${picNip})\n` +
                `Halaman Tujuan     : ${grp.operTarget}`;

            document.getElementById('credentialSummaryPre').textContent = lastCreatedCredentialText;

            closeModal('addDepartmentModal');
            renderAll();
            openModal('credentialSummaryModal');
            showToast(`Akun departemen ${code} (${email}) berhasil dibuat.`, 'success');
        }

        // -------------------------------------------------------------------------
        // 5. MODAL 2: RESET PASSWORD DEPARTEMEN (+ OPSIONAL UPDATE PIC MUTASI)
        // -------------------------------------------------------------------------
        function openResetPasswordModal(deptId) {
            const grp = getActiveGroup();
            const dept = grp.departments.find(d => d.id === deptId);
            if (!dept) return;

            targetResetDeptId = deptId;
            document.getElementById('resetModalSubtitle').textContent = `Grup ${grp.code} — ${grp.name}`;
            document.getElementById('resetDeptCodeBadge').textContent = dept.code;
            document.getElementById('resetDeptEmailDisplay').textContent = dept.email;
            document.getElementById('resetDeptNameDisplay').textContent = dept.name;
            document.getElementById('resetDeptCurrentPic').textContent = `Koordinator PIC Aktif: ${dept.picName} (NIP ${dept.picNip})`;

            document.getElementById('resetAlsoUpdatePicCheck').checked = false;
            document.getElementById('resetPicMutationFields').classList.add('is-hidden');
            document.getElementById('resetNewPicNameInput').value = '';
            document.getElementById('resetNewPicNipInput').value = '';
            document.getElementById('resetNewPicNameInput').required = false;
            document.getElementById('resetNewPicNipInput').required = false;

            generateTempPasswordInput('resetTempPassInput');
            openModal('resetPasswordModal');
        }

        function toggleResetPicFields(checked) {
            const box = document.getElementById('resetPicMutationFields');
            const nameInp = document.getElementById('resetNewPicNameInput');
            const nipInp = document.getElementById('resetNewPicNipInput');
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

        function copyResetCredentialSummary(btnEl) {
            const email = document.getElementById('resetDeptEmailDisplay').textContent;
            const pass = document.getElementById('resetTempPassInput').value;
            copyTextToClipboard(`E-mail: ${email}\nPassword Sementara: ${pass}`, btnEl);
        }

        function handleResetPasswordSubmit(event) {
            event.preventDefault();
            const grp = getActiveGroup();
            const dept = grp.departments.find(d => d.id === targetResetDeptId);
            if (!dept) return;

            const alsoUpdatePic = document.getElementById('resetAlsoUpdatePicCheck').checked;
            const newPicName = document.getElementById('resetNewPicNameInput').value.trim();
            const newPicNip = document.getElementById('resetNewPicNipInput').value.trim();

            let logDetail = `Penerbitan password sementara baru untuk ${dept.email} oleh ${grp.adminName}.`;

            if (alsoUpdatePic && newPicName && newPicNip) {
                const oldPic = `${dept.picName} (NIP ${dept.picNip})`;
                dept.picName = newPicName;
                dept.picNip = newPicNip;
                dept.hrisVerified = true;
                logDetail = `Reset password sekaligus mutasi PIC dari ${oldPic} ke ${newPicName} (NIP ${newPicNip}) oleh ${grp.adminName}.`;
            }

            dept.status = 'Aktif';
            appendAuditLog('Reset Password', dept.email, logDetail);

            closeModal('resetPasswordModal');
            renderAll();
            showToast(`Password sementara baru untuk ${dept.email} berhasil diterbitkan.`, 'success');
        }

        // -------------------------------------------------------------------------
        // 6. MODAL 3: UPDATE PIC DEPARTEMEN (TANPA UBAH EMAIL/PASSWORD)
        // -------------------------------------------------------------------------
        function openEditPicModal(deptId) {
            const grp = getActiveGroup();
            const dept = grp.departments.find(d => d.id === deptId);
            if (!dept) return;

            targetEditPicDeptId = deptId;
            document.getElementById('editPicDeptCode').textContent = dept.code;
            document.getElementById('editPicDeptEmail').textContent = dept.email;
            document.getElementById('editPicDeptName').textContent = dept.name;
            document.getElementById('editPicPreviousInfo').textContent = `PIC Sebelumnya: ${dept.picName} (NIP ${dept.picNip})`;
            document.getElementById('editPicNameInput').value = dept.picName;
            document.getElementById('editPicNipInput').value = dept.picNip;

            openModal('editPicModal');
        }

        function handleEditPicSubmit(event) {
            event.preventDefault();
            const grp = getActiveGroup();
            const dept = grp.departments.find(d => d.id === targetEditPicDeptId);
            if (!dept) return;

            const newName = document.getElementById('editPicNameInput').value.trim();
            const newNip = document.getElementById('editPicNipInput').value.trim();
            const reason = document.getElementById('editPicReasonSelect').value;

            if (!newName || !newNip) {
                showToast('Nama dan NIP koordinator PIC baru wajib diisi.', 'warning');
                return;
            }

            const oldPic = `${dept.picName} (NIP ${dept.picNip})`;
            dept.picName = newName;
            dept.picNip = newNip;
            dept.hrisVerified = true;

            appendAuditLog(
                'Update PIC',
                dept.email,
                `Perubahan PIC dari ${oldPic} menjadi ${newName} (NIP ${newNip}) — ${reason}.`
            );

            closeModal('editPicModal');
            renderAll();
            showToast(`Koordinator PIC ${dept.code} berhasil diperbarui ke ${newName}.`, 'success');
        }

        // -------------------------------------------------------------------------
        // 7. TOGGLE STATUS (NONAKTIFKAN / AKTIFKAN) & HRIS / PASSWORD UTILITIES
        // -------------------------------------------------------------------------
        function toggleDeptStatus(deptId) {
            const grp = getActiveGroup();
            const dept = grp.departments.find(d => d.id === deptId);
            if (!dept) return;

            const nextStatus = dept.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
            dept.status = nextStatus;

            appendAuditLog(
                nextStatus === 'Aktif' ? 'Aktifkan Akun' : 'Nonaktifkan Akun',
                dept.email,
                `Status akun ${dept.code} (${dept.name}) diubah menjadi ${nextStatus} oleh ${grp.adminName}.`
            );

            renderAll();
            showToast(`Status ${dept.email} berhasil diubah menjadi ${nextStatus}.`, nextStatus === 'Aktif' ? 'success' : 'warning');
        }

        function generateTempPasswordInput(targetId) {
            const el = document.getElementById(targetId);
            if (!el) return;
            const digits = Math.floor(1000 + Math.random() * 9000);
            const symbols = ['#', '@', '!'];
            const sym = symbols[Math.floor(Math.random() * symbols.length)];
            el.value = `TkbiDept${sym}${digits}`;
        }

        function simulateHrisLookup(mode) {
            const sample = HRIS_SAMPLE_EMPLOYEES[hrisCycleIdx % HRIS_SAMPLE_EMPLOYEES.length];
            hrisCycleIdx += 1;

            if (mode === 'add') {
                document.getElementById('addDeptPicNameInput').value = sample.name;
                document.getElementById('addDeptPicNipInput').value = sample.nip;
                document.getElementById('addDeptHrisBadge').classList.remove('is-hidden');
            } else if (mode === 'reset') {
                document.getElementById('resetNewPicNameInput').value = sample.name;
                document.getElementById('resetNewPicNipInput').value = sample.nip;
            } else if (mode === 'edit') {
                document.getElementById('editPicNameInput').value = sample.name;
                document.getElementById('editPicNipInput').value = sample.nip;
            }

            showToast(`Data Pegawai HRIS / AD ditemukan: ${sample.name} (NIP ${sample.nip}).`, 'info');
        }

        function copyTextToClipboard(text, btnEl) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand('copy');
                showToast('Berhasil disalin ke clipboard.', 'info');
                if (btnEl && btnEl.tagName === 'BUTTON') {
                    const origText = btnEl.textContent;
                    btnEl.textContent = 'Tersalin ✓';
                    setTimeout(() => {
                        btnEl.textContent = origText;
                    }, 1400);
                }
            } catch (e) {
                showToast('Gagal menyalin otomatis. Silakan salin secara manual.', 'warning');
            }
            document.body.removeChild(ta);
        }

        function scrollToAuditLogSection() {
            const sec = document.getElementById('auditTrailSection');
            if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('sidebar-open');
            document.getElementById('mobileBackdrop').classList.toggle('is-hidden');
        }

        function openModal(id) {
            const el = document.getElementById(id);
            if (el) el.classList.remove('is-hidden');
        }

        function closeModal(id) {
            const el = document.getElementById(id);
            if (el) el.classList.add('is-hidden');
        }

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                ['addDepartmentModal', 'resetPasswordModal', 'editPicModal', 'credentialSummaryModal'].forEach(closeModal);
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

        // Explicitly bind all global handlers to window
        window.getActiveGroup = getActiveGroup;
        window.openAddDepartmentModal = openAddDepartmentModal;
        window.handleSaveNewDepartment = handleSaveNewDepartment;
        window.openResetPasswordModal = openResetPasswordModal;
        window.handleResetPasswordSubmit = handleResetPasswordSubmit;
        window.openEditPicModal = openEditPicModal;
        window.handleEditPicSubmit = handleEditPicSubmit;
        window.toggleDeptStatus = toggleDeptStatus;
        window.switchAdminGroupContext = switchAdminGroupContext;
        window.generateTempPasswordInput = generateTempPasswordInput;
        window.copyTextToClipboard = copyTextToClipboard;
        window.handleLogout = handleLogout;

        // Initialize on DOM load
        window.addEventListener('DOMContentLoaded', () => {
            hydrateSessionFromStorage();
            renderAll();
        });
