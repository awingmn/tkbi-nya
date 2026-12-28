// -------------------------------------------------------------------------
    // 1. PEMETAAN GRUP FINANCING RISK -> SEGMEN -> UNIT GRUP BISNIS
    // -------------------------------------------------------------------------
    const riskHierarchyMap = {
      CRR: {
        riskCode: 'CRR',
        riskName: 'Corporate Risk (CRR)',
        segmen: 'Wholesale',
        businessUnits: ['CB1', 'CB2', 'CB3'],
        defaultPic: {
          fullName: 'Anisa Wulandari',
          nip: '19901108',
          email: 'risk.crr@bank.co.id'
        }
      },
      CMR: {
        riskCode: 'CMR',
        riskName: 'Commercial Risk (CMR)',
        segmen: 'Komersial',
        businessUnits: ['CM1', 'CM2'],
        defaultPic: {
          fullName: 'Bagus Prakoso',
          nip: '19890521',
          email: 'risk.cmr@bank.co.id'
        }
      },
      CRG: {
        riskCode: 'CRG',
        riskName: 'Consumer Risk (CRG)',
        segmen: 'Konsumtif',
        businessUnits: ['MAG', 'PFG'],
        defaultPic: {
          fullName: 'Citra Maharani',
          nip: '19910814',
          email: 'risk.crg@bank.co.id'
        }
      },
      SRG: {
        riskCode: 'SRG',
        riskName: 'SME & Micro Risk (SRG)',
        segmen: 'UMKM',
        businessUnits: ['SMG', 'MBG'],
        defaultPic: {
          fullName: 'Dimas Setiawan',
          nip: '19930219',
          email: 'risk.srg@bank.co.id'
        }
      }
    };

    // -------------------------------------------------------------------------
    // 2. MASTER DATASET UNIT GRUP BISNIS & PEMETAAN KE GRUP RISK MASING-MASING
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

    

    const exceptionRowsByRisk = {
      CRR: [
        { cif: '88219401', ld: '0021-8934-1108', debitur: 'PT Agro Nusantara Sejahtera', unit: 'CB1', risk: 'CRR', klasifikasi: 'Hijau', classColor: 'text-emerald-700' },
        { cif: '88220912', ld: '0021-8934-1142', debitur: 'PT Energi Surya Mandiri', unit: 'CB2', risk: 'CRR', klasifikasi: 'Transisi', classColor: 'text-amber-600' },
        { cif: '88227410', ld: '0021-8934-1188', debitur: 'PT Pelabuhan Samudra Raya', unit: 'CB3', risk: 'CRR', klasifikasi: 'Hijau', classColor: 'text-emerald-700' }
      ],
      CMR: [
        { cif: '88231540', ld: '0021-8934-1199', debitur: 'CV Karya Baja Konstruksi', unit: 'CM1', risk: 'CMR', klasifikasi: 'Transisi', classColor: 'text-amber-600' },
        { cif: '88234822', ld: '0021-8934-1215', debitur: 'PT Mitra Logistik Nusantara', unit: 'CM2', risk: 'CMR', klasifikasi: 'Hijau', classColor: 'text-emerald-700' }
      ],
      CRG: [
        { cif: '88241102', ld: '0021-8934-1304', debitur: 'Pembiayaan Griya Hijau Klaster A', unit: 'MAG', risk: 'CRG', klasifikasi: 'Hijau', classColor: 'text-emerald-700' },
        { cif: '88243918', ld: '0021-8934-1329', debitur: 'Program Kendaraan Listrik Karyawan', unit: 'PFG', risk: 'CRG', klasifikasi: 'Transisi', classColor: 'text-amber-600' }
      ],
      SRG: [
        { cif: '88249011', ld: '0021-8934-1275', debitur: 'UD Sumber Pangan Makmur', unit: 'SMG', risk: 'SRG', klasifikasi: 'Hijau', classColor: 'text-emerald-700' },
        { cif: '88251044', ld: '0021-8934-1290', debitur: 'Koperasi Tani Organik Sejahtera', unit: 'SMG', risk: 'SRG', klasifikasi: 'Transisi', classColor: 'text-amber-600' }
      ]
    };

    // Active Logged-In Risk Session State
    let activeRiskSession = {
      riskCode: 'CRR',
      fullName: 'Anisa Wulandari',
      nip: '19901108',
      email: 'risk.crr@bank.co.id'
    };

    let classificationChartMode = 'LD';
    let chartInstances = {};

    // -------------------------------------------------------------------------
    // 3. INITIALIZE AUTHENTICATED FINANCING RISK SESSION
    // -------------------------------------------------------------------------
    function resolveRiskCodeFromSession(parsed) {
      if (!parsed) return 'CRR';
      const rawCode = (parsed.groupCode || '').toUpperCase().trim();
      if (riskHierarchyMap[rawCode]) return rawCode;

      // Jika login membawa kode unit bisnis, petakan otomatis ke grup Risk-nya
      const matchedUnit = baseGroupData.find(g => g.group === rawCode);
      if (matchedUnit) return matchedUnit.riskGroup;

      const emailLower = (parsed.email || '').toLowerCase();
      if (emailLower.includes('cmr')) return 'CMR';
      if (emailLower.includes('crg')) return 'CRG';
      if (emailLower.includes('srg')) return 'SRG';
      return 'CRR';
    }

    function initAuthenticatedRiskSession() {
      let resolvedRisk = 'CRR';
      let customPic = null;

      try {
        const raw = sessionStorage.getItem('tkbi_auth_session') || localStorage.getItem('tkbi_auth_session');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.email) {
            resolvedRisk = resolveRiskCodeFromSession(parsed);
            const cleanName = (parsed.fullName || '').split('(')[0].trim();
            customPic = {
              fullName: cleanName || riskHierarchyMap[resolvedRisk].defaultPic.fullName,
              nip: parsed.nip || riskHierarchyMap[resolvedRisk].defaultPic.nip,
              email: parsed.email
            };
          }
        }
      } catch (e) {
        // Gunakan default CRR jika storage tidak tersedia
      }

      const riskMeta = riskHierarchyMap[resolvedRisk];
      const pic = customPic || riskMeta.defaultPic;

      activeRiskSession = {
        riskCode: resolvedRisk,
        fullName: pic.fullName,
        nip: pic.nip,
        email: pic.email
      };

      // Inisial avatar
      const initials = activeRiskSession.fullName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join('') || 'R';

      const roleShortText = `Financing Risk • ${riskMeta.riskCode} (${riskMeta.segmen})`;
      const unitsJoined = riskMeta.businessUnits.join(', ');

      // Populate Top-Right Account Pill & Dropdown (Only Active Logged-in Risk User)
      document.getElementById('headerUserAvatar').textContent = initials;
      document.getElementById('headerUserName').textContent = activeRiskSession.fullName;
      document.getElementById('headerUserRole').textContent = roleShortText;

      document.getElementById('dropdownRoleBadge').textContent = `Financing Risk • ${riskMeta.riskCode}`;
      document.getElementById('dropdownUserName').textContent = activeRiskSession.fullName;
      document.getElementById('dropdownUserEmail').textContent = activeRiskSession.email;
      document.getElementById('dropdownUserNip').textContent = activeRiskSession.nip;
      document.getElementById('dropdownScopeNote').innerHTML =
        `Grup Risk <strong>${riskMeta.riskCode}</strong> mengelola segmen <strong>${riskMeta.segmen}</strong> (Unit Bisnis: <strong>${unitsJoined}</strong>).`;

      // Update Banner & Table Section Title
      document.getElementById('rbacBannerText').innerHTML =
        `<strong>Cakupan Financing Risk ${riskMeta.riskCode} (Segmen ${riskMeta.segmen}):</strong> Mengelola review penilaian dari Unit Bisnis <strong>${unitsJoined}</strong>.`;
      document.getElementById('rbacBannerTag').textContent =
        `Grup Risk: ${riskMeta.riskCode} • Segmen ${riskMeta.segmen}`;
      document.getElementById('tableSectionTitle').textContent =
        `Monitoring Rincian Unit Grup Bisnis Kelolaan ${riskMeta.riskCode} (${riskMeta.segmen})`;
      document.getElementById('notifGroupTag').textContent = `Pool ${riskMeta.riskCode}`;
      document.getElementById('exceptionModalSubtitle').textContent =
        `Hasil validasi batch EOD cakupan Grup Risk ${riskMeta.riskCode} (${riskMeta.segmen})`;

      // Set Filter 1 (Grup Financing Risk & Segmen)
      document.getElementById('filterRiskGroup').value = riskMeta.riskCode;

      // Populate Filter 2: Menu Unit Grup Bisnis yang Dikelola oleh Risk Aktif
      populateManagedBusinessUnitsDropdown(riskMeta);

      // Update Sidebar Badges sesuai antrean grup Risk aktif
      const managedGroups = baseGroupData.filter(g => g.riskGroup === riskMeta.riskCode);
      const totalReviewQueue = managedGroups.reduce((sum, g) => sum + g.workflow.risk, 0);
      const totalWajib = managedGroups.reduce((sum, g) => sum + g.wajib, 0);
      document.getElementById('navReviewBadge').textContent = formatNumber(totalReviewQueue);
      document.getElementById('navRekapBadge').textContent = formatNumber(totalWajib);

      renderNotifications(riskMeta);
      renderExceptionModalRows(riskMeta.riskCode);
    }

    function populateManagedBusinessUnitsDropdown(riskMeta) {
      const selectEl = document.getElementById('filterBusinessUnit');
      const managedUnits = baseGroupData.filter(g => g.riskGroup === riskMeta.riskCode);

      const allOptionLabel = managedUnits.length > 1
        ? `Semua Unit Bisnis ${riskMeta.riskCode} (${riskMeta.businessUnits.join(', ')})`
        : `${managedUnits[0].unitLabel}`;

      let optionsHtml = `<option value="ALL">${allOptionLabel}</option>`;
      if (managedUnits.length > 1) {
        optionsHtml += managedUnits
          .map(u => `<option value="${u.group}">${u.unitLabel}</option>`)
          .join('');
      }
      selectEl.innerHTML = optionsHtml;
      selectEl.value = 'ALL';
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
      try {
        localStorage.removeItem('tkbi_auth_session');
        sessionStorage.removeItem('tkbi_auth_session');
      } catch (e) {
        // Ignore storage errors
      }
      showToast('Berhasil keluar dari akun Financing Risk. Mengarahkan ke halaman login...', 'info');
      setTimeout(() => {
        window.location.href = '../index.html';
      }, 650);
    }

    // -------------------------------------------------------------------------
    // 4. HELPER FORMATTING FUNCTIONS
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
    // 5. DATA COMPUTATION BASED ON ACTIVE RISK GROUP & BUSINESS UNIT FILTER
    // -------------------------------------------------------------------------
    // Dashboard calculations and rendering are shared in overview-bridge.js.
    function getFilteredDataset() {}
    function updateDashboard() {}

    function selectBusinessUnitRow(unitCode) {
      const riskMeta = riskHierarchyMap[activeRiskSession.riskCode];
      if (riskMeta.businessUnits.length <= 1) {
        showToast(`Grup Risk ${riskMeta.riskCode} mengelola unit bisnis ${unitCode}.`, 'info');
        return;
      }

      const selectUnit = document.getElementById('filterBusinessUnit');
      if (selectUnit.value === unitCode) {
        selectUnit.value = 'ALL';
        showToast(`Filter unit dilepas. Menampilkan seluruh unit kelolaan ${riskMeta.riskCode}.`, 'info');
      } else {
        selectUnit.value = unitCode;
        showToast(`Dashboard difilter khusus untuk unit bisnis ${unitCode} di bawah ${riskMeta.riskCode}.`, 'success');
      }
      updateDashboard();
    }

    function clearBusinessUnitSelection() {
      document.getElementById('filterBusinessUnit').value = 'ALL';
      updateDashboard();
    }

    function resetFilters() {
      document.getElementById('filterBusinessUnit').value = 'ALL';
      document.getElementById('filterPeriode').value = 'NOV_2026';
      updateDashboard();
      showToast('Filter dashboard telah diatur ulang.', 'info');
    }

    function renderNotifications(riskMeta) {
      const primaryUnit = riskMeta.businessUnits[0];
      const secondaryUnit = riskMeta.businessUnits[1] || primaryUnit;
      const list = [
        {
          badge: 'Perlu Review',
          color: 'bg-amber-100 text-amber-800',
          sender: `Unit Bisnis - ${primaryUnit}`,
          text: `Pengajuan penilaian baru masuk ke Group Pool ${riskMeta.riskCode} (${riskMeta.segmen}).`,
          time: '09.10 WIB'
        },
        {
          badge: 'Revisi RM',
          color: 'bg-sky-100 text-sky-800',
          sender: `Unit Bisnis - ${secondaryUnit}`,
          text: `RM memperbarui dokumen pendukung & kualitas data emisi debitur.`,
          time: '08.30 WIB'
        },
        {
          badge: 'Approved ESG',
          color: 'bg-emerald-100 text-emerald-800',
          sender: 'Unit ESG',
          text: `Hasil review portofolio ${riskMeta.riskCode} telah disetujui final oleh ESG.`,
          time: 'Kemarin'
        }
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

    function renderExceptionModalRows(riskCode) {
      const rows = exceptionRowsByRisk[riskCode] || exceptionRowsByRisk.CRR;
      const tbody = document.getElementById('exceptionModalBody');
      tbody.innerHTML = rows.map(r => `
        <tr>
          <td class="py-2.5 px-3 font-mono">${r.cif}</td>
          <td class="py-2.5 px-3 font-mono">${r.ld}</td>
          <td class="py-2.5 px-3 font-semibold">${r.debitur}</td>
          <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded bg-lime-100 text-lime-900 font-bold">${r.unit}</span></td>
          <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded bg-teal-50 text-[#006072] font-bold">${r.risk}</span></td>
          <td class="py-2.5 px-3"><span class="${r.classColor} font-bold">${r.klasifikasi}</span></td>
          <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-semibold">Missing (Tier 1–4)</span></td>
        </tr>
      `).join('');
    }

    function exportApoloReport() {
      const { totals } = getFilteredDataset();
      const periode = document.getElementById('filterPeriode').selectedOptions[0].text;
      showToast(
        `Menyiapkan ekspor APOLO OJK (${periode}) cakupan ${activeRiskSession.riskCode} untuk ${formatNumber(totals.terisi)} fasilitas terisi.`,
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
      initAuthenticatedRiskSession();
      updateDashboard();
    };
