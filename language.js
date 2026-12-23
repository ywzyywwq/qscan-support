// Only the two original, unqualified URLs negotiate a language.
// Explicit language links work without cookies, storage or JavaScript.
(() => {
  const url = new URL(location.href);
  if (url.searchParams.get('lang') === 'zh-Hans') return;
  let language = 'en';
  for (const tag of navigator.languages || [navigator.language]) {
    const parts = tag.toLowerCase().split('-');
    const base = parts[0];
    if (base === 'zh' || base === 'yue') {
      const traditional = parts.includes('hant') || (!parts.includes('hans') &&
        (base === 'yue' || parts.some(p => ['tw', 'hk', 'mo'].includes(p))));
      language = traditional ? 'zh-Hant' : 'zh-Hans';
      break;
    }
    if (base === 'ja' || base === 'en') {
      language = base;
      break;
    }
  }
  if (language === 'zh-Hans') return;
  const file = url.pathname.endsWith('/privacy.html') ? 'privacy.html' : 'index.html';
  location.replace(new URL(language + '/' + file + url.hash, url));
})();
