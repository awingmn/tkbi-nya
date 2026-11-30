'use strict';

{
  const folder = location.pathname.split('/').at(-2);
  const role = { halamanBisnis: 'business', halamanRisk: 'risk', halamanESG: 'esg' }[folder];
  if (!TKBI.user || TKBI.user.role !== role || TKBI.session.authenticated !== true) {
    location.replace('../index.html');
  }
}
