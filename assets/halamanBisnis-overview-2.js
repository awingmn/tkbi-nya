// -------------------------------------------------------------------------
    // 1. MASTER DATASET PER GRUP
    // -------------------------------------------------------------------------
    const baseGroupData = groups.map(group => ({ group, unitLabel: group === 'MBG' ? 'MBG — UMKM Mikro' : group,
      riskGroup: riskFor(group), segmen: segments[riskFor(group)].name,
      wajib: new Set(debtors.filter(row=>row.group===group).map(row=>row.customerCif)).size,
      belum: 0, workflow: {risk:0} }));

    const periodMultipliers = {
      'NOV_2026': { outFactor: 1.0, fillFactor: 1.0, label: 'Nov 2026 (EOD)' },
      'OKT_2026': { outFactor: 0.97, fillFactor: 0.91, label: 'Okt 2026' },
      'Q3_2026': { outFactor: 0.94, fillFactor: 0.85, label: 'Q3 2026' },
      '30_07_2025': { outFactor: 0.88, fillFactor: 0.68, label: '30/07/2025' }
    };

    

    // Active Logged-In Session State
    let activeUserSession = {
      roleKey: 'BISNIS',
      roleLabel: 'Unit Bisnis (Dept 1 • CB1)',
      groupCode: 'CB1',
      fullName: 'Rendra Pratama',
      nip: '19920415',
      email: 'dept1.cb1g@bank.co.id',
      isGroupLocked: true
    };

    let classificationChartMode = 'LD';
    let chartInstances = {};

    // -------------------------------------------------------------------------
    // 2. INITIALIZE AUTHENTICATED USER SESSION (SINGLE LOGGED-IN ACCOUNT)
    // -------------------------------------------------------------------------
    function initAuthenticatedSession() {
      try {
        const raw = sessionStorage.getItem('tkbi_auth_session') || localStorage.getItem('tkbi_auth_session');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.email) {
            const cleanName = (parsed.fullName || 'Rendra Pratama').split('(')[0].trim();
            const detectedGroup = (parsed.groupCode || 'CB1').toUpperCase();
            const isAllGroupRole = parsed.roleKey === 'ESG' || parsed.roleKey === 'CISO' || detectedGroup === 'ALL';

            activeUserSession = {
              roleKey: parsed.roleKey || 'BISNIS',
              roleLabel: parsed.roleLabel || `Unit Bisnis • ${detectedGroup}`,
              groupCode: isAllGroupRole ? 'ALL' : detectedGroup,
              fullName: cleanName,
              nip: parsed.nip || '19920415',
              email: parsed.email,
              isGroupLocked: !isAllGroupRole
            };
          }
        }
      } catch (e) {
        // Fallback ke default session Unit Bisnis CB1
      }

      // Compute initials for avatar badge
      const initials = activeUserSession.fullName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join('') || 'U';

      const shortRoleBadge = activeUserSession.groupCode === 'ALL'
        ? activeUserSession.roleLabel
        : `Unit Bisnis • ${activeUserSession.groupCode}`;

      // Populate Top-Right Account Pill & Dropdown (Only Active Logged-in User)
      document.getElementById('headerUserAvatar').textContent = initials;
      document.getElementById('headerUserName').textContent = activeUserSession.fullName;
      document.getElementById('headerUserRole').textContent = shortRoleBadge;

      document.getElementById('dropdownRoleBadge').textContent = shortRoleBadge;
      document.getElementById('dropdownUserName').textContent = activeUserSession.fullName;
      document.getElementById('dropdownUserEmail').textContent = activeUserSession.email;
      document.getElementById('dropdownUserNip').textContent = activeUserSession.nip;
      document.getElementById('notifGroupTag').textContent =
        activeUserSession.groupCode === 'ALL' ? 'All Group' : `Grup ${activeUserSession.groupCode}`;

      // Apply RBAC Scope automatically based on logged-in user
      const segmenSelect = document.getElementById('filterSegmen');
      const grupSelect = document.getElementById('filterGrup');
      const rbacBanner = document.getElementById('rbacBanner');
      const rbacBannerText = document.getElementById('rbacBannerText');
      const dropdownScopeNote = document.getElementById('dropdownScopeNote');

      if (activeUserSession.isGroupLocked && activeUserSession.groupCode !== 'ALL') {
        const grpObj = baseGroupData.find(g => g.group === activeUserSession.groupCode);
        if (grpObj) {
          segmenSelect.value = grpObj.segmen;
          segmenSelect.disabled = true;
          grupSelect.value = grpObj.group;
          grupSelect.disabled = true;

          document.getElementById('navPenilaianBadge').textContent = grpObj.belum;
          document.getElementById('navRekapBadge').textContent = grpObj.wajib;
        }
        rbacBanner.classList.remove('hidden');
        rbacBannerText.innerHTML = `<strong>Sesi Akun Aktif (${activeUserSession.email}):</strong> Data portofolio disesuaikan otomatis untuk cakupan <strong>Grup ${activeUserSession.groupCode}</strong>.`;
        dropdownScopeNote.innerHTML = `Hak akses data terkunci pada portofolio <strong>Grup ${activeUserSession.groupCode}</strong>.`;
      } else {
        segmenSelect.value = 'ALL';
        segmenSelect.disabled = false;
        grupSelect.value = 'ALL';
        grupSelect.disabled = false;
        rbacBanner.classList.add('hidden');
        dropdownScopeNote.innerHTML = `Hak akses lintas seluruh grup portofolio aktif.`;
      }

      renderNotifications();
    }

    function toggleAccountMenu() {
      const dropdown = document.getElementById('accountDropdown');
      const btn = document.getElementById('accountMenuBtn');
      const chevron = document.getElementById('accountChevronIcon');
      const isHidden = dropdown.classList.contains('hidden');

      // Tutup popover notifikasi jika sedang terbuka
      document.getElementById('notifPopover').classList.add('hidden');

      if (isHidden) {
        dropdown.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        chevron.classList.add('rotate-180');
      } else {
        dropdown.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        chevron.classList.remove('rotate-180');
      }
    }

    function handleLogout() {
      try {
        localStorage.removeItem('tkbi_auth_session');
        sessionStorage.removeItem('tkbi_auth_session');
      } catch (e) {
        // Ignore storage errors
      }
      showToast('Berhasil keluar dari akun. Mengarahkan ke halaman login...', 'info');
      setTimeout(() => {
        window.location.href = '../index.html';
      }, 650);
    }

    // -------------------------------------------------------------------------
    // 3. HELPER FORMATTING FUNCTIONS
    // -------------------------------------------------------------------------
    function formatRupiahFull(num) {
      return 'Rp ' + Math.round(num).toLocaleString('id-ID');
    }

    function formatRupiahTriliun(num) {
      const trillions = num / 1e12;
      if (trillions >= 1) {
        return 'Rp ' + trillions.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' T';
      }
      const billions = num / 1e9;
      return 'Rp ' + billions.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' M';
    }

    function formatNumber(num) {
      return Math.round(num).toLocaleString('id-ID');
    }

    // -------------------------------------------------------------------------
    // 4. DATA COMPUTATION BASED ON ACTIVE FILTERS
    // -------------------------------------------------------------------------
    // Dashboard calculations and rendering are shared in overview-bridge.js.
    function getFilteredDataset() {}
    function updateDashboard() {}

    function selectGroupRow(groupCode) {
      const selectGrup = document.getElementById('filterGrup');

      if (activeUserSession.isGroupLocked && activeUserSession.groupCode !== groupCode) {
        showToast(`Akses ditolak: Akun Anda hanya memiliki otorisasi data untuk Grup ${activeUserSession.groupCode}.`, 'warning');
        return;
      }

      if (activeUserSession.isGroupLocked) {
        showToast(`Anda sedang melihat portofolio Grup ${groupCode}.`, 'info');
        return;
      }

      if (selectGrup.value === groupCode) {
        selectGrup.value = 'ALL';
        showToast('Filter grup dilepas. Menampilkan seluruh grup.', 'info');
      } else {
        selectGrup.value = groupCode;
        showToast(`Dashboard difilter khusus untuk portofolio grup ${groupCode}.`, 'success');
      }
      updateDashboard();
    }

    function clearGroupSelection() {
      if (activeUserSession.isGroupLocked) {
        showToast(`Grup terkunci pada ${activeUserSession.groupCode} sesuai hak akses akun Anda.`, 'warning');
        return;
      }
      document.getElementById('filterGrup').value = 'ALL';
      updateDashboard();
    }

    function onSegmenChange() {
      const segmenVal = document.getElementById('filterSegmen').value;
      const grupSelect = document.getElementById('filterGrup');
      if (grupSelect.value !== 'ALL') {
        const grpObj = baseGroupData.find(g => g.group === grupSelect.value);
        if (grpObj && segmenVal !== 'ALL' && grpObj.segmen !== segmenVal) {
          grupSelect.value = 'ALL';
        }
      }
      updateDashboard();
    }

    function resetFilters() {
      document.getElementById('filterPeriode').value = 'NOV_2026';

      if (activeUserSession.isGroupLocked && activeUserSession.groupCode !== 'ALL') {
        const grpObj = baseGroupData.find(g => g.group === activeUserSession.groupCode);
        if (grpObj) {
          document.getElementById('filterSegmen').value = grpObj.segmen;
          document.getElementById('filterGrup').value = grpObj.group;
        }
      } else {
        document.getElementById('filterSegmen').value = 'ALL';
        document.getElementById('filterGrup').value = 'ALL';
      }

      updateDashboard();
      showToast('Filter dashboard telah diatur ulang.', 'info');
    }

    function renderNotifications() {
      const grp = activeUserSession.groupCode === 'ALL' ? 'CB1' : activeUserSession.groupCode;
      const list = [
        { badge: 'Returned Risk', color: 'bg-rose-100 text-rose-800', sender: 'Risk - CRR', text: `Fasilitas di ${grp} dikembalikan: lengkapi sertifikat AMDAL/UKL-UPL.`, time: '09.05 WIB' },
        { badge: 'Info Sistem', color: 'bg-teal-100 text-teal-800', sender: 'Sistem TKBI', text: `Sinkronisasi EOD untuk portofolio ${grp} berhasil diperbarui.`, time: '00.15 WIB' }
      ];
      document.getElementById('bellBadge').textContent = list.length;
      const container = document.getElementById('notifList');
      container.innerHTML = list.map(n => `
        <div class="p-3.5 hover:bg-slate-50 transition-colors">
          <div class="flex items-center justify-between mb-1">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${n.color}">${n.badge}</span>
            <span class="text-[10px] text-slate-400 font-medium">${n.time}</span>
          </div>
          <p class="font-bold text-slate-800">${n.sender}</p>
          <p class="text-slate-600 mt-0.5 leading-snug">${n.text}</p>
        </div>
      `).join('');
    }

    function exportApoloReport() {
      const { totals } = getFilteredDataset();
      const periode = document.getElementById('filterPeriode').selectedOptions[0].text;
      showToast(
        `Menyiapkan ekspor APOLO OJK (${periode}) untuk ${formatNumber(totals.terisi)} fasilitas terisi.`,
        'success'
      );
    }

    function toggleSidebar() {
      const sidebar = document.getElementById('sidebar');
      const backdrop = document.getElementById('mobileBackdrop');
      sidebar.classList.toggle('-translate-x-full');
      backdrop.classList.toggle('hidden');
    }

    function toggleNotificationPopover() {
      document.getElementById('accountDropdown').classList.add('hidden');
      document.getElementById('notifPopover').classList.toggle('hidden');
    }

    function openGuideModal() {
      document.getElementById('guideModal').classList.remove('hidden');
    }

    function closeGuideModal() {
      document.getElementById('guideModal').classList.add('hidden');
    }

    function openExceptionModal() {
      document.getElementById('exceptionModal').classList.remove('hidden');
    }

    function closeExceptionModal() {
      document.getElementById('exceptionModal').classList.add('hidden');
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');

      let borderColor = 'border-[#006072]';
      let iconColor = 'text-[#006072]';
      if (type === 'success') {
        borderColor = 'border-emerald-600';
        iconColor = 'text-emerald-600';
      } else if (type === 'warning') {
        borderColor = 'border-amber-500';
        iconColor = 'text-amber-600';
      }

      toast.className = `pointer-events-auto bg-white border-l-4 ${borderColor} rounded-xl shadow-lg p-3.5 text-xs text-slate-800 flex items-start gap-2.5 transform transition-all duration-300 translate-y-2 opacity-0`;
      toast.innerHTML = `
        <svg class="w-4 h-4 ${iconColor} shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
        </svg>
        <span class="leading-relaxed font-medium">${message}</span>
      `;
      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 3800);
    }

    // Close popovers when clicking outside
    document.addEventListener('click', function (e) {
      const notifPopover = document.getElementById('notifPopover');
      const bellBtn = e.target.closest('button[aria-label="Notifikasi"]');
      if (notifPopover && !notifPopover.contains(e.target) && !bellBtn) {
        notifPopover.classList.add('hidden');
      }

      const accountWrapper = document.getElementById('accountMenuWrapper');
      const accountDropdown = document.getElementById('accountDropdown');
      const accountChevron = document.getElementById('accountChevronIcon');
      if (accountWrapper && !accountWrapper.contains(e.target)) {
        accountDropdown.classList.add('hidden');
        if (accountChevron) accountChevron.classList.remove('rotate-180');
      }
    });

    // Initialize Dashboard on Window Load
    window.onload = function () {
      initAuthenticatedSession();
      updateDashboard();
    };
