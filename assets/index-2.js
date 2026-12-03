// -------------------------------------------------------------------------
        // 1. INTRANET ACCOUNTS DIRECTORY & DEFAULT FOLDER ROUTES
        // -------------------------------------------------------------------------
        const INTRANET_ACCOUNTS = [
            {
                roleKey: 'BISNIS',
                roleLabel: 'Unit Bisnis (Dept 1 • CB1G)',
                groupCode: 'CB1G',
                fullName: 'Rendra Pratama (PIC Dept 1 CB1G)',
                nip: '19920415',
                email: 'dept1.cb1g@bank.co.id',
                password: 'TkbiBisnis2026!',
                folder: 'halamanBisnis',
                badgeClass: 'bg-teal-100 text-[#006072]'
            },
            {
                roleKey: 'RISK',
                roleLabel: 'Financing Risk (Dept 1 • CRR)',
                groupCode: 'CRR',
                fullName: 'Asyrafi Malik Wardana (PIC Dept 1 CRR)',
                nip: '19940812',
                email: 'dept1.crr@bank.co.id',
                password: 'TkbiRisk2026!',
                folder: 'halamanRisk',
                badgeClass: 'bg-amber-100 text-amber-800'
            },
            {
                roleKey: 'ESG',
                roleLabel: 'Unit ESG (Dept 1 • ESG)',
                groupCode: 'ESG',
                fullName: 'Dina Maharani (PIC Dept 1 ESG)',
                nip: '19911103',
                email: 'dept1.esg@bank.co.id',
                password: 'TkbiEsg2026!',
                folder: 'halamanESG',
                badgeClass: 'bg-emerald-100 text-emerald-800'
            },
            {
                roleKey: 'CISO',
                roleLabel: 'Grup CISO (Master IAM)',
                groupCode: 'CISO',
                fullName: 'Hendra Wijaya (Lead CISO IAM)',
                nip: '19890721',
                email: 'ciso.admin@bank.co.id',
                password: 'TkbiCiso2026!',
                folder: 'halamanCiso',
                badgeClass: 'bg-sky-100 text-sky-900'
            },
            {
                roleKey: 'ADMIN_GRUP',
                roleLabel: 'Admin Grup (Koordinator CB1G)',
                groupCode: 'CB1G',
                fullName: 'Bima Sakti (Admin Grup CB1G)',
                nip: '19930518',
                email: 'admin.cb1g@bank.co.id',
                password: 'TkbiAdminGrup2026!',
                folder: 'adminGrupBisnis',
                badgeClass: 'bg-amber-100 text-amber-900'
            }
        ];

        const extraDemoGroups = ['CB2G','CB3G','SMG','CM1','CM2','PFA','MAG','SRG','CRG','CMR'];
        extraDemoGroups.forEach((code, i) => {
            const roleKey = ['SRG','CRG','CMR'].includes(code) ? 'RISK' : 'BISNIS';
            const template = INTRANET_ACCOUNTS.find(row => row.roleKey === roleKey);
            INTRANET_ACCOUNTS.push({ ...template, groupCode: code, fullName: 'Akun Demo ' + code,
                roleLabel: (roleKey === 'RISK' ? 'Financing Risk' : 'Unit Bisnis') + ' · ' + code,
                nip: 'D-' + (1001 + i), email: 'dept1.' + code.toLowerCase() + '@bank.co.id' });
        });
        document.addEventListener('DOMContentLoaded', () => {
            const button = document.querySelector('button[onclick*="fillDemoCredentials"]');
            if (!button) return;
            const menu = document.createElement('select');
            menu.className = 'w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white';
            menu.setAttribute('aria-label','Pilih akun demo tambahan');
            menu.add(new Option('Pilihan akun demo lainnya',''));
            extraDemoGroups.forEach(code => menu.add(new Option(code,code)));
            menu.addEventListener('change', () => fillDemoCredentials(menu.value));
            button.parentElement.insertAdjacentElement('afterend',menu);
        });

        const DEFAULT_ROUTE_FILES = {
            BISNIS: 'overview.html',
            RISK: 'overview.html',
            ESG: 'overview.html',
            CISO: 'akun.html',
            ADMIN_GRUP: 'kelolaAkun.html'
        };

        let redirectTimerId = null;

        function getRouteFilesConfig() {
            try {
                const saved = localStorage.getItem('tkbi_route_config');
                if (saved) {
                    return { ...DEFAULT_ROUTE_FILES, ...JSON.parse(saved) };
                }
            } catch (e) {
                // Fallback if localStorage is restricted
            }
            return { ...DEFAULT_ROUTE_FILES };
        }

        function updateRouteBadgesUI() {
            const cfg = getRouteFilesConfig();
            const elBisnis = document.getElementById('badgeRoute_BISNIS');
            const elRisk = document.getElementById('badgeRoute_RISK');
            const elEsg = document.getElementById('badgeRoute_ESG');
            const elCiso = document.getElementById('badgeRoute_CISO');
            const elAdminGrup = document.getElementById('badgeRoute_ADMIN_GRUP');

            if (elBisnis) elBisnis.textContent = `halamanBisnis/${cfg.BISNIS}`;
            if (elRisk) elRisk.textContent = `halamanRisk/${cfg.RISK}`;
            if (elEsg) elEsg.textContent = `halamanESG/${cfg.ESG}`;
            if (elCiso) elCiso.textContent = `halamanCiso/${cfg.CISO}`;
            if (elAdminGrup) elAdminGrup.textContent = `adminGrupBisnis/${cfg.ADMIN_GRUP}`;
        }

        // -------------------------------------------------------------------------
        // 2. VIEW SWITCHING: LANDING PAGE <-> LOGIN PAGE
        // -------------------------------------------------------------------------
        function navigateToLogin() {
            document.getElementById('landingView').classList.add('is-hidden');
            document.getElementById('loginView').classList.remove('is-hidden');
            updateRouteBadgesUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
                const emailField = document.getElementById('loginEmailInput');
                if (emailField) emailField.focus();
            }, 100);
        }

        function navigateToLanding() {
            document.getElementById('loginView').classList.add('is-hidden');
            document.getElementById('landingView').classList.remove('is-hidden');
            hideLoginError();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // -------------------------------------------------------------------------
        // 3. LOGIN FORM HANDLERS & ROLE DETECTION
        // -------------------------------------------------------------------------
        function togglePasswordVisibility() {
            const input = document.getElementById('loginPasswordInput');
            const iconShow = document.getElementById('eyeIconShow');
            const iconHide = document.getElementById('eyeIconHide');

            if (input.type === 'password') {
                input.type = 'text';
                iconShow.classList.add('is-hidden');
                iconHide.classList.remove('is-hidden');
            } else {
                input.type = 'password';
                iconShow.classList.remove('is-hidden');
                iconHide.classList.add('is-hidden');
            }
        }

        function fillDemoCredentials(roleKey) {
            const account = INTRANET_ACCOUNTS.find(acc => acc.roleKey === roleKey || acc.groupCode === roleKey);
            if (!account) return;

            document.getElementById('loginEmailInput').value = account.email;
            document.getElementById('loginPasswordInput').value = account.password;
            hideLoginError();
        }

        function showLoginError(message) {
            const box = document.getElementById('loginErrorBox');
            document.getElementById('loginErrorText').textContent = message;
            box.classList.remove('is-hidden');
        }

        function hideLoginError() {
            document.getElementById('loginErrorBox').classList.add('is-hidden');
        }

        function resolveAccountByEmail(emailInput) {
            const cleanEmail = emailInput.trim().toLowerCase();

            // Exact match against predefined intranet accounts
            const exactMatch = INTRANET_ACCOUNTS.find(acc => acc.email.toLowerCase() === cleanEmail);
            if (exactMatch) return exactMatch;

            return null;
        }

        function handleLoginSubmit(event) {
            event.preventDefault();
            hideLoginError();

            const emailVal = document.getElementById('loginEmailInput').value.trim();
            const passVal = document.getElementById('loginPasswordInput').value;

            if (!emailVal || !passVal) {
                showLoginError('Harap lengkapi E-mail korporat dan Password intranet Anda.');
                return;
            }

            const matchedAccount = resolveAccountByEmail(emailVal);
            if (!matchedAccount) {
                showLoginError('E-mail tidak terdaftar pada grup peran TKBI (Unit Bisnis / Financing Risk / ESG / CISO / Admin Grup). Gunakan tombol simulasi akun di bawah atau periksa kembali e-mail Anda.');
                return;
            }

            if (passVal !== matchedAccount.password) {
                showLoginError('Password akun demo tidak sesuai.');
                return;
            }

            // Build destination relative URL based on role folder
            const routeCfg = getRouteFilesConfig();
            const fallbackFiles = {
                BISNIS: 'overview.html',
                RISK: 'overview.html',
                ESG: 'overview.html',
                CISO: 'akun.html',
                ADMIN_GRUP: 'kelolaAkun.html'
            };
            const targetFile = routeCfg[matchedAccount.roleKey] || fallbackFiles[matchedAccount.roleKey];
            const targetPath = `${matchedAccount.folder}/${targetFile}`;

            // Save authenticated user session to localStorage & sessionStorage
            const sessionPayload = {
                authenticated: true,
                roleKey: matchedAccount.roleKey,
                roleLabel: matchedAccount.roleLabel,
                groupCode: matchedAccount.groupCode || 'CB1G',
                fullName: matchedAccount.fullName,
                nip: matchedAccount.nip,
                email: matchedAccount.email,
                folder: matchedAccount.folder,
                targetPath,
                loginTimestamp: new Date().toISOString()
            };

            try {
                localStorage.setItem('tkbi_auth_session', JSON.stringify(sessionPayload));
                sessionStorage.setItem('tkbi_auth_session', JSON.stringify(sessionPayload));
            } catch (e) {
                // Ignore storage restrictions
            }

            // Show Verification & Auto-Redirect Modal
            const badgeEl = document.getElementById('redirectRoleBadge');
            badgeEl.className = `inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase ${matchedAccount.badgeClass}`;
            badgeEl.textContent = matchedAccount.roleLabel;

            document.getElementById('redirectUserGreeting').textContent =
                `Selamat datang, ${matchedAccount.fullName} (NIP: ${matchedAccount.nip})`;
            document.getElementById('redirectTargetPathText').textContent = targetPath;

            const anchorEl = document.getElementById('redirectDirectAnchor');
            anchorEl.setAttribute('href', targetPath);

            openModal('redirectOverlayModal');

            if (redirectTimerId) clearTimeout(redirectTimerId);
            redirectTimerId = setTimeout(() => {
                window.location.href = targetPath;
            }, 1300);
        }

        function cancelRedirectPreview() {
            if (redirectTimerId) {
                clearTimeout(redirectTimerId);
                redirectTimerId = null;
            }
            closeModal('redirectOverlayModal');
        }

        // -------------------------------------------------------------------------
        // 4. FORGOT PASSWORD MODAL HANDLER
        // -------------------------------------------------------------------------
        function handleForgotPasswordSubmit(event) {
            event.preventDefault();
            const email = document.getElementById('fpEmailInput').value.trim().toLowerCase();
            const nip = document.getElementById('fpNipInput').value.trim();

            const isAdminOrCiso = email.startsWith('admin.') || email.includes('ciso');
            const handlerUnit = isAdminOrCiso ? 'Grup CISO IAM' : 'Admin Grup Unit Kerja Anda';

            const successBox = document.getElementById('fpSuccessAlert');
            const successText = document.getElementById('fpSuccessText');

            successText.innerHTML =
                `Permintaan reset password untuk <strong>${email}</strong> (NIP PIC: <span class="font-mono font-bold">${nip}</span>) telah diteruskan ke <strong>${handlerUnit}</strong>. Password sementara baru akan segera diinformasikan kepada Anda.`;
            successBox.classList.remove('is-hidden');
        }

        // -------------------------------------------------------------------------
        // 5. ROUTE FILE CUSTOMIZER MODAL
        // -------------------------------------------------------------------------
        function openRouteConfigModal() {
            const cfg = getRouteFilesConfig();
            document.getElementById('cfgFileBisnis').value = cfg.BISNIS;
            document.getElementById('cfgFileRisk').value = cfg.RISK;
            document.getElementById('cfgFileEsg').value = cfg.ESG;
            document.getElementById('cfgFileCiso').value = cfg.CISO;
            document.getElementById('cfgFileAdminGrup').value = cfg.ADMIN_GRUP;
            openModal('routeConfigModal');
        }

        function saveRouteConfig(event) {
            event.preventDefault();
            const newCfg = {
                BISNIS: document.getElementById('cfgFileBisnis').value.trim() || 'overview.html',
                RISK: document.getElementById('cfgFileRisk').value.trim() || 'overview.html',
                ESG: document.getElementById('cfgFileEsg').value.trim() || 'overview.html',
                CISO: document.getElementById('cfgFileCiso').value.trim() || 'akun.html',
                ADMIN_GRUP: document.getElementById('cfgFileAdminGrup').value.trim() || 'kelolaAkun.html'
            };

            try {
                localStorage.setItem('tkbi_route_config', JSON.stringify(newCfg));
            } catch (e) {
                // Ignore storage error
            }

            updateRouteBadgesUI();
            closeModal('routeConfigModal');
        }

        // -------------------------------------------------------------------------
        // 6. MODAL HELPERS & INITIALIZATION
        // -------------------------------------------------------------------------
        function openModal(id) {
            document.getElementById(id).classList.remove('is-hidden');
        }

        function closeModal(id) {
            document.getElementById(id).classList.add('is-hidden');
        }

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                ['forgotPasswordModal', 'routeConfigModal'].forEach(closeModal);
            }
        });

        window.addEventListener('DOMContentLoaded', () => {
            updateRouteBadgesUI();
        });
