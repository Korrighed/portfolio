// Accueil "/" : sert la version anglaise (/en/) aux navigateurs dont la premiere
// langue est l'anglais. Le cookie "lang", pose par le lien FR / EN (js/nav.js),
// prime sur la langue du navigateur. Sans en-tete Accept-Language (robots
// d'indexation notamment), le francais est servi : c'est la langue x-default.
export default async (request, context) => {
  const choice = context.cookies.get('lang');
  const browser = (request.headers.get('accept-language') || '').split(',')[0].trim().slice(0, 2).toLowerCase();
  const lang = choice || browser;

  if (lang === 'en') {
    return new Response(null, {
      status: 302,
      headers: { Location: '/en/', Vary: 'Accept-Language, Cookie' },
    });
  }
  return context.next();
};

export const config = { path: '/' };
