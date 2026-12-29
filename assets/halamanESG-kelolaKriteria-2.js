// -------------------------------------------------------------------------
        // 1. CENTRALIZED MASTER RULES DATA (TABS 2, 3, 4)
        // -------------------------------------------------------------------------
        let masterDnshList = [
            {
                id: 'dnsh-1',
                scope: 'UMUM',
                scopeLabel: 'Umum (Semua Sektor TSC & SDT)',
                eoTag: 'EO1',
                topicTitle: 'DNSH untuk EO 1',
                subPill: 'Aktivitas yang dilakukan',
                items: [
                    'Memiliki rencana untuk mengelola dan meminimalisasi emisi sekurang-kurangnya Scope 1 dan Scope 2 dari Aktivitas terkait.',
                    'Memiliki rencana mitigasi lain yang secara prinsip tidak berdampak buruk terhadap EO 1 (Mitigasi Perubahan Iklim).'
                ]
            },
            {
                id: 'dnsh-2',
                scope: 'UMUM',
                scopeLabel: 'Umum (Semua Sektor TSC & SDT)',
                eoTag: 'EO3',
                topicTitle: 'DNSH untuk EO 3',
                subPill: 'Memiliki PROPER minimal BIRU atau memenuhi kriteria berikut:',
                items: [
                    'Jika Aktivitas memiliki potensi dampak negatif yang terkait dengan penggunaan sumber daya air, maka Aktivitas perlu mengelola risiko yang berpotensi menurunkan kualitas air dan mengganggu kuantitas air dengan melakukan konsumsi air pada tingkat yang wajar serta memiliki rencana penggunaan air dan pengelolaan konservasi sesuai dengan ketentuan yang berlaku.',
                    'Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas udara, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas udara sesuai dengan ketentuan yang berlaku.',
                    'Jika Aktivitas memiliki potensi dampak negatif terhadap kualitas tanah, maka Aktivitas perlu memiliki rencana pengelolaan risiko penurunan kualitas tanah sesuai dengan ketentuan yang berlaku.'
                ]
            },
            {
                id: 'dnsh-3',
                scope: 'ENABLING',
                scopeLabel: 'Khusus Enabling (Sektor IC & PST)',
                eoTag: 'EO4',
                topicTitle: 'DNSH untuk EO 1 & EO 4 (Sektor Enabling IC & PST)',
                subPill: 'Pengelolaan Efisiensi Energi & Limbah Elektronik (E-Waste)',
                items: [
                    'Pusat data (data center), infrastruktur TIK, dan fasilitas riset teknis menerapkan standar efisiensi energi terukur (PUE) serta rencana transisi menuju energi rendah karbon.',
                    'Memiliki prosedur pengelolaan limbah peralatan listrik dan elektronik (e-waste) melalui pengolah berizin untuk mencegah pencemaran lingkungan dan mendorong ekonomi sirkular.'
                ]
            },
            {
                id: 'dnsh-4',
                scope: 'AFF',
                scopeLabel: 'Khusus AFF (Agriculture, Forestry & Fishing)',
                eoTag: 'EO3',
                topicTitle: 'DNSH untuk EO 3 & EO 4 (Sektor AFF)',
                subPill: 'Perlindungan Lahan Gambut, Kawasan Konservasi & Tata Kelola Agrokimia',
                items: [
                    'Aktivitas pertanian, kehutanan, dan perikanan tidak dilakukan melalui pembukaan hutan alam primer, kawasan lindung/konservasi, maupun pembakaran lahan gambut baru.',
                    'Menerapkan pengelolaan pupuk kimia, pestisida, dan limbah organik budidaya sesuai baku mutu lingkungan agar tidak mencemari daerah aliran sungai dan ekosistem perairan.'
                ]
            }
        ];

        let masterRmtList = [
            {
                id: 'rmt-1',
                topicTitle: 'RMT 2a - Upaya perbaikan/RMT telah dilaksanakan pada saat dilakukan penilaian',
                items: [
                    'Apakah aktivitas ekonomi memulihkan dampak negatif melalui berbagai tindakan antara lain seperti kepatuhan terhadap ketentuan/kebijakan terkait lingkungan hidup, kepatuhan terhadap kebijakan dan proses internal yang relevan, dan/atau menerapkan upaya-upaya tambahan lain untuk mengurangi dampak negatif yang timbul?',
                    'Apakah tindakan yang dilakukan berkontribusi terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?',
                    'Jika aktivitas ekonomi tersebut baru dan belum dimulai, apakah telah terdapat rencana upaya perbaikan dalam mengatasi potensi kerugian/dampak negatif yang mungkin timbul ke depan?'
                ]
            },
            {
                id: 'rmt-2',
                topicTitle: 'RMT 2b - Tidak lagi menimbulkan kerugian/dampak negatif yang signifikan bagi EO lain pada saat dilakukan penilaian',
                items: [
                    'Apakah hasil pemantauan independen atau dokumen verifikasi lingkungan membuktikan bahwa dampak negatif sebelumnya telah dipulihkan sepenuhnya dan tidak lagi menimbulkan kerugian signifikan bagi Environmental Objective (EO) lainnya?'
                ]
            },
            {
                id: 'rmt-3',
                topicTitle: 'RMT 2c - Belum ada upaya perbaikan dan masih merugikan',
                items: [
                    'Apakah terdapat upaya perbaikan yang direncanakan sesuai dengan jangka waktu yang ditentukan?',
                    'Apakah upaya perbaikan dan penilaian yang dilakukan telah tepat/proporsional berdasarkan skala operasi bisnis dan tolak ukur industri?',
                    'Siapa saja pemangku kepentingan yang terlibat secara langsung dalam rantai pasok aktivitas ekonomi tersebut? Tindakan apa saja yang telah diusulkan dan kontribusinya terhadap upaya remediasi (misalnya dapat mencegah atau meminimalkan kerugian/dampak negatif yang timbul)?'
                ]
            }
        ];

        let masterSocialList = [
            {
                id: 'soc-1',
                topicTitle: 'Kriteria Aspek Sosial - Perlindungan dan Penghormatan Hak Asasi Manusia',
                items: [
                    'Kebebasan berserikat dan pengakuan efektif atas hak untuk berunding bersama.',
                    'Penghapusan segala bentuk kerja paksa atau kerja wajib*.',
                    'Penghapusan efektif pekerja anak*.',
                    'Penghapusan diskriminasi dalam pekerjaan dan jabatan*.',
                    'Lingkungan kerja yang aman, selamat dan sehat*.'
                ]
            },
            {
                id: 'soc-2',
                topicTitle: 'Kriteria Aspek Sosial - Ketenagakerjaan mencakup pekerjaan layak, pencegahan kerja paksa, perlindungan terhadap pekerja perempuan dan anak, serta pengembangan sumber daya manusia',
                items: [
                    'Pemenuhan Norma Keselamatan dan Kesehatan Kerja (K3) dan/atau Penerapan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).',
                    'Setiap pekerja yang mengalami Kecelakaan Kerja (KK) atau Penyakit Akibat Kerja (PAK) maupun penyakit lainnya mendapatkan pelayanan kesehatan secara memadai (sesuai ketentuan).',
                    'Setiap pekerja yang menjadi korban KK atau PAK mendapatkan kompensasi berupa pelayanan kesehatan maupun kompensasi lainnya sesuai peraturan perundang-undangan.'
                ]
            }
        ];

        // -------------------------------------------------------------------------
        // 2. TAB 1: SECTOR & PRODUCT CRITERIA DATASET (EXACT 8 ROWS)
        // -------------------------------------------------------------------------
        let sectorCriteriaList = loadSectorCriteria();
        masterRmtList=readState().rmtCatalog??masterRmtList;
        masterSocialList=readState().socialCatalog??masterSocialList;
        function refLabel(ref,group){
            return (group?'<span class="ce-ref">Salah satu dari kelompok '+TKBI.html(group)+'</span>':'')+
              (ref?.name?'<span class="ce-ref"><b>Dokumen wajib · '+TKBI.html(ref.name)+'</b> '+TKBI.html(ref.terms||'')+'</span>':'');
        }

        // -------------------------------------------------------------------------
        // 3. STATE & HELPER FUNCTIONS FOR AUTO-LINKING RULES
        // -------------------------------------------------------------------------
        let activeModuleTab = 'TAB_SECTOR';
        let sectorPage = 1;
        let sectorRowsPerPage = 10;

        let dnshScopeFilter = 'UMUM';

        let sectorFormState = {
            mode: 'ADD', // 'ADD' or 'EDIT'
            editingId: null,
            method: 'TSC',
            sektor: 'Energi dan Ketenagalistrikan',
            kbli: '35101',
            eoShort: 'Mitigasi Iklim',
            tscItems: [],
            sdtItems: []
        };

        let editorModalCtx = {
            type: '',
            groupId: null,
            itemIdx: 0,
            defaultOp: 'DAN'
        };

        let deleteCtx = {
            type: '', // 'SECTOR', 'DNSH_ITEM', 'RMT_ITEM', 'SOCIAL_ITEM'
            id: null,
            itemIdx: 0
        };



        function criterionScopeLabel(row) {
            const scope = savedDnshScope(row, masterDnshList);
            return dnshScopeChoices(masterDnshList).get(scope) || 'Belum dipilih';
        }

        function getComplianceBadgesHTML(row) {
            const badge='<small class="ce-ref">EO Transisi · '+(row.transitionEnabled?'Aktif':'Nonaktif')+'</small>';
            if (row.metode === 'Konsumtif') return 'EO Utama'+badge;
            return `<span class="rounded-md bg-teal-50 px-2 py-1 text-xs font-bold text-[#006072]">DNSH · ${TKBI.html(criterionScopeLabel(row))}</span>`+badge;
        }

        function isReadOnlyRole() {
            return document.getElementById('ssoRoleSelect').value !== 'ESG';
        }

        // -------------------------------------------------------------------------
        // 4. MODULE TAB SWITCHING & BADGE COUNTS
        // -------------------------------------------------------------------------
        function updateTabBadgeCounts() {
            document.getElementById('badgeCountSector').textContent = sectorCriteriaList.length;
            document.getElementById('badgeCountDnsh').textContent = masterDnshList.length;
            document.getElementById('badgeCountRmt').textContent = masterRmtList.length;
            document.getElementById('badgeCountSocial').textContent = masterSocialList.length;

            // Update Tab 1 KPI Cards
            document.getElementById('kpiTotalCount').textContent = sectorCriteriaList.length;
            document.getElementById('kpiTscCount').textContent = sectorCriteriaList.filter(i => i.metode === 'TSC').length;
            document.getElementById('kpiSdtCount').textContent = sectorCriteriaList.filter(i => i.metode === 'SDT').length;
            document.getElementById('kpiKonsumtifCount').textContent = sectorCriteriaList.filter(i => i.metode === 'Konsumtif').length;
            document.getElementById('kpiDrafCount').textContent = sectorCriteriaList.filter(i => i.status === 'Draf').length;
        }

        function switchModuleTab(tabId) {
            activeModuleTab = tabId;
            const allTabs = ['TAB_SECTOR', 'TAB_DNSH', 'TAB_RMT', 'TAB_SOCIAL' ];

            allTabs.forEach(t => {
                const btn = document.getElementById(`tabBtn_${t}`);
                const panel = document.getElementById(`panel_${t}`);
                if (t === tabId) {
                    btn.classList.add('tab-active');
                    panel.classList.remove('is-hidden');
                } else {
                    btn.classList.remove('tab-active');
                    panel.classList.add('is-hidden');
                }
            });

            const breadcrumbMap = {
                TAB_SECTOR: 'Kriteria Subsektor',
                TAB_DNSH: 'Master DNSH (Do No Significant Harm)',
                TAB_RMT: 'Master RMT (Remedial Measures)',
                TAB_SOCIAL: 'Master Aspek Sosial'
            };
            document.getElementById('breadcrumbCurrent').textContent = breadcrumbMap[tabId] || 'Kriteria Subsektor';

            if (tabId === 'TAB_SECTOR') {
                closeSectorForm();
                renderSectorTable();
            } else if (tabId === 'TAB_DNSH') {
                renderDnshCards();
            } else if (tabId === 'TAB_RMT') {
                renderRmtCards();
            } else if (tabId === 'TAB_SOCIAL') {
                renderSocialCards();
            }
        }

        // -------------------------------------------------------------------------
        // 5. TAB 1: TABLE RENDERING, FILTERING & VIEW DETAIL
        // -------------------------------------------------------------------------
        function getFilteredSectors() {
            const search = (document.getElementById('sectorSearchInput').value || '').trim().toLowerCase();
            const methodFilter = document.getElementById('sectorMethodFilter').value;
            const statusFilter = document.getElementById('sectorStatusFilter').value;
            const sortMode = document.getElementById('sectorSortSelect').value;

            let list = sectorCriteriaList.filter(item => {
                if (methodFilter !== 'ALL' && item.metode !== methodFilter) return false;
                if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
                if (search) {
                    const hay = `${item.sektor} ${item.subsector||''} ${item.kbli} ${item.metode} ${item.eoUtama} ${item.status}`.toLowerCase();
                    if (!hay.includes(search)) return false;
                }
                return true;
            });

            if (sortMode === 'SECTOR_ASC') {
                list.sort((a, b) => (a.subsector||a.sektor).localeCompare(b.subsector||b.sektor));
            } else {
                list.sort((a, b) => b.order - a.order);
            }
            return list;
        }

        function renderSectorTable() {
            updateTabBadgeCounts();

            const search = (document.getElementById('sectorSearchInput').value || '').trim();
            const methodFilter = document.getElementById('sectorMethodFilter').value;
            const statusFilter = document.getElementById('sectorStatusFilter').value;
            const banner = document.getElementById('sectorFilterBanner');

            const activeParts = [];
            if (methodFilter !== 'ALL') activeParts.push(`Metode: ${methodFilter}`);
            if (statusFilter !== 'ALL') activeParts.push(`Status: ${statusFilter}`);
            if (search) activeParts.push(`Kata kunci: "${search}"`);

            if (activeParts.length > 0) {
                document.getElementById('sectorFilterBannerText').textContent = `Filter Aktif: ${activeParts.join('  •  ')}`;
                banner.classList.remove('is-hidden');
            } else {
                banner.classList.add('is-hidden');
            }

            sectorRowsPerPage = Number(document.getElementById('sectorRowsSelect').value || 10);
            const filtered = getFilteredSectors();
            const tbody = document.getElementById('sectorTableBody');

            if (filtered.length === 0) {
                tbody.innerHTML = `
          <tr>
            <td colspan="8" class="py-12 px-4 text-center text-slate-500 font-medium">
              Tidak ditemukan kriteria subsektor yang sesuai dengan filter.
            </td>
          </tr>
        `;
                document.getElementById('sectorShowingText').innerHTML = `Menampilkan <strong>0</strong> entri`;
                document.getElementById('sectorPagination').innerHTML = '';
                return;
            }

            const maxPage = Math.max(1, Math.ceil(filtered.length / sectorRowsPerPage));
            if (sectorPage > maxPage) sectorPage = 1;
            const startIdx = (sectorPage - 1) * sectorRowsPerPage;
            const endIdx = Math.min(filtered.length, startIdx + sectorRowsPerPage);
            const pageItems = filtered.slice(startIdx, endIdx);
            const readOnly = isReadOnlyRole();

            tbody.innerHTML = pageItems.map((row, i) => {
                const bg = i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white';
                const methodColor = row.metode === 'TSC'
                    ? 'bg-teal-100 text-[#006072]'
                    : row.metode === 'SDT'
                        ? 'bg-cyan-100 text-cyan-800'
                        : 'bg-emerald-100 text-emerald-800';

                const statusBadge = row.status === 'Aktif'
                    ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold">Aktif</span>`
                    : `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">Draf</span>`;

                return `
          <tr class="${bg} hover:bg-teal-50/50 transition-colors">
            <td class="py-3.5 px-3 text-center font-bold text-slate-700">${startIdx + i + 1}</td>
            <td class="py-3.5 px-4 font-bold text-slate-900">${TKBI.html(row.subsector||row.sektor||row.kbli)}${sectorEnabled(row)?'':'<small style="display:block;color:#ad4e08">Sektor nonaktif</small>'}${row.subsector&&row.sektor?'<small class="ce-ref">'+TKBI.html(row.sektor)+'</small>':''}${row.branches?.length?'<small class="ce-ref">'+row.branches.length+' cabang kriteria</small>':''}</td>
            <td class="py-3.5 px-3 text-center font-mono text-xs font-bold text-slate-700">${row.kbli}</td>
            <td class="py-3.5 px-3 text-center">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold ${methodColor}">${row.metode}</span>
            </td>
            <td class="py-3.5 px-4 text-slate-800 font-medium">${row.eoUtama}</td>
            <td class="py-3.5 px-4">${getComplianceBadgesHTML(row)}</td>
            <td class="py-3.5 px-3 text-center">${statusBadge}</td>
            <td class="py-3.5 px-3 text-center">
              <div class="inline-flex items-center justify-center gap-1.5">
                <!-- View Detail -->
                <button type="button" onclick="openSectorDetailModal(${row.id})" class="p-1.5 rounded-lg hover:bg-slate-200 text-slate-700 bg-transparent border-0 cursor-pointer" title="Lihat Detail & Aturan Terhubung">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
                <!-- Edit -->
                <button type="button" onclick="openSectorForm('EDIT', ${row.id})" class="p-1.5 rounded-lg hover:bg-teal-100 text-[#006072] bg-transparent border-0 cursor-pointer ${readOnly ? 'opacity-40' : ''}" title="Edit Kriteria">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <!-- Delete -->
                <button type="button" onclick="promptDelete('SECTOR', ${row.id})" class="p-1.5 rounded-lg hover:bg-rose-100 text-rose-700 bg-transparent border-0 cursor-pointer ${readOnly ? 'opacity-40' : ''}" title="Hapus Kriteria">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        `;
            }).join('');

            document.getElementById('sectorShowingText').innerHTML =
                `Menampilkan <strong class="text-slate-900">${startIdx + 1}</strong> sampai <strong class="text-slate-900">${endIdx}</strong> dari <strong class="text-slate-900">${filtered.length}</strong> entri`;

            let pagHTML = '';
            for (let p = 1; p <= maxPage; p++) {
                const cls = p === sectorPage
                    ? 'bg-[#006072] text-white font-extrabold'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 font-bold';
                pagHTML += `<button type="button" onclick="goSectorPage(${p})" class="w-8 h-8 rounded-full text-xs cursor-pointer ${cls}">${p}</button>`;
            }
            document.getElementById('sectorPagination').innerHTML = pagHTML;
        }

        function goSectorPage(p) {
            sectorPage = p;
            renderSectorTable();
        }

        function handleSectorFilterChange() {
            sectorPage = 1;
            renderSectorTable();
        }

        function quickFilterSectorMethod(m) {
            document.getElementById('sectorMethodFilter').value = m;
            document.getElementById('sectorStatusFilter').value = 'ALL';
            sectorPage = 1;
            renderSectorTable();
            showToast(`Menyaring metode analisis: ${m}`, 'info');
        }

        function quickFilterSectorStatus(s) {
            document.getElementById('sectorStatusFilter').value = s;
            document.getElementById('sectorMethodFilter').value = 'ALL';
            sectorPage = 1;
            renderSectorTable();
            showToast(`Menyaring status: ${s}`, 'info');
        }

        function resetSectorFilters() {
            document.getElementById('sectorSearchInput').value = '';
            document.getElementById('sectorMethodFilter').value = 'ALL';
            document.getElementById('sectorStatusFilter').value = 'ALL';
            document.getElementById('sectorSortSelect').value = 'NEWEST';
            sectorPage = 1;
            renderSectorTable();
        }

        // View Detail Modal showing Core Criteria + Inherited Centralized Rules
        function openSectorDetailModal(id) {
            const row = sectorCriteriaList.find(r => r.id === id);
            if (!row) return;

            document.getElementById('viewModalTitle').textContent = `${row.subsector||row.sektor} (${row.kbli})`;
            document.getElementById('viewModalSubtitle').textContent = `Metode: ${row.metode}  •  EO Utama: ${row.eoUtama}  •  Status: ${row.status}`;
            document.getElementById('viewModalEditBtn').onclick = function () {
                closeModal('viewDetailModal');
                openSectorForm('EDIT', id);
            };

            const isSdt = row.metode === 'SDT';
            const hasBranches = Boolean(row.branches?.length);
            const hasTransition = row.transitionEnabled && !hasBranches;
            function eoCards(title, items = []) {
                const palette = isSdt ? 'bg-cyan-50/70 border-cyan-200' : 'bg-slate-100 border-slate-200';
                const cards = items.map((item, i) => {
                    const next = items[i + 1];
                    const alternative = next && item.anyGroup && item.anyGroup === next.anyGroup;
                    const operator = alternative || item.operator === 'ATAU' ? 'ATAU' : 'DAN';
                    const note = item.note?'<small style="white-space:pre-line;display:block">'+TKBI.html(item.note)+'</small>':item.logicNote ? '<div class="text-[11px] font-semibold text-cyan-800 mt-1">'+TKBI.html(item.logicNote)+'</div>' : '';
                    return `<div>
                        <div class="p-3 rounded-xl border ${palette} font-medium text-slate-800" style="overflow-wrap:anywhere;white-space:pre-line"><strong>${i+1}.</strong> ${TKBI.html(item.question || item.text || '')}${refLabel(item.documentReference,item.anyGroup)}${note}</div>
                        ${next ? '<div class="my-1"><span class="logic-operator-pill">'+operator+'</span></div>' : ''}
                    </div>`;
                }).join('');
                return `<section class="space-y-2"><h4 class="font-extrabold text-[#006072] uppercase text-xs m-0">${TKBI.html(title)}</h4>${cards || '<p class="text-sm text-slate-600">Belum ada butir kriteria.</p>'}</section>`;
            }
            function groupCards(config,title){
                if(!config?.grouped)return '';
                return '<div class="sg"><b>'+title+' · DAN dihitung sebelum ATAU</b>'+config.sdtGroups.map((g,i)=>'<div class="sgCard">'+eoCards((i+1)+'. '+g.name,g.questions.map(q=>({...q,operator:pointOp(q,g)})))+'</div>'+(i+1<config.sdtGroups.length?'<span class="sgOr">'+logicOp(g.groupOp)+'</span>':'')).join('')+'</div>';
            }
            let coreHTML;
            if (hasBranches) {
                coreHTML = '<div class="ce-box"><strong>1. '+TKBI.html(row.branchPrompt)+'</strong>'+row.branches.map(b=>{
                    const main = b.na ? '' : groupCards(b,'EO Utama')||eoCards('EO Utama',b.tscItems);
                    const transition = !b.na && row.transitionEnabled ? groupCards(b.transitionConfig,'EO Transisi')||(b.transitionItems?.length?eoCards('EO Transisi',b.transitionItems):'') : '';
                    return '<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">'+TKBI.html(b.name)+(b.na?' (N/A)':'')+'</summary><div class="space-y-4 mt-3">'+main+transition+'</div></details>';
                }).join('')+'</div>';
            } else {
                const title = isSdt ? '1. Pertanyaan Decision Tree (SDT)' : '1. Kriteria TSC Inti ('+row.eoUtama+')';
                coreHTML = groupCards(row,'1. EO Utama')||eoCards(title,isSdt?row.sdtItems:row.tscItems);
                if(hasTransition)coreHTML+=groupCards(row.transitionConfig,'2. EO Transisi')||eoCards('2. EO Transisi ('+row.eoUtama+')',row.transitionItems);
            }
            document.getElementById('viewModalSubtitle').textContent += '  •  EO Transisi: '+(row.transitionEnabled?'Aktif':'Nonaktif');

            let inheritedHTML = '';
            if (row.metode === 'Konsumtif') {
                inheritedHTML = `
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <strong>Alur Konsumtif</strong> · ${row.transitionEnabled?'EO Utama, lalu EO Transisi bila EO Utama tidak terpenuhi.':'EO Utama saja.'}
          </div>
        `;
            } else {
                const scope = savedDnshScope(row, masterDnshList);
                const eoShorts = ['Mitigasi Iklim', 'Adaptasi Iklim', 'Perlindungan Ekosistem', 'Transisi Ekonomi'];
                const tags = dnshObjectiveTags(objectives[eoShorts.indexOf(row.eoShort)]);
                const applicableDnsh = masterDnshList.filter(d => d.scope === scope && tags.includes(objectiveTag(d.eoTag)));

                inheritedHTML = `
          <div class="space-y-3 pt-2 border-t border-slate-200">
            <h4 class="font-extrabold text-slate-800 uppercase text-xs m-0">${hasTransition ? 3 : 2}. Aturan Kepatuhan Terhubung</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div class="p-3 rounded-xl bg-teal-50/70 border border-teal-200">
                <div class="font-extrabold text-[#006072] text-xs mb-1">DNSH · ${TKBI.html(criterionScopeLabel(row))}</div>
                <ul class="m-0 pl-4 space-y-1 text-[11px] text-slate-700">
                  ${applicableDnsh.map(d => `<li><strong>${TKBI.html(d.topicTitle)}</strong> (${TKBI.html(d.scopeLabel)})</li>`).join('')}
                </ul>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-extrabold text-slate-800 text-xs mb-1">Master RMT (${masterRmtList.length} Kategori)</div>
                <ul class="m-0 pl-4 space-y-1 text-[11px] text-slate-700">
                  ${masterRmtList.map(r => `<li>${TKBI.html(r.topicTitle.split(' - ')[0])}</li>`).join('')}
                </ul>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-extrabold text-slate-800 text-xs mb-1">Master Aspek Sosial (${masterSocialList.length} Topik)</div>
                <ul class="m-0 pl-4 space-y-1 text-[11px] text-slate-700">
                  ${masterSocialList.map(g=>'<li>'+TKBI.html(g.topicTitle)+' ('+g.items.length+' butir)</li>').join('')}
                </ul>
              </div>
            </div>
          </div>
        `;
            }

            document.getElementById('viewModalBody').innerHTML = coreHTML + inheritedHTML;
            openModal('viewDetailModal');
        }

        // -------------------------------------------------------------------------
        // 6. TAB 1: CLEAN SECTOR/PRODUCT ADD & EDIT FORM + SMART AUTO-LINK PREVIEW
        // -------------------------------------------------------------------------
        function openSectorForm(mode, id = null) {
            if (isReadOnlyRole()) {
                showToast('Mode Baca Saja: Beralih ke peran ESG • Validator untuk menambah atau mengubah kriteria.', 'info');
                return;
            }

            if (mode === 'EDIT' && id !== null) {
                const item = sectorCriteriaList.find(r => r.id === id);
                if (!item) return;
                sectorFormState = {
                    mode: 'EDIT',
                    editingId: item.id,
                    method: item.metode,
                    sektor: item.sektor,
                    kbli: item.kbli,
                    eoShort: item.eoShort || 'Mitigasi Iklim',
                    tscItems: JSON.parse(JSON.stringify(item.tscItems || [])),
                    sdtItems: JSON.parse(JSON.stringify(item.sdtItems || []))
                };
                document.getElementById('breadcrumbCurrent').textContent = 'Kriteria Subsektor / Edit Kriteria';
                document.getElementById('sectorFormModeBadge').textContent = `Mode: Edit Kriteria (#${item.id})`;
            } else {
                sectorFormState = {
                    mode: 'ADD',
                    editingId: null,
                    method: 'TSC',
                    sektor: 'Energi dan Ketenagalistrikan',
                    kbli: '35101',
                    eoShort: 'Mitigasi Iklim',
                    tscItems: [],
                    sdtItems: []
                };
                document.getElementById('breadcrumbCurrent').textContent = 'Kriteria Subsektor / Tambah Kriteria';
                document.getElementById('sectorFormModeBadge').textContent = 'Mode: Tambah Kriteria Baru';
            }

            document.getElementById('sectorListSubView').classList.add('is-hidden');
            document.getElementById('sectorFormSubView').classList.remove('is-hidden');
            renderSectorForm();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function closeSectorForm() {
            document.getElementById('sectorFormSubView').classList.add('is-hidden');
            document.getElementById('sectorListSubView').classList.remove('is-hidden');
            document.getElementById('breadcrumbCurrent').textContent = 'Kriteria Subsektor';
        }

        function selectFormMethod(method) {
            if(method===sectorFormState.method)return;
            const state=sectorFormState;
            if(state.branches?.length){showToast('Nonaktifkan percabangan sebelum mengganti metode.', 'info');return}
            state.groupsByMethod??={};
            state.groupsByMethod[state.method]={grouped:state.grouped,sdtGroups:state.sdtGroups,transitionConfig:state.transitionConfig};
            Object.assign(state,state.groupsByMethod[method]||{grouped:false,sdtGroups:[],transitionConfig:{}});
            state.transitionByMethod??={};
            state.transitionByMethod[state.method]={enabled:state.transitionEnabled,items:state.transitionItems};
            state.transitionEnabled=state.transitionByMethod[method]?.enabled??(method==='TSC');
            state.transitionItems=state.transitionByMethod[method]?.items||[];
            state.method=method;
            state.kbli='';
            state.subsector='';state.customName=state.customDefinition=false;
            document.getElementById('formKbliDefinition').value='';
            state.sektor='';
            renderSectorForm();
        }

        function handleFormSectorChange() {
            const val = document.getElementById('formSektorSelect').value;
            sectorFormState.sektor = val;

            const defaultKbliMap = {
                'Energi dan Ketenagalistrikan': '35101',
                'Pertanian, Kehutanan, dan Perikanan (AFF)': '01111',
                'Information and Communication (IC)': '62019',
                'Professional, Scientific, and Technical (PST)': '71102',
                'Konstruksi dan Real Estate': '41011',
                'Manufaktur': '24101',
                'Perumahan Berkelanjutan (KPR Hijau)': '68111',
                'Kendaraan Listrik (KKB EV)': '45103'
            };
            sectorFormState.kbli = defaultKbliMap[val] || '';
            document.getElementById('formKbliInput').value = sectorFormState.kbli;

            renderSmartAutoLinkBox();
        }

        function selectFormEo(eoShort) {
            sectorFormState.eoShort = eoShort;
            renderSectorForm();
        }

        function renderSectorForm() {
            // 1. Update Method Toggle Pills
            ['TSC', 'SDT', 'Konsumtif'].forEach(m => {
                const btn = document.getElementById(`formMethodBtn_${m}`);
                if (m === sectorFormState.method) {
                    btn.className = 'px-5 py-2.5 rounded-full bg-[#006072] text-white text-xs sm:text-sm font-extrabold border-0 cursor-pointer shadow-sm transition-all';
                } else {
                    btn.className = 'px-5 py-2.5 rounded-full bg-[#0D9488] hover:bg-[#008080] text-white text-xs sm:text-sm font-bold border-0 cursor-pointer transition-all';
                }
            });

            // 2. Sync Sektor & KBLI
            const sekSelect = document.getElementById('formSektorSelect');
            sekSelect.value = sectorFormState.sektor;
            document.getElementById('formKbliInput').value = sectorFormState.kbli;

            // 3. EO Radio Pills
            {
                const eoSec = document.getElementById('formEoSection');
                eoSec.classList.remove('is-hidden');
                const eoChoices = ['Mitigasi Iklim', 'Adaptasi Iklim', 'Perlindungan Ekosistem', 'Transisi Ekonomi'];
                document.getElementById('formEoPillsContainer').innerHTML = eoChoices.map(eo => {
                    const active = sectorFormState.eoShort === eo;
                    const dot = active
                        ? `<span class="w-6 h-6 rounded-full bg-[#006072] text-white flex items-center justify-center shrink-0"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg></span>`
                        : `<span class="w-6 h-6 rounded-full bg-slate-300 inline-block shrink-0"></span>`;
                    return `
            <button type="button" onclick="selectFormEo('${eo}')" class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 bg-transparent border-0 p-0 cursor-pointer">
              ${dot}
              <span>${eo}</span>
            </button>
          `;
                }).join('');
            }

            // 4. Criteria Builder Content
            const bodyEl = document.getElementById('formCriteriaBuilderBody');
            const footerEl = document.getElementById('formCriteriaBuilderFooter');

            if (sectorFormState.method === 'SDT') {
                if (sectorFormState.sdtItems.length === 0) {
                    bodyEl.innerHTML = `
            <div class="text-xs font-bold text-slate-600 mb-2">SDT (Sector-Agnostic Decision Tree)</div>
            <div class="py-12 text-center text-slate-400 text-xs sm:text-sm">
              Belum ada pertanyaan Decision Tree. Gunakan tombol DAN atau ATAU untuk menambahkan pertanyaan.
            </div>
          `;
                } else {
                    bodyEl.innerHTML = `
            <div class="text-xs font-bold text-slate-600 mb-2">SDT (Sector-Agnostic Decision Tree) — Alur Pertanyaan Evaluasi</div>
            <div class="space-y-2.5">
              ${sectorFormState.sdtItems.map((node, idx) => `
                <div class="criterion-grey-card">
                  <div class="flex-1">
                    <div class="font-bold text-slate-900">${idx + 1}. ${TKBI.html(node.question)}${refLabel(node.documentReference)}</div>
                    <div class="text-[11px] font-semibold text-[#006072] mt-1">${TKBI.html(node.logicNote)}</div>
                    ${idx < sectorFormState.sdtItems.length - 1 ? `<div class="text-xs font-extrabold mt-1">${node.operator || 'DAN'}</div>` : ''}
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="openFormRuleModal('EDIT_SDT', ${idx})" class="p-1.5 rounded-lg hover:bg-slate-300 text-[#006072] bg-transparent border-0 cursor-pointer" title="Edit Pertanyaan SDT">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                    </button>
                    <button type="button" onclick="removeFormSdtItem(${idx})" class="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center border-0 cursor-pointer text-xs font-extrabold" title="Hapus">&times;</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
                }

                footerEl.innerHTML = `
          ${['DAN', 'ATAU'].map(operator => `
            <button type="button" onclick="openFormRuleModal('ADD_SDT', 0, '${operator}')" class="bg-transparent border-0 p-0 cursor-pointer text-[#006072] hover:underline font-extrabold">
              + Tambah Kriteria SDT (${operator})
            </button>
          `).join('')}
        `;
            } else {
                // TSC or Konsumtif
                const headerLabel = sectorFormState.method === 'Konsumtif'
                    ? `Kriteria TSC Pembiayaan Konsumtif — EO Utama : ${sectorFormState.eoShort}`
                    : `TSC untuk EO Utama : ${sectorFormState.eoShort}`;

                renderTscBuilder(bodyEl, footerEl, headerLabel, 'tscItems');
            }

            // 5. Render Smart Auto-Link Compliance Box
            renderSmartAutoLinkBox();
        }

        function renderTscBuilder(bodyEl, footerEl, headerLabel, target) {
            const label=target==="transitionItems"?"EO Transisi":"TSC";
            const items = sectorFormState[target] || [];
                if (items.length === 0) {
                    bodyEl.innerHTML = `
            <div class="text-xs font-bold text-slate-600 mb-2">${headerLabel}</div>
            <div class="py-12 text-center text-slate-400 text-xs sm:text-sm">
              Belum ada kriteria ${label} yang ditambahkan.<br/>
              Klik <strong>+ Tambah Kriteria ${label} (DAN)</strong> atau <strong>+ Tambah Kriteria ${label} (ATAU)</strong> di bawah.
            </div>
          `;
                } else {
                    bodyEl.innerHTML = `
            <div class="text-xs font-bold text-slate-600 mb-2">${headerLabel}</div>
            <div class="space-y-1.5">
              ${items.map((item, idx) => {
                        const opBadge = idx < items.length - 1
                            ? `<div class="my-1.5"><span class="logic-operator-pill">${item.anyGroup&&item.anyGroup===items[idx+1]?.anyGroup?'ATAU':item.operator}</span></div>`
                            : '';
                        return `
                  <div>
                    <div class="criterion-grey-card">
                      <div class="flex-1"><strong>${idx + 1}.</strong> ${TKBI.html(item.text)}${refLabel(item.documentReference,item.anyGroup)}</div>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="openFormRuleModal('EDIT_TSC', ${idx}, 'DAN', '${target}')" class="p-1.5 rounded-lg hover:bg-slate-300 text-[#006072] bg-transparent border-0 cursor-pointer" title="Edit Kriteria">
                          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                        </button>
                        <button type="button" onclick="removeFormTscItem(${idx}, '${target}')" class="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center border-0 cursor-pointer text-xs font-extrabold" title="Hapus">&times;</button>
                      </div>
                    </div>
                    ${opBadge}
                  </div>
                `;
                    }).join('')}
            </div>
          `;
                }

                footerEl.innerHTML = `
          <button type="button" onclick="openFormRuleModal('ADD_TSC', 0, 'DAN', '${target}')" class="bg-transparent border-0 p-0 cursor-pointer text-[#006072] hover:underline font-extrabold">
            + Tambah Kriteria ${label} (DAN)
          </button>
          <button type="button" onclick="openFormRuleModal('ADD_TSC', 0, 'ATAU', '${target}')" class="bg-transparent border-0 p-0 cursor-pointer text-[#006072] hover:underline font-extrabold">
            + Tambah Kriteria ${label} (ATAU)
          </button>
        `;
        }

        function renderSmartAutoLinkBox() {
            const box = document.getElementById('smartAutoLinkBox');
            const consumer = sectorFormState.method === 'Konsumtif';
            box.className = 'rounded-2xl border border-teal-200 bg-teal-50/60 p-4 sm:p-5';
            box.innerHTML = consumer
                ? '<p class="text-sm font-semibold text-teal-900">Kriteria pembiayaan konsumtif menggunakan TSC EO Utama.</p>'
                : '<h3 class="text-sm font-bold text-[#006072]">Cakupan DNSH</h3>' +
                  '<p class="mt-1 text-xs text-slate-700">Pilih satu cakupan untuk ketiga EO lainnya. Cakupan ini juga berlaku untuk jalur Transisi jika diaktifkan.</p>';
        }

        function openFormRuleModal(actionType, idx = 0, defaultOp = 'DAN', target = 'tscItems') {
            editorModalCtx = { type: actionType, groupId: null, itemIdx: idx, defaultOp, target };

            document.getElementById('editorDnshScopeWrap').classList.add('is-hidden');
            document.getElementById('editorDnshEoWrap').classList.add('is-hidden');
            document.getElementById('editorDnshSubPillWrap').classList.add('is-hidden');
            document.getElementById('editorOperatorWrap').classList.add('is-hidden');
            document.getElementById('editorSdtNoteWrap').classList.add('is-hidden');

            const textarea = document.getElementById('editorMainTextarea');
            textarea.value = '';

            if (actionType === 'ADD_TSC') {
                document.getElementById('ruleEditorTitle').textContent = `Tambah Kriteria TSC (${defaultOp})`;
                document.getElementById('editorMainLabel').textContent = 'Deskripsi Persyaratan Kriteria TSC:';
                document.getElementById('editorOperatorWrap').classList.remove('is-hidden');
                document.getElementById('editorOperatorSelect').value = defaultOp;
            } else if (actionType === 'EDIT_TSC') {
                const cur = sectorFormState[target][idx];
                document.getElementById('ruleEditorTitle').textContent = `Edit Kriteria TSC #${idx + 1}`;
                document.getElementById('editorMainLabel').textContent = 'Deskripsi Persyaratan Kriteria TSC:';
                document.getElementById('editorOperatorWrap').classList.remove('is-hidden');
                document.getElementById('editorOperatorSelect').value = cur.operator || 'DAN';
                textarea.value = cur.text;
            } else if (actionType === 'ADD_SDT') {
                document.getElementById('ruleEditorTitle').textContent = `Tambah Kriteria SDT (${defaultOp})`;
                document.getElementById('editorMainLabel').textContent = 'Pertanyaan Evaluasi Decision Tree:';
                document.getElementById('editorOperatorWrap').classList.remove('is-hidden');
                document.getElementById('editorOperatorSelect').value = defaultOp;
                document.getElementById('editorSdtNoteWrap').classList.remove('is-hidden');
                document.getElementById('editorSdtNoteInput').value = 'Jika Ya -> Memenuhi kriteria kontribusi substansial | Jika Tidak -> Tidak memenuhi';
            } else if (actionType === 'EDIT_SDT') {
                const cur = sectorFormState.sdtItems[idx];
                document.getElementById('ruleEditorTitle').textContent = `Edit Pertanyaan SDT #${idx + 1}`;
                document.getElementById('editorMainLabel').textContent = 'Pertanyaan Evaluasi Decision Tree:';
                document.getElementById('editorOperatorWrap').classList.remove('is-hidden');
                document.getElementById('editorOperatorSelect').value = cur.operator || 'DAN';
                document.getElementById('editorSdtNoteWrap').classList.remove('is-hidden');
                document.getElementById('editorSdtNoteInput').value = cur.logicNote;
                textarea.value = cur.question;
            }

            openModal('ruleEditorModal');
            setTimeout(() => textarea.focus(), 50);
        }

        function removeFormTscItem(idx, target = 'tscItems') {
            sectorFormState[target].splice(idx, 1);
            renderSectorForm();
        }

        function removeFormSdtItem(idx) {
            sectorFormState.sdtItems.splice(idx, 1);
            renderSectorForm();
        }

        function mapEoShortToFull(eoShort) {
            const map = {
                'Mitigasi Iklim': 'Mitigasi Perubahan Iklim',
                'Adaptasi Iklim': 'Adaptasi Perubahan Iklim',
                'Perlindungan Ekosistem': 'Perlindungan Keanekaragaman Hayati dan Ekosistem',
                'Transisi Ekonomi': 'Transisi ke Ekonomi Sirkular dan Pencegahan Polusi'
            };
            return map[eoShort] || eoShort;
        }

        function saveSectorForm(targetStatus) {
            const sektorVal = document.getElementById('formSektorSelect').value;
            const kbliVal = (document.getElementById('formKbliInput').value || '').trim() || '00000';
            const eoFull = mapEoShortToFull(sectorFormState.eoShort);

            if (sectorFormState.mode === 'EDIT' && sectorFormState.editingId !== null) {
                const existing = sectorCriteriaList.find(r => r.id === sectorFormState.editingId);
                if (existing) {
                    existing.sektor = sektorVal;
                    existing.kbli = kbliVal;
                    existing.metode = sectorFormState.method;
                    existing.eoShort = sectorFormState.eoShort;
                    existing.eoUtama = eoFull;
                    existing.status = targetStatus;
                    existing.tscItems = JSON.parse(JSON.stringify(sectorFormState.tscItems));
                    existing.sdtItems = JSON.parse(JSON.stringify(sectorFormState.sdtItems));
                }
                showToast(`Kriteria "${sectorFormState.subsector||sektorVal}" berhasil diperbarui (${targetStatus}).`, 'success');
            } else {
                const nextId = Math.max(0, ...sectorCriteriaList.map(r => r.id)) + 1;
                const nextOrder = Math.max(0, ...sectorCriteriaList.map(r => r.order)) + 1;

                const defaultTsc = sectorFormState.tscItems.length > 0
                    ? JSON.parse(JSON.stringify(sectorFormState.tscItems))
                    : [{ text: `Memenuhi standar ambang batas teknis TKBI untuk sektor ${sektorVal}.`, operator: 'DAN' }];

                const defaultSdt = sectorFormState.sdtItems.length > 0
                    ? JSON.parse(JSON.stringify(sectorFormState.sdtItems))
                    : [{ question: `Apakah aktivitas pada sektor ${sektorVal} memberikan kontribusi substansial terhadap mitigasi atau adaptasi iklim?`, logicNote: 'Jika Ya -> Lanjut verifikasi DNSH & Sosial' }];

                sectorCriteriaList.unshift({
                    id: nextId,
                    sektor: sektorVal,
                    kbli: kbliVal,
                    metode: sectorFormState.method,
                    eoUtama: eoFull,
                    eoShort: sectorFormState.eoShort,
                    status: targetStatus,
                    order: nextOrder,
                    tscItems: sectorFormState.method === 'SDT' ? [] : defaultTsc,
                    sdtItems: sectorFormState.method === 'SDT' ? defaultSdt : []
                });
                showToast(`Kriteria baru "${sectorFormState.subsector||sektorVal}" berhasil disimpan (${targetStatus}).`, 'success');
            }

            closeSectorForm();
            renderSectorTable();
        }

        // -------------------------------------------------------------------------
        // 7. TAB 2: MASTER DNSH RENDERING & CRUD
        // -------------------------------------------------------------------------
        function setDnshScopeFilter(scope) {
            dnshScopeFilter = scope;
            renderDnshCards();
        }

        function renderDnshCards() {
            updateTabBadgeCounts();
            const container = document.getElementById('dnshCardsContainer');
            const readOnly = isReadOnlyRole();

            const filtered = masterDnshList.filter(d => {
                if (d.scope !== dnshScopeFilter) return false;
                return true;
            });

            const renderCard = grp => {
                const scopeBadgeCls = grp.scope === 'UMUM'
                    ? 'bg-teal-100 text-[#006072] border-teal-200'
                    : grp.scope === 'ENABLING'
                        ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-200';

                return `
          <section class="surface-card p-5 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-extrabold ${scopeBadgeCls}">${TKBI.html(grp.scopeLabel)}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-bold">${grp.eoTag}</span>
                </div>
                <h3 class="text-sm sm:text-base font-extrabold text-slate-900 m-0 pt-1">${TKBI.html(grp.topicTitle)}</h3>
              </div>
              <button type="button" onclick="openCentralRuleModal('ADD_DNSH_ITEM', '${grp.id}')" class="btn-teal-mid px-3.5 py-1.5 text-xs ${readOnly ? 'opacity-45' : ''}">
                + Tambah Kriteria DNSH
              </button>
            </div>

            <div><span class="dnsh-topic-pill">${grp.subPill}</span></div>

            <div class="space-y-2">
              ${grp.items.map((text, idx) => `
                <div class="criterion-grey-card">
                  <div class="flex-1"><strong>${idx + 1}.</strong> ${TKBI.html(text)}${refLabel(grp.references?.[idx])}</div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="openCentralRuleModal('EDIT_DNSH_ITEM', '${grp.id}', ${idx})" class="p-1.5 rounded-lg hover:bg-slate-300 text-[#006072] bg-transparent border-0 cursor-pointer ${readOnly ? 'opacity-45' : ''}" title="Edit Butir DNSH">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                    </button>
                    <button type="button" onclick="promptDelete('DNSH_ITEM', '${grp.id}', ${idx})" class="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center border-0 cursor-pointer text-xs font-extrabold ${readOnly ? 'opacity-45' : ''}" title="Hapus Butir DNSH">&times;</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        `;
            };
            container.innerHTML = ['1', '2', '3', '4'].map(tag => {
                const matching = filtered.filter(rule => objectiveTag(rule.eoTag) === tag);
                const content = matching.length ? matching.map(renderCard).join('') :
                    '<p class="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">Belum ada butir DNSH untuk EO ini pada cakupan terpilih.</p>';
                return `<section class="space-y-2" aria-label="Kelompok DNSH EO ${tag}">
                    <h3 class="text-sm font-extrabold text-[#006072]">EO ${tag}</h3>${content}</section>`;
            }).join('');
        }

        // -------------------------------------------------------------------------
        // 8. TAB 3 & TAB 4: MASTER RMT & MASTER ASPEK SOSIAL RENDERING
        // -------------------------------------------------------------------------
        function renderRmtCards() {
            updateTabBadgeCounts();
            const container = document.getElementById('rmtCardsContainer');
            const readOnly = isReadOnlyRole();

            container.innerHTML = masterRmtList.map(grp => `
        <section class="surface-card p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
            <h3 class="text-xs sm:text-sm font-extrabold text-rose-700 m-0">${TKBI.html(grp.topicTitle)}</h3>
            <button type="button" onclick="openCentralRuleModal('ADD_RMT_ITEM', '${grp.id}')" class="btn-teal-mid px-3.5 py-1.5 text-xs ${readOnly ? 'opacity-45' : ''}">
              + Tambah Kriteria RMT
            </button>
          </div>
          <div class="space-y-2">
            ${grp.items.map((text, idx) => `
              <div class="criterion-grey-card">
                <div class="flex-1"><strong>${idx + 1}.</strong> ${TKBI.html(text)}${refLabel(grp.references?.[idx])}</div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" onclick="openCentralRuleModal('EDIT_RMT_ITEM', '${grp.id}', ${idx})" class="p-1.5 rounded-lg hover:bg-slate-300 text-[#006072] bg-transparent border-0 cursor-pointer ${readOnly ? 'opacity-45' : ''}" title="Edit Butir RMT">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                  </button>
                  <button type="button" onclick="promptDelete('RMT_ITEM', '${grp.id}', ${idx})" class="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center border-0 cursor-pointer text-xs font-extrabold ${readOnly ? 'opacity-45' : ''}" title="Hapus Butir RMT">&times;</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `).join('');
        }

        function renderSocialCards() {
            updateTabBadgeCounts();
            const container = document.getElementById('socialCardsContainer');
            const readOnly = isReadOnlyRole();

            container.innerHTML = masterSocialList.map(grp => `
        <section class="surface-card p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
            <h3 class="text-xs sm:text-sm font-extrabold text-rose-700 m-0">${TKBI.html(grp.topicTitle)}</h3>
            <button type="button" onclick="openCentralRuleModal('ADD_SOCIAL_ITEM', '${grp.id}')" class="btn-teal-mid px-3.5 py-1.5 text-xs ${readOnly ? 'opacity-45' : ''}">
              + Tambah Kriteria Aspek Sosial
            </button>
          </div>
          <div class="space-y-2">
            ${grp.items.map((text, idx) => `
              <div class="criterion-grey-card">
                <div class="flex-1"><strong>${idx + 1}.</strong> ${TKBI.html(text)}${refLabel(grp.references?.[idx])}</div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" onclick="openCentralRuleModal('EDIT_SOCIAL_ITEM', '${grp.id}', ${idx})" class="p-1.5 rounded-lg hover:bg-slate-300 text-[#006072] bg-transparent border-0 cursor-pointer ${readOnly ? 'opacity-45' : ''}" title="Edit Butir Aspek Sosial">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                  </button>
                  <button type="button" onclick="promptDelete('SOCIAL_ITEM', '${grp.id}', ${idx})" class="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center border-0 cursor-pointer text-xs font-extrabold ${readOnly ? 'opacity-45' : ''}" title="Hapus Butir Aspek Sosial">&times;</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `).join('');
        }

        // -------------------------------------------------------------------------
        // 9. UNIFIED MODAL EDITOR & DELETE HANDLERS (ALL 4 TABS)
        // -------------------------------------------------------------------------
        function openCentralRuleModal(actionType, groupId = null, itemIdx = 0) {
            if (isReadOnlyRole()) {
                showToast('Mode Baca Saja: Beralih ke peran ESG • Validator untuk mengubah aturan terpusat.', 'info');
                return;
            }

            editorModalCtx = { type: actionType, groupId, itemIdx, defaultOp: 'DAN' };

            document.getElementById('editorDnshScopeWrap').classList.add('is-hidden');
            document.getElementById('editorDnshEoWrap').classList.add('is-hidden');
            document.getElementById('editorDnshSubPillWrap').classList.add('is-hidden');
            document.getElementById('editorOperatorWrap').classList.add('is-hidden');
            document.getElementById('editorSdtNoteWrap').classList.add('is-hidden');

            const textarea = document.getElementById('editorMainTextarea');
            textarea.value = '';

            if (actionType === 'ADD_DNSH_TOPIC') {
                document.getElementById('ruleEditorTitle').textContent = 'Tambah Aturan / Topik DNSH Baru';
                document.getElementById('editorMainLabel').textContent = 'Judul Kelompok Aturan DNSH (Contoh: DNSH untuk EO 4):';
                document.getElementById('editorDnshScopeWrap').classList.remove('is-hidden');
                document.getElementById('editorDnshEoWrap').classList.remove('is-hidden');
                document.getElementById('editorDnshSubPillWrap').classList.remove('is-hidden');
                document.getElementById('editorDnshSubPillInput').value = 'Aktivitas yang dilakukan';
            } else if (actionType === 'ADD_DNSH_ITEM') {
                document.getElementById('ruleEditorTitle').textContent = 'Tambah Butir Kriteria DNSH';
                document.getElementById('editorMainLabel').textContent = 'Deskripsi Persyaratan DNSH:';
            } else if (actionType === 'EDIT_DNSH_ITEM') {
                const grp = masterDnshList.find(g => g.id === groupId);
                document.getElementById('ruleEditorTitle').textContent = `Edit Butir Kriteria DNSH #${itemIdx + 1}`;
                document.getElementById('editorMainLabel').textContent = 'Deskripsi Persyaratan DNSH:';
                textarea.value = grp ? grp.items[itemIdx] : '';
            } else if (actionType === 'ADD_RMT_TOPIC') {
                document.getElementById('ruleEditorTitle').textContent = 'Tambah Kategori RMT Baru';
                document.getElementById('editorMainLabel').textContent = 'Judul Kategori RMT (Contoh: RMT 2d - Rencana Pemulihan Lanjutan):';
            } else if (actionType === 'ADD_RMT_ITEM') {
                document.getElementById('ruleEditorTitle').textContent = 'Tambah Pertanyaan Evaluasi RMT';
                document.getElementById('editorMainLabel').textContent = 'Pertanyaan Evaluasi RMT:';
            } else if (actionType === 'EDIT_RMT_ITEM') {
                const grp = masterRmtList.find(g => g.id === groupId);
                document.getElementById('ruleEditorTitle').textContent = `Edit Pertanyaan RMT #${itemIdx + 1}`;
                document.getElementById('editorMainLabel').textContent = 'Pertanyaan Evaluasi RMT:';
                textarea.value = grp ? grp.items[itemIdx] : '';
            } else if (actionType === 'ADD_SOCIAL_TOPIC') {
                document.getElementById('ruleEditorTitle').textContent = 'Tambah Topik Aspek Sosial Baru';
                document.getElementById('editorMainLabel').textContent = 'Judul Topik Aspek Sosial:';
            } else if (actionType === 'ADD_SOCIAL_ITEM') {
                document.getElementById('ruleEditorTitle').textContent = 'Tambah Kriteria Aspek Sosial';
                document.getElementById('editorMainLabel').textContent = 'Deskripsi Kriteria Aspek Sosial:';
            } else if (actionType === 'EDIT_SOCIAL_ITEM') {
                const grp = masterSocialList.find(g => g.id === groupId);
                document.getElementById('ruleEditorTitle').textContent = `Edit Kriteria Aspek Sosial #${itemIdx + 1}`;
                document.getElementById('editorMainLabel').textContent = 'Deskripsi Kriteria Aspek Sosial:';
                textarea.value = grp ? grp.items[itemIdx] : '';
            }

            openModal('ruleEditorModal');
            setTimeout(() => textarea.focus(), 50);
        }

        function submitRuleEditor() {
            const val = (document.getElementById('editorMainTextarea').value || '').trim();
            if (!val) {
                showToast('Mohon isi deskripsi atau judul aturan terlebih dahulu.', 'info');
                return;
            }

            const { type, groupId, itemIdx } = editorModalCtx;

            if (type === 'ADD_TSC') {
                const op = document.getElementById('orGroup').value.trim()?'DAN':document.getElementById('editorOperatorSelect').value || 'DAN';
                if (sectorFormState[editorModalCtx.target || 'tscItems'].length > 0) {
                    sectorFormState[editorModalCtx.target || 'tscItems'][sectorFormState[editorModalCtx.target || 'tscItems'].length - 1].operator = op;
                }
                sectorFormState[editorModalCtx.target || 'tscItems'].push({ text: val, operator: op });
                renderSectorForm();
            } else if (type === 'EDIT_TSC') {
                const op = document.getElementById('orGroup').value.trim()?'DAN':document.getElementById('editorOperatorSelect').value || 'DAN';
                sectorFormState[editorModalCtx.target || 'tscItems'][itemIdx] = { text: val, operator: op };
                renderSectorForm();
            } else if (type === 'ADD_SDT') {
                const note = (document.getElementById('editorSdtNoteInput').value || '').trim() || 'Jika Ya -> Lanjut';
                const operator = document.getElementById('editorOperatorSelect').value || 'DAN';
                const previous = sectorFormState.sdtItems.at(-1);
                if (previous) previous.operator = operator;
                sectorFormState.sdtItems.push({ question: val, logicNote: note, operator });
                renderSectorForm();
            } else if (type === 'EDIT_SDT') {
                const note = (document.getElementById('editorSdtNoteInput').value || '').trim() || 'Jika Ya -> Lanjut';
                const operator = document.getElementById('editorOperatorSelect').value || 'DAN';
                sectorFormState.sdtItems[itemIdx] = { question: val, logicNote: note, operator };
                renderSectorForm();
            } else if (type === 'ADD_DNSH_TOPIC') {
                const scopeVal = document.getElementById('editorDnshScopeSelect').value;
                const eoVal = document.getElementById('editorDnshEoSelect').value;
                const subPill = (document.getElementById('editorDnshSubPillInput').value || '').trim() || 'Aktivitas yang dilakukan';
                masterDnshList.push({
                    id: 'dnsh-' + Date.now(),
                    scope: scopeVal,
                    scopeLabel: dnshScopeChoices(masterDnshList).get(scopeVal),
                    eoTag: eoVal,
                    topicTitle: val,
                    subPill,
                    items: ['Memiliki dokumen pengelolaan risiko lingkungan sesuai peraturan perundang-undangan yang berlaku.']
                });
                renderDnshCards();
            } else if (type === 'ADD_DNSH_ITEM') {
                const grp = masterDnshList.find(g => g.id === groupId);
                if (grp) grp.items.push(val);
                renderDnshCards();
            } else if (type === 'EDIT_DNSH_ITEM') {
                const grp = masterDnshList.find(g => g.id === groupId);
                if (grp) grp.items[itemIdx] = val;
                renderDnshCards();
            } else if (type === 'ADD_RMT_TOPIC') {
                masterRmtList.push({
                    id: 'rmt-' + Date.now(),stage:document.getElementById('rmtStage').value,
                    topicTitle: val,
                    items: ['Apakah rencana pemulihan dampak telah disusun dan disetujui?']
                });
                renderRmtCards();
            } else if (type === 'ADD_RMT_ITEM') {
                const grp = masterRmtList.find(g => g.id === groupId);
                if (grp) grp.items.push(val);
                renderRmtCards();
            } else if (type === 'EDIT_RMT_ITEM') {
                const grp = masterRmtList.find(g => g.id === groupId);
                if (grp) grp.items[itemIdx] = val;
                renderRmtCards();
            } else if (type === 'ADD_SOCIAL_TOPIC') {
                masterSocialList.push({
                    id: 'soc-' + Date.now(),
                    topicTitle: val,
                    items: ['Pemenuhan standar perlindungan hak pekerja dan keselamatan kerja sesuai peraturan.']
                });
                renderSocialCards();
            } else if (type === 'ADD_SOCIAL_ITEM') {
                const grp = masterSocialList.find(g => g.id === groupId);
                if (grp) grp.items.push(val);
                renderSocialCards();
            } else if (type === 'EDIT_SOCIAL_ITEM') {
                const grp = masterSocialList.find(g => g.id === groupId);
                if (grp) grp.items[itemIdx] = val;
                renderSocialCards();
            }

            closeModal('ruleEditorModal');
            showToast('Perubahan berhasil disimpan.', 'success');
        }

        function promptDelete(type, id, itemIdx = 0) {
            if (isReadOnlyRole()) {
                showToast('Mode Baca Saja: Beralih ke peran ESG • Validator untuk menghapus data.', 'info');
                return;
            }

            deleteCtx = { type, id, itemIdx };
            let label = '';

            if (type === 'SECTOR') {
                const row = sectorCriteriaList.find(r => r.id === id);
                label = row ? `${row.subsector||row.sektor} (${row.kbli} — ${row.metode})` : 'Kriteria Sektor';
            } else if (type === 'DNSH_ITEM') {
                const grp = masterDnshList.find(g => g.id === id);
                label = grp ? `Butir #${itemIdx + 1} pada ${TKBI.html(grp.topicTitle)}` : 'Butir DNSH';
            } else if (type === 'RMT_ITEM') {
                const grp = masterRmtList.find(g => g.id === id);
                label = grp ? `Butir #${itemIdx + 1} pada ${TKBI.html(grp.topicTitle)}` : 'Butir RMT';
            } else if (type === 'SOCIAL_ITEM') {
                const grp = masterSocialList.find(g => g.id === id);
                label = grp ? `Butir #${itemIdx + 1} pada ${TKBI.html(grp.topicTitle)}` : 'Butir Aspek Sosial';
            }

            document.getElementById('deleteTargetLabel').textContent = label;
            openModal('deleteConfirmModal');
        }

        function executeDelete() {
            const { type, id, itemIdx } = deleteCtx;

            if (type === 'SECTOR') {
                sectorCriteriaList = sectorCriteriaList.filter(r => r.id !== id);
                renderSectorTable();
            } else if (type === 'DNSH_ITEM') {
                const grp = masterDnshList.find(g => g.id === id);
                if (grp) {grp.items.splice(itemIdx, 1);grp.references?.splice(itemIdx,1)}
                renderDnshCards();
            } else if (type === 'RMT_ITEM') {
                const grp = masterRmtList.find(g => g.id === id);
                if (grp) {grp.items.splice(itemIdx, 1);grp.references?.splice(itemIdx,1)}
                renderRmtCards();
            } else if (type === 'SOCIAL_ITEM') {
                const grp = masterSocialList.find(g => g.id === id);
                if (grp) {grp.items.splice(itemIdx, 1);grp.references?.splice(itemIdx,1)}
                renderSocialCards();
            }

            closeModal('deleteConfirmModal');
            showToast('Data berhasil dihapus.', 'success');
        }

        // -------------------------------------------------------------------------
        // 10. SSO ROLE SWITCHER, SIDEBAR, MODALS & TOASTS
        // -------------------------------------------------------------------------
        function handleRoleSwitch() {
            const role = document.getElementById('ssoRoleSelect').value;
            const banner = document.getElementById('readOnlyRoleBanner');
            const roleLabel = document.getElementById('readOnlyRoleName');
            const addBtn = document.getElementById('btnAddSectorCriteria');

            if (role === 'ESG') {
                banner.classList.add('is-hidden');
                addBtn.classList.remove('opacity-45');
            } else {
                banner.classList.remove('is-hidden');
                roleLabel.textContent = role === 'CRR' ? 'CRR • Financing Risk' : 'CB1 • Unit Bisnis';
                addBtn.classList.add('opacity-45');
                closeSectorForm();
            }

            renderSectorTable();
            renderDnshCards();
            renderRmtCards();
            renderSocialCards();
            showToast(`Beralih ke profil SSO: ${role}.`, 'info');
        }

        function switchBackToEsg() {
            document.getElementById('ssoRoleSelect').value = 'ESG';
            handleRoleSwitch();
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
        <div class="flex-1 leading-relaxed font-semibold text-slate-800">${TKBI.html(message)}</div>
      `;

            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3200);
        }

        document.addEventListener('click', function (e) {
            if (!e.target.closest('#bellDropdown') && !e.target.closest('button[aria-label="Notifikasi"]')) {
                document.getElementById('bellDropdown').classList.add('is-hidden');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                ['viewDetailModal', 'ruleEditorModal', 'deleteConfirmModal', 'guideModal'].forEach(closeModal);
            }
        });

        // Initial Render
        function initModularCriteriaApp() {
            renderSectorTable();
            renderDnshCards();
            renderRmtCards();
            renderSocialCards();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initModularCriteriaApp);
        } else {
            initModularCriteriaApp();
        }
        window.onload = initModularCriteriaApp;
