'use strict';

const TKBI = (() => {
  const readSession = () => {
    try {
      return JSON.parse(sessionStorage.getItem('tkbi_auth_session') || localStorage.getItem('tkbi_auth_session') || 'null');
    } catch { return null; }
  };
  const session = readSession();
  const code = groupCode(session?.groupCode);
  const current = accounts.find(candidate => candidate.code === code);
  const groupLabel = groupCode;
  const accountUnit = current?.role === 'risk' ? 'Financing Risk • ' + code + ' (' + segments[code].name + ')' :
    current?.role === 'esg' ? 'Unit ESG • Validator' : 'Unit Bisnis • ' + groupLabel(code);
  const user = current && { ...current, name: (session.fullName || current.name).replace(/\b(CB[123])G\b/g, '$1'),
    nip: session.nip || current.nip, unit: accountUnit };
  const html = value => String(value ?? '—').replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const byId = id => document.getElementById(id);
  const now = () => new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
  const scoped = rows => user ? WorkAreas.scope(user, session, rows) : [];
  const category = value => categoryDisplay(value) || '1-Tidak Memenuhi Klasifikasi';
  const event = (record, title, note = '') => record.events.push({ actor: user.name, title, note, at: timestamp() });
  const store = action => updateState(state => { notifyDue(state); action(state); });
  if (user && session.authenticated) {
    if (!parse(storageKey, null)?.demoSeeded) updateState(() => {});
    sessionStorage.setItem('tkbi_sso_name', user.name);
    sessionStorage.setItem('tkbi_sso_email', session.email || '');
    sessionStorage.setItem('tkbi_sso_nip', user.nip);
    if (user.role === 'business') {
      store(state => {
        const key = user.code + '-' + localDate().dayKey;
        state.reminders ||= {};
        if (!state.reminders[key]) {
          notify(state, user.code, 'Sistem TKBI', 'Pengingat penilaian berkala', 'Periksa portofolio dan lengkapi penilaian TKBI yang perlu diperbarui.');
          state.reminders[key] = true;
        }
      });
    }
  }
  return { user, session, html, byId, now, scoped, groupLabel, category, event, store };
})();
