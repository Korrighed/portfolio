const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('nav-menu');

toggle?.addEventListener('click', () => {
  const isOpen = menu?.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

// Choix de langue explicite : le cookie "lang" prime sur la langue du navigateur
// dans l'Edge Function netlify/edge-functions/langue.js. Sans lui, un navigateur
// anglais qui clique sur FR serait renvoye vers /en/.
document.querySelectorAll('.nav__lang').forEach((link) => {
  link.addEventListener('click', () => {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `lang=${link.hreflang}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  });
});
