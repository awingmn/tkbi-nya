// -------------------------------------------------------------------------
    // 1. MASTER DATASET PER GRUP (KONSOLIDASI NASIONAL UNTUK UNIT ESG)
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

    

    const esgNotifications = [
      { badge: 'Verifikasi Selesai', color: 'bg-emerald-100 text-emerald-800', sender: 'Risk - CRR (CB1)', text: '14 hasil verifikasi Financing Risk tersedia untuk pemantauan ESG.', time: '09.14 WIB' },
      { badge: 'Adjustment Risk', color: 'bg-amber-100 text-amber-800', sender: 'Risk - CMR (CM1)', text: 'PT Bangsa Bunga: DNSH disesuaikan (Kuning ➔ Hijau).', time: '08.45 WIB' },
      { badge: 'Konsolidasi UMKM', color: 'bg-sky-100 text-sky-800', sender: 'Risk - SRG (SMG)', text: 'Hasil verifikasi Risk SMG dan MBG tersedia pada Rekapitulasi.', time: '08.15 WIB' },
      { badge: 'Exception Data', color: 'bg-rose-100 text-rose-800', sender: 'Sistem TKBI', text: '128 LD belum memiliki data emisi debitur pada batch EOD.', time: '00.16 WIB' }
    ];

    // Global State
    let classificationChartMode = 'LD'; // 'LD' or 'RP'
    let chartInstances = {};

    // Profil tetap akun Supporting Unit ESG
    const ACTIVE_ESG_PROFILE = {
      name: 'Asyrafi M. W.',
      role: 'Supporting Unit • ESG',
      email: 'esg.tkbi@bank.co.id',
      nip: '19880412',
      initials: 'AM'
    };

    // -------------------------------------------------------------------------
    // 2. INITIALIZE LOGGED-IN ESG USER PROFILE & POPULATE UNLOCKED DROPDOWNS
    // -------------------------------------------------------------------------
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

      populateBusinessUnitDropdown();
    }

    function populateBusinessUnitDropdown() {
      const segmenVal = document.getElementById('filterSegmen').value;
      const riskVal = document.getElementById('filterRiskGroup').value;
      const grupSelect = document.getElementById('filterGrup');
      const currentSelected = grupSelect.value;

      const availableUnits = baseGroupData.filter(item => {
        if (segmenVal !== 'ALL' && item.segmen !== segmenVal) return false;
        if (riskVal !== 'ALL' && item.riskGroup !== riskVal) return false;
        return true;
      });

      const allLabel = availableUnits.length === baseGroupData.length
        ? 'Semua Grup Bisnis'
        : `Semua Unit dalam Cakupan (${availableUnits.length} Grup)`;

      let html = `<option value="ALL">${allLabel}</option>`;
      html += availableUnits
        .map(u => `<option value="${u.group}">${u.unitLabel} [${u.riskGroup}]</option>`)
        .join('');

      grupSelect.innerHTML = html;

      // Pertahankan pilihan sebelumnya jika masih tersedia di daftar
      if (availableUnits.some(u => u.group === currentSelected)) {
        grupSelect.value = currentSelected;
      } else {
        grupSelect.value = 'ALL';
      }
    }

    function toggleAccountMenu() {
      const dropdown = document.getElementById('accountDropdown');
      const btn = document.getElementById('accountMenuBtn');
      const chevron = document.getElementById('accountChevronIcon');
      const isHidden = dropdown.classList.contains('hidden');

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
      if (selectGrup.value === groupCode) {
        selectGrup.value = 'ALL';
        showToast('Filter grup dilepas. Menampilkan seluruh grup dalam cakupan filter.', 'info');
      } else {
        selectGrup.value = groupCode;
        showToast(`Dashboard difilter khusus untuk portofolio grup ${groupCode}.`, 'success');
      }
      updateDashboard();
    }

    function clearGroupSelection() {
      document.getElementById('filterGrup').value = 'ALL';
      updateDashboard();
    }

    function onSegmenChange() {
      const segmenVal = document.getElementById('filterSegmen').value;
      const riskSelect = document.getElementById('filterRiskGroup');
      // Sinkronkan opsi Grup Risk jika tidak cocok dengan segmen yang dipilih
      if (riskSelect.value !== 'ALL' && segmenVal !== 'ALL') {
        const matchExists = baseGroupData.some(g => g.segmen === segmenVal && g.riskGroup === riskSelect.value);
        if (!matchExists) {
          riskSelect.value = 'ALL';
        }
      }
      populateBusinessUnitDropdown();
      updateDashboard();
    }

    function onRiskGroupChange() {
      const riskVal = document.getElementById('filterRiskGroup').value;
      const segmenSelect = document.getElementById('filterSegmen');
      // Sinkronkan segmen jika tidak cocok dengan grup Risk yang dipilih
      if (riskVal !== 'ALL' && segmenSelect.value !== 'ALL') {
        const matchExists = baseGroupData.some(g => g.riskGroup === riskVal && g.segmen === segmenSelect.value);
        if (!matchExists) {
          segmenSelect.value = 'ALL';
        }
      }
      populateBusinessUnitDropdown();
      updateDashboard();
    }

    function resetFilters() {
      document.getElementById('filterSegmen').value = 'ALL';
      document.getElementById('filterRiskGroup').value = 'ALL';
      populateBusinessUnitDropdown();
      document.getElementById('filterGrup').value = 'ALL';
      document.getElementById('filterPeriode').value = 'NOV_2026';

      updateDashboard();
      showToast('Seluruh filter dikembalikan ke tampilan konsolidasi nasional (All Group).', 'info');
    }

    function renderNotifications() {
      document.getElementById('bellBadge').textContent = esgNotifications.length;
      const container = document.getElementById('notifList');
      container.innerHTML = esgNotifications.map(n => `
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
      const scope = document.getElementById('headerScopeBreadcrumb').textContent;
      showToast(
        `Menyiapkan ekspor APOLO OJK (${periode} • ${scope}) untuk ${formatNumber(totals.terisi)} fasilitas terisi. Penanda periode internal dikecualikan sesuai format OJK.`,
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
      const accountBtn = document.getElementById('accountMenuBtn');
      const accountChevron = document.getElementById('accountChevronIcon');
      if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
      if (accountChevron) accountChevron.classList.remove('rotate-180');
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
      const popover = document.getElementById('notifPopover');
      const bellBtn = e.target.closest('button[aria-label="Notifikasi"]');
      if (popover && !popover.contains(e.target) && !bellBtn) {
        popover.classList.add('hidden');
      }

      const accountWrapper = document.getElementById('accountMenuWrapper');
      const accountDropdown = document.getElementById('accountDropdown');
      const accountBtn = document.getElementById('accountMenuBtn');
      const accountChevron = document.getElementById('accountChevronIcon');
      if (accountWrapper && !accountWrapper.contains(e.target)) {
        accountDropdown.classList.add('hidden');
        if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
        if (accountChevron) accountChevron.classList.remove('rotate-180');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeGuideModal();
        closeExceptionModal();
        document.getElementById('notifPopover').classList.add('hidden');
        const accountDropdown = document.getElementById('accountDropdown');
        const accountBtn = document.getElementById('accountMenuBtn');
        const accountChevron = document.getElementById('accountChevronIcon');
        if (accountDropdown) accountDropdown.classList.add('hidden');
        if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
        if (accountChevron) accountChevron.classList.remove('rotate-180');
      }
    });

    // Initialize Dashboard immediately on DOM Ready
    function initOverviewPage() {
      initEsgSession();
      renderNotifications();
      updateDashboard();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initOverviewPage);
    } else {
      initOverviewPage();
    }
