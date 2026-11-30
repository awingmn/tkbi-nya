'use strict';

function renderSessionProfile() {
  if (!TKBI.user || TKBI.session?.authenticated !== true) return;
  const { user, session } = TKBI;
  const name = user.name.split('(')[0].trim() || user.name;
  const initials = name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  const fields = {
    headerUserName: name, headerUserTitle: name,
    headerUserAvatar: initials, headerAvatarInitials: initials,
    headerUserRole: user.unit, headerUserSubtitle: user.unit,
    accountMenuName: name, dropdownUserName: user.name,
    dropdownUserEmail: session.email, accountMenuEmail: session.email,
    dropdownUserNip: user.nip, accountMenuUnit: user.unit, dropdownRoleBadge: user.unit,
    sidebarRoleTitle: labels[user.role], sidebarDeptBadge: TKBI.groupLabel(user.code),
  };
  for (const [id, value] of Object.entries(fields)) {
    const element = document.getElementById(id);
    if (element) element.textContent = value || '—';
  }
  if (user.role === 'risk') {
    for (const element of document.querySelectorAll('[data-risk-group-label]')) {
      if (element.dataset.riskGroupLabel === 'unit') element.textContent = user.unit;
      else element.textContent = element.textContent.trim().startsWith('Status') ?
        'Status Verifikasi ' + user.code : 'Diverifikasi ' + user.code;
    }
    if (typeof CURRENT_REVIEWER !== 'undefined') Object.assign(CURRENT_REVIEWER, {
      name, unitLabel: user.unit, actorLabel: name + ' (' + user.unit + ')',
    });
  }
  if (user.role === 'esg' && typeof ACTIVE_ESG_PROFILE !== 'undefined') Object.assign(ACTIVE_ESG_PROFILE, {
    name, initials, role: user.unit, email: session.email, nip: user.nip, validatorLabel: name, groupLabel: user.unit,
  });
  const trigger = document.getElementById('accountTriggerBtn');
  if (trigger) trigger.setAttribute('aria-label', 'Menu akun ' + name);
}

renderSessionProfile();
document.addEventListener('DOMContentLoaded', renderSessionProfile);
window.addEventListener('load', renderSessionProfile);
