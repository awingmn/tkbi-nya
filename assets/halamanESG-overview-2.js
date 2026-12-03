// -------------------------------------------------------------------------
    // 1. MASTER DATASET PER GRUP (KONSOLIDASI NASIONAL UNTUK UNIT ESG)
    // -------------------------------------------------------------------------
    const baseGroupData = [
      {
        group: 'CB1G',
        unitLabel: 'CB1G — Corporate Banking 1',
        riskGroup: 'CRR',
        segmen: 'Wholesale',
        outstanding: 14334787171053,
        wajib: 22,
        terisi: 9,
        belum: 13,
        progress: 41,
        classCounts: { hijau: 5, transisi: 3, tmk: 1, tpd: 0 },
        workflow: { rm: 2, risk: 2, esg: 5 },
        emisi: { t1: 3, t2: 3, t3: 1, t4: 1, missing: 1 }
      },
      {
        group: 'CB2G',
        unitLabel: 'CB2G — Corporate Banking 2',
        riskGroup: 'CRR',
        segmen: 'Wholesale',
        outstanding: 15741569573214,
        wajib: 41,
        terisi: 27,
        belum: 14,
        progress: 66,
        classCounts: { hijau: 15, transisi: 9, tmk: 2, tpd: 1 },
        workflow: { rm: 5, risk: 7, esg: 15 },
        emisi: { t1: 8, t2: 9, t3: 5, t4: 2, missing: 3 }
      },
      {
        group: 'CB3G',
        unitLabel: 'CB3G — Corporate Banking 3',
        riskGroup: 'CRR',
        segmen: 'Wholesale',
        outstanding: 16179804599761,
        wajib: 36,
        terisi: 36,
        belum: 0,
        progress: 100,
        classCounts: { hijau: 21, transisi: 11, tmk: 3, tpd: 1 },
        workflow: { rm: 3, risk: 8, esg: 25 },
        emisi: { t1: 12, t2: 11, t3: 7, t4: 4, missing: 2 }
      },
      {
        group: 'CBG',
        unitLabel: 'CBG — Corporate Banking General',
        riskGroup: 'CRR',
        segmen: 'Wholesale',
        outstanding: 5694303845,
        wajib: 1,
        terisi: 1,
        belum: 0,
        progress: 100,
        classCounts: { hijau: 1, transisi: 0, tmk: 0, tpd: 0 },
        workflow: { rm: 0, risk: 0, esg: 1 },
        emisi: { t1: 1, t2: 0, t3: 0, t4: 0, missing: 0 }
      },
      {
        group: 'CM1',
        unitLabel: 'CM1 — Commercial Banking 1',
        riskGroup: 'CMR',
        segmen: 'Komersial',
        outstanding: 8001792200070,
        wajib: 136,
        terisi: 80,
        belum: 56,
        progress: 59,
        classCounts: { hijau: 42, transisi: 26, tmk: 8, tpd: 4 },
        workflow: { rm: 18, risk: 20, esg: 42 },
        emisi: { t1: 14, t2: 24, t3: 20, t4: 11, missing: 11 }
      },
      {
        group: 'CM2',
        unitLabel: 'CM2 — Commercial Banking 2',
        riskGroup: 'CMR',
        segmen: 'Komersial',
        outstanding: 6086156635146,
        wajib: 145,
        terisi: 105,
        belum: 40,
        progress: 72,
        classCounts: { hijau: 56, transisi: 34, tmk: 10, tpd: 5 },
        workflow: { rm: 22, risk: 26, esg: 57 },
        emisi: { t1: 19, t2: 31, t3: 26, t4: 15, missing: 14 }
      },
      {
        group: 'MAG',
        unitLabel: 'MAG — Mortgage & Auto Financing Group',
        riskGroup: 'CRG',
        segmen: 'Konsumtif',
        outstanding: 668621381414,
        wajib: 145,
        terisi: 59,
        belum: 86,
        progress: 41,
        classCounts: { hijau: 30, transisi: 18, tmk: 7, tpd: 4 },
        workflow: { rm: 16, risk: 14, esg: 29 },
        emisi: { t1: 6, t2: 14, t3: 18, t4: 11, missing: 10 }
      },
      {
        group: 'PFA',
        unitLabel: 'PFA — Personal Financing & Payroll Group',
        riskGroup: 'CRG',
        segmen: 'Konsumtif',
        outstanding: 73902381726,
        wajib: 48,
        terisi: 48,
        belum: 0,
        progress: 100,
        classCounts: { hijau: 27, transisi: 14, tmk: 5, tpd: 2 },
        workflow: { rm: 8, risk: 10, esg: 30 },
        emisi: { t1: 5, t2: 12, t3: 15, t4: 10, missing: 6 }
      },
      {
        group: 'SMG',
        unitLabel: 'SMG — Small Medium & Micro Group',
        riskGroup: 'SRG',
        segmen: 'UMKM',
        outstanding: 10022433004189,
        wajib: 2327,
        terisi: 436,
        belum: 1891,
        progress: 19,
        classCounts: { hijau: 228, transisi: 141, tmk: 44, tpd: 23 },
        workflow: { rm: 120, risk: 102, esg: 214 },
        emisi: { t1: 32, t2: 88, t3: 135, t4: 100, missing: 81 }
      }
    ];

    const periodMultipliers = {
      'NOV_2026': { outFactor: 1.0, fillFactor: 1.0, label: 'Nov 2026 (EOD)' },
      'OKT_2026': { outFactor: 0.97, fillFactor: 0.91, label: 'Okt 2026' },
      'Q3_2026': { outFactor: 0.94, fillFactor: 0.85, label: 'Q3 2026' },
      '30_07_2025': { outFactor: 0.88, fillFactor: 0.68, label: '30/07/2025' }
    };

    const baseSectorData = [
      { label: 'Pertanian & Perkebunan (KBLI 01)', hijau: 11.4, transisi: 6.2, tmk: 1.8, tpd: 0.7 },
      { label: 'Energi & Ketenagalistrikan (KBLI 35)', hijau: 9.8, transisi: 5.9, tmk: 1.4, tpd: 0.6 },
      { label: 'Industri Pengolahan (KBLI 10-33)', hijau: 7.5, transisi: 4.8, tmk: 1.9, tpd: 0.9 },
      { label: 'Pertambangan & Penggalian (KBLI 05-09)', hijau: 4.1, transisi: 4.2, tmk: 1.6, tpd: 0.5 },
      { label: 'Konstruksi & Properti (KBLI 41-43)', hijau: 4.9, transisi: 1.7, tmk: 0.5, tpd: 0.7 }
    ];

    const esgNotifications = [
      { badge: 'Perlu Approval', color: 'bg-emerald-100 text-emerald-800', sender: 'Risk - CRR (CB1G)', text: '14 penilaian baru siap validasi final ESG sebelum pelaporan APOLO.', time: '09.14 WIB' },
      { badge: 'Adjustment Risk', color: 'bg-amber-100 text-amber-800', sender: 'Risk - CMR (CM1)', text: 'PT Bangsa Bunga: DNSH disesuaikan (Kuning ➔ Hijau).', time: '08.45 WIB' },
      { badge: 'Konsolidasi UMKM', color: 'bg-sky-100 text-sky-800', sender: 'Risk - SRG (SMG)', text: '214 fasilitas SMG telah lolos verifikasi Risk & masuk antrean ESG.', time: '08.15 WIB' },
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
        ? 'All Group (9 Grup Bisnis)'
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
    function getFilteredDataset() {
      const segmenVal = document.getElementById('filterSegmen').value;
      const riskVal = document.getElementById('filterRiskGroup').value;
      const grupVal = document.getElementById('filterGrup').value;
      const periodeVal = document.getElementById('filterPeriode').value;
      const mult = periodMultipliers[periodeVal] || periodMultipliers['NOV_2026'];

      const isDefaultBaseline = (
        segmenVal === 'ALL' &&
        riskVal === 'ALL' &&
        grupVal === 'ALL' &&
        periodeVal === 'NOV_2026'
      );

      const computedGroups = baseGroupData
        .filter(item => {
          if (segmenVal !== 'ALL' && item.segmen !== segmenVal) return false;
          if (riskVal !== 'ALL' && item.riskGroup !== riskVal) return false;
          if (grupVal !== 'ALL' && item.group !== grupVal) return false;
          return true;
        })
        .map(item => {
          const out = Math.round(item.outstanding * mult.outFactor);
          const wajib = item.wajib;
          const terisi = isDefaultBaseline ? item.terisi : Math.min(wajib, Math.round(item.terisi * mult.fillFactor));
          const belum = isDefaultBaseline ? item.belum : Math.max(0, wajib - terisi);
          const progress = isDefaultBaseline ? item.progress : (wajib > 0 ? Math.round((terisi / wajib) * 100) : 0);

          const ratio = item.terisi > 0 ? (terisi / item.terisi) : 0;
          const hijau = isDefaultBaseline ? item.classCounts.hijau : Math.round(item.classCounts.hijau * ratio);
          const transisi = isDefaultBaseline ? item.classCounts.transisi : Math.round(item.classCounts.transisi * ratio);
          const tmk = isDefaultBaseline ? item.classCounts.tmk : Math.round(item.classCounts.tmk * ratio);
          const tpd = isDefaultBaseline ? item.classCounts.tpd : Math.max(0, terisi - hijau - transisi - tmk);

          const rm = isDefaultBaseline ? item.workflow.rm : Math.round(item.workflow.rm * ratio);
          const risk = isDefaultBaseline ? item.workflow.risk : Math.round(item.workflow.risk * ratio);
          const esg = isDefaultBaseline ? item.workflow.esg : Math.max(0, terisi - rm - risk);

          const t1 = isDefaultBaseline ? item.emisi.t1 : Math.round(item.emisi.t1 * ratio);
          const t2 = isDefaultBaseline ? item.emisi.t2 : Math.round(item.emisi.t2 * ratio);
          const t3 = isDefaultBaseline ? item.emisi.t3 : Math.round(item.emisi.t3 * ratio);
          const t4 = isDefaultBaseline ? item.emisi.t4 : Math.round(item.emisi.t4 * ratio);
          const missing = isDefaultBaseline ? item.emisi.missing : Math.max(0, terisi - t1 - t2 - t3 - t4);

          return {
            ...item,
            outstanding: out,
            wajib,
            terisi,
            belum,
            progress,
            classCounts: { hijau, transisi, tmk, tpd },
            workflow: { rm, risk, esg },
            emisi: { t1, t2, t3, t4, missing }
          };
        });

      const totals = computedGroups.reduce((acc, g) => {
        acc.outstanding += g.outstanding;
        acc.wajib += g.wajib;
        acc.terisi += g.terisi;
        acc.belum += g.belum;
        acc.hijau += g.classCounts.hijau;
        acc.transisi += g.classCounts.transisi;
        acc.tmk += g.classCounts.tmk;
        acc.tpd += g.classCounts.tpd;
        acc.rm += g.workflow.rm;
        acc.risk += g.workflow.risk;
        acc.esg += g.workflow.esg;
        acc.t1 += g.emisi.t1;
        acc.t2 += g.emisi.t2;
        acc.t3 += g.emisi.t3;
        acc.t4 += g.emisi.t4;
        acc.missing += g.emisi.missing;
        return acc;
      }, {
        outstanding: 0, wajib: 0, terisi: 0, belum: 0,
        hijau: 0, transisi: 0, tmk: 0, tpd: 0,
        rm: 0, risk: 0, esg: 0,
        t1: 0, t2: 0, t3: 0, t4: 0, missing: 0
      });

      if (isDefaultBaseline) {
        totals.outstanding = 71114761250418;
        totals.wajib = 2900;
        totals.terisi = 801;
        totals.belum = 2099;
        totals.progressPct = 28;
      } else {
        totals.progressPct = totals.wajib > 0 ? Math.round((totals.terisi / totals.wajib) * 100) : 0;
      }

      return { groups: computedGroups, totals, isDefaultBaseline, mult };
    }

    // -------------------------------------------------------------------------
    // 5. UPDATE KPI CARDS & CHARTS
    // -------------------------------------------------------------------------
    function updateDashboard() {
      const { totals, isDefaultBaseline, mult } = getFilteredDataset();
      const grupVal = document.getElementById('filterGrup').value;
      const riskVal = document.getElementById('filterRiskGroup').value;
      const segmenVal = document.getElementById('filterSegmen').value;

      // Update Header Breadcrumb
      let scopeLabel = 'All Group (Konsolidasi Nasional)';
      if (grupVal !== 'ALL') scopeLabel = `Unit Bisnis ${grupVal}`;
      else if (riskVal !== 'ALL') scopeLabel = `Grup Risk ${riskVal}`;
      else if (segmenVal !== 'ALL') scopeLabel = `Segmen ${segmenVal}`;
      document.getElementById('headerScopeBreadcrumb').textContent = scopeLabel;

      // Show/Hide active row filter pill
      const pill = document.getElementById('activeRowFilterPill');
      if (grupVal !== 'ALL') {
        pill.classList.remove('hidden');
        document.getElementById('activeRowFilterText').textContent = `Filter Aktif: ${grupVal}`;
      } else {
        pill.classList.add('hidden');
      }

      // 1. Update KPI 1: Total Outstanding Eligible
      document.getElementById('kpiOutstandingShort').textContent = formatRupiahTriliun(totals.outstanding);
      document.getElementById('kpiOutstandingFull').innerHTML =
        `${formatRupiahFull(totals.outstanding)} • <strong class="text-slate-800">${formatNumber(totals.wajib)} Fasilitas LD</strong>`;

      // 2. Update KPI 2: Progress Pengisian & Approval
      document.getElementById('kpiProgressPct').textContent = `${totals.progressPct}% Terisi`;
      document.getElementById('kpiProgressCount').textContent = `(${formatNumber(totals.terisi)} / ${formatNumber(totals.wajib)} LD)`;
      document.getElementById('kpiStatusEsg').textContent = `Approved ESG (${formatNumber(totals.esg)})`;
      document.getElementById('kpiStatusRisk').textContent = `Review Risk (${formatNumber(totals.risk)})`;
      document.getElementById('kpiStatusRm').textContent = `Draft/Revisi RM (${formatNumber(totals.rm)})`;

      // 3. Update KPI 3: Portofolio Hijau & Transisi
      const classSum = totals.hijau + totals.transisi + totals.tmk + totals.tpd;
      const pctHijau = classSum > 0 ? Math.round((totals.hijau / classSum) * 100) : 0;
      const pctTransisi = classSum > 0 ? Math.round((totals.transisi / classSum) * 100) : 0;
      const pctTmk = classSum > 0 ? Math.round((totals.tmk / classSum) * 100) : 0;
      const pctTpd = classSum > 0 ? Math.max(0, 100 - pctHijau - pctTransisi - pctTmk) : 0;

      document.getElementById('kpiGreenTransPct').textContent = `${pctHijau + pctTransisi}%`;
      document.getElementById('kpiClassHijau').textContent = `● ${pctHijau}% Hijau`;
      document.getElementById('kpiClassTransisi').textContent = `● ${pctTransisi}% Transisi`;
      document.getElementById('kpiClassTmk').textContent = `● ${pctTmk}% Tidak Memenuhi`;
      document.getElementById('kpiClassTpd').textContent = `● ${pctTpd}% TPD`;

      // 4. Update KPI 4: Kualitas Data Emisi GRK
      const emisiFilled = totals.t1 + totals.t2 + totals.t3 + totals.t4;
      const emisiTotal = emisiFilled + totals.missing;
      const emisiPct = isDefaultBaseline ? 78 : (emisiTotal > 0 ? Math.round((emisiFilled / emisiTotal) * 100) : 0);
      document.getElementById('kpiEmisiPct').textContent = `${emisiPct}% Terisi`;
      document.getElementById('kpiExceptionBadge').textContent = `⚠️ ${formatNumber(totals.missing)} LD Exception (Belum Ada Data Emisi)`;

      document.getElementById('chartPipelineTotal').textContent = formatNumber(totals.wajib);

      renderCharts(totals, mult);
      renderGroupTable();
    }

    // -------------------------------------------------------------------------
    // 6. CHART.JS INITIALIZATION & UPDATES
    // -------------------------------------------------------------------------
    function setClassificationMode(mode) {
      classificationChartMode = mode;
      const btnLd = document.getElementById('toggleClassLd');
      const btnRp = document.getElementById('toggleClassRp');

      if (mode === 'LD') {
        btnLd.className = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#006072] shadow-sm transition-all';
        btnRp.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all';
      } else {
        btnRp.className = 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#006072] shadow-sm transition-all';
        btnLd.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all';
      }
      updateDashboard();
    }

    function renderCharts(totals) {
      if (typeof Chart === 'undefined') return;

      Chart.defaults.font.family = "'Inter', sans-serif";
      Chart.defaults.color = '#475569';

      // Grafik 1: Komposisi Klasifikasi TKBI (Donut Chart)
      const classSum = Math.max(1, totals.hijau + totals.transisi + totals.tmk + totals.tpd);
      const outTrillion = totals.outstanding / 1e12;
      const classDataValues = classificationChartMode === 'LD'
        ? [totals.hijau, totals.transisi, totals.tmk, totals.tpd]
        : [
          Number(((totals.hijau / classSum) * outTrillion * 1.05).toFixed(2)),
          Number(((totals.transisi / classSum) * outTrillion * 1.02).toFixed(2)),
          Number(((totals.tmk / classSum) * outTrillion * 0.85).toFixed(2)),
          Number(((totals.tpd / classSum) * outTrillion * 0.80).toFixed(2))
        ];

      if (chartInstances.klasifikasi) chartInstances.klasifikasi.destroy();
      const ctx1 = document.getElementById('chartKlasifikasi').getContext('2d');
      chartInstances.klasifikasi = new Chart(ctx1, {
        type: 'doughnut',
        data: {
          labels: ['Hijau', 'Transisi', 'Tidak Memenuhi Klasifikasi', 'TPD'],
          datasets: [{
            data: classDataValues,
            backgroundColor: ['#16A34A', '#EAB308', '#94A3B8', '#1E3A5F'],
            borderColor: '#FFFFFF',
            borderWidth: 3,
            hoverOffset: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function (ctx) {
                  const val = ctx.parsed;
                  const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                  const pct = total > 0 ? Math.round((val / total) * 100) : 0;
                  if (classificationChartMode === 'LD') {
                    return ` ${ctx.label}: ${formatNumber(val)} LD (${pct}%)`;
                  }
                  return ` ${ctx.label}: Rp ${val.toLocaleString('id-ID')} T (${pct}%)`;
                }
              }
            }
          }
        }
      });

      // Grafik 2: Pipeline Status Alur Kerja (Horizontal Bar Chart)
      if (chartInstances.pipeline) chartInstances.pipeline.destroy();
      const ctx2 = document.getElementById('chartPipeline').getContext('2d');
      chartInstances.pipeline = new Chart(ctx2, {
        type: 'bar',
        data: {
          labels: ['Belum Diisi', 'Draft / Revisi RM', 'In Review Risk', 'Approved Final ESG'],
          datasets: [{
            label: 'Jumlah Fasilitas (LD)',
            data: [totals.belum, totals.rm, totals.risk, totals.esg],
            backgroundColor: ['#CBD5E1', '#F59E0B', '#0284C7', '#16A34A'],
            borderRadius: 8,
            barThickness: 28
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: ctx => ` ${formatNumber(ctx.parsed.x)} Fasilitas LD`
              }
            }
          },
          scales: {
            x: { grid: { color: '#F1F5F9' }, ticks: { font: { size: 11 } } },
            y: { grid: { display: false }, ticks: { font: { size: 12, weight: '600' }, color: '#1E293B' } }
          }
        }
      });

      // Grafik 3: Distribusi Kualitas Data Emisi (Vertical Bar Chart)
      if (chartInstances.emisi) chartInstances.emisi.destroy();
      const ctx3 = document.getElementById('chartEmisi').getContext('2d');
      chartInstances.emisi = new Chart(ctx3, {
        type: 'bar',
        data: {
          labels: [
            ['Tier 1', '(Full Verified)'],
            ['Tier 2', '(Partial Scope)'],
            ['Tier 3', '(Kalkulator)'],
            ['Tier 4', '(Proxy Sektor)'],
            ['Belum Ada', '(Exception)']
          ],
          datasets: [{
            label: 'Jumlah Fasilitas (LD)',
            data: [totals.t1, totals.t2, totals.t3, totals.t4, totals.missing],
            backgroundColor: ['#006072', '#0D9488', '#38BDF8', '#94A3B8', '#E11D48'],
            borderRadius: 8,
            maxBarThickness: 44
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: ctx => ` ${formatNumber(ctx.parsed.y)} Fasilitas LD`
              }
            }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: '#F1F5F9' }, ticks: { font: { size: 11 } } },
            x: { grid: { display: false }, ticks: { font: { size: 11, weight: '600' } } }
          }
        }
      });

      // Grafik 4: Top 5 Sektor Ekonomi KBLI / LBUT (Stacked Horizontal Bar)
      const scaleFactor = 1;
      if (chartInstances.sektor) chartInstances.sektor.destroy();
      const ctx4 = document.getElementById('chartSektor').getContext('2d');
      chartInstances.sektor = new Chart(ctx4, {
        type: 'bar',
        data: {
          labels: baseSectorData.map(s => s.label),
          datasets: [
            { label: 'Hijau', data: baseSectorData.map(s => Number((s.hijau * scaleFactor).toFixed(2))), backgroundColor: '#16A34A', borderRadius: 4 },
            { label: 'Transisi', data: baseSectorData.map(s => Number((s.transisi * scaleFactor).toFixed(2))), backgroundColor: '#EAB308' },
            { label: 'Tidak Memenuhi', data: baseSectorData.map(s => Number((s.tmk * scaleFactor).toFixed(2))), backgroundColor: '#94A3B8' },
            { label: 'TPD', data: baseSectorData.map(s => Number((s.tpd * scaleFactor).toFixed(2))), backgroundColor: '#1E3A5F', borderRadius: 4 }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11, weight: '600' } } },
            tooltip: {
              callbacks: {
                label: ctx => ` ${ctx.dataset.label}: Rp ${ctx.parsed.x.toLocaleString('id-ID')} T`
              }
            }
          },
          scales: {
            x: { stacked: true, grid: { color: '#F1F5F9' }, ticks: { callback: val => `Rp ${val} T`, font: { size: 10 } } },
            y: { stacked: true, grid: { display: false }, ticks: { font: { size: 11, weight: '600' }, color: '#1E293B' } }
          }
        }
      });
    }

    // -------------------------------------------------------------------------
    // 7. TABEL MONITORING RINCIAN PER GRUP BISNIS
    // -------------------------------------------------------------------------
    function renderGroupTable() {
      const { groups, totals } = getFilteredDataset();
      const searchQuery = document.getElementById('tableSearchInput').value.trim().toLowerCase();
      const statusFilter = document.getElementById('tableStatusFilter').value;
      const selectedGroup = document.getElementById('filterGrup').value;

      const filteredRows = groups.filter(row => {
        const matchesSearch =
          row.group.toLowerCase().includes(searchQuery) ||
          row.unitLabel.toLowerCase().includes(searchQuery) ||
          row.riskGroup.toLowerCase().includes(searchQuery) ||
          row.segmen.toLowerCase().includes(searchQuery);
        if (!matchesSearch) return false;

        if (statusFilter === 'HIGH' && row.progress < 80) return false;
        if (statusFilter === 'MEDIUM' && (row.progress < 50 || row.progress >= 80)) return false;
        if (statusFilter === 'LOW' && row.progress >= 50) return false;
        return true;
      });

      const tbody = document.getElementById('groupTableBody');
      if (filteredRows.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="10" class="py-8 px-4 text-center text-slate-500 font-medium">
              Tidak ditemukan data grup yang sesuai dengan kriteria pencarian/filter.
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = filteredRows.map(row => {
          let barColor = 'bg-rose-500';
          let badgeTextColor = 'text-rose-700 bg-rose-50 border-rose-200';
          if (row.progress >= 80) {
            barColor = 'bg-emerald-600';
            badgeTextColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
          } else if (row.progress >= 50) {
            barColor = 'bg-amber-500';
            badgeTextColor = 'text-amber-800 bg-amber-50 border-amber-200';
          }

          const cTotal = Math.max(1, row.terisi);
          const pH = Math.round((row.classCounts.hijau / cTotal) * 100);
          const pT = Math.round((row.classCounts.transisi / cTotal) * 100);
          const pM = Math.round((row.classCounts.tmk / cTotal) * 100);
          const pP = Math.max(0, 100 - pH - pT - pM);

          const isSelected = selectedGroup === row.group;
          const rowHighlight = isSelected ? 'bg-amber-50/80 ring-1 ring-inset ring-amber-400' : 'hover:bg-slate-50';

          return `
            <tr onclick="selectGroupRow('${row.group}')" class="${rowHighlight} cursor-pointer transition-colors">
              <td class="py-3 px-4 font-extrabold text-slate-900 bg-lime-200/70 border-r border-slate-200/70">
                ${row.group}
              </td>
              <td class="py-3 px-4">
                <span class="px-2 py-0.5 rounded-md text-xs font-extrabold bg-teal-50 text-[#006072] border border-teal-200">
                  ${row.riskGroup}
                </span>
              </td>
              <td class="py-3 px-4">
                <span class="px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  ${row.segmen}
                </span>
              </td>
              <td class="py-3 px-4 text-right font-mono text-xs sm:text-sm font-medium text-slate-800">
                ${Math.round(row.outstanding).toLocaleString('id-ID')}
              </td>
              <td class="py-3 px-4 text-right font-semibold text-slate-800">
                ${formatNumber(row.wajib)}
              </td>
              <td class="py-3 px-4 text-right font-semibold text-[#006072]">
                ${formatNumber(row.terisi)}
              </td>
              <td class="py-3 px-4 text-right font-medium text-slate-600">
                ${row.belum === 0 ? '-' : formatNumber(row.belum)}
              </td>
              <td class="py-3 px-4">
                <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden flex" title="Hijau: ${row.classCounts.hijau}, Transisi: ${row.classCounts.transisi}, TMK: ${row.classCounts.tmk}, TPD: ${row.classCounts.tpd}">
                  <div style="width: ${pH}%" class="bg-[#16A34A]"></div>
                  <div style="width: ${pT}%" class="bg-[#EAB308]"></div>
                  <div style="width: ${pM}%" class="bg-[#94A3B8]"></div>
                  <div style="width: ${pP}%" class="bg-[#1E3A5F]"></div>
                </div>
                <div class="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
                  <span class="text-emerald-700 font-semibold">H:${row.classCounts.hijau}</span>
                  <span class="text-amber-600 font-semibold">T:${row.classCounts.transisi}</span>
                  <span>Lain:${row.classCounts.tmk + row.classCounts.tpd}</span>
                </div>
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-1 text-[11px] font-semibold">
                  <span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800" title="Draft/Revisi RM">${row.workflow.rm}</span>
                  <span class="text-slate-400">/</span>
                  <span class="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800" title="In Review Risk">${row.workflow.risk}</span>
                  <span class="text-slate-400">/</span>
                  <span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800" title="Approved ESG">${row.workflow.esg}</span>
                </div>
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-2.5">
                  <div class="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div style="width: ${row.progress}%" class="${barColor} h-full rounded-full transition-all duration-300"></div>
                  </div>
                  <span class="px-2 py-0.5 rounded-md border text-xs font-extrabold ${badgeTextColor} min-w-[48px] text-center">
                    ${row.progress}%
                  </span>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }

      // Render Grand Total Footer
      const tfoot = document.getElementById('groupTableFoot');
      tfoot.innerHTML = `
        <tr>
          <td class="py-3.5 px-4 font-extrabold" colspan="3">Grand Total</td>
          <td class="py-3.5 px-4 text-right font-mono">${Math.round(totals.outstanding).toLocaleString('id-ID')}</td>
          <td class="py-3.5 px-4 text-right">${formatNumber(totals.wajib)}</td>
          <td class="py-3.5 px-4 text-right">${formatNumber(totals.terisi)}</td>
          <td class="py-3.5 px-4 text-right">${formatNumber(totals.belum)}</td>
          <td class="py-3.5 px-4 text-xs">
            <span class="text-emerald-800">H:${totals.hijau}</span> •
            <span class="text-amber-900">T:${totals.transisi}</span> •
            <span>Lain:${totals.tmk + totals.tpd}</span>
          </td>
          <td class="py-3.5 px-4 text-xs">
            RM:${totals.rm} / Risk:${totals.risk} / ESG:${totals.esg}
          </td>
          <td class="py-3.5 px-4 text-right sm:text-left">
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 text-xs font-extrabold">${totals.progressPct}%</span>
          </td>
        </tr>
      `;
    }

    // -------------------------------------------------------------------------
    // 8. INTERACTIVE HANDLERS (UNRESTRICTED SLICERS, ROW CLICK, MODALS)
    // -------------------------------------------------------------------------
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
      document.getElementById('tableSearchInput').value = '';
      document.getElementById('tableStatusFilter').value = 'ALL';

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
