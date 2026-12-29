// TOLOBA. Le service worker : apprendre sans connexion, et les rappels du jour.
//
//  - Pages : le reseau d'abord ; sans reseau, la derniere copie gardee, sinon /hors-ligne.
//  - Fichiers du site (_next/static, icones) : la copie gardee d'abord (ils ne changent jamais de nom).
//  - Sons des lecons (CDN) et de la vitrine : le reseau d'abord (un son refait garde son nom),
//    la copie gardee seulement sans connexion ; 1 500 au plus.
//  - Rappels : un push sans contenu (services/push-web.js de l'API) -> un texte fixe.
const VERSION = 'toloba-v2';
const PAGES = `${VERSION}-pages`;
const STATIQUE = `${VERSION}-statique`;
const SONS = `${VERSION}-sons`;
const MAX_SONS = 1500;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(['/hors-ligne', '/'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (!k.startsWith(VERSION)) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function rognerSons() {
  const c = await caches.open(SONS);
  const cles = await c.keys();
  for (let i = 0; i < cles.length - MAX_SONS; i += 1) await c.delete(cles[i]);
}

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const son = /\.mp3$/.test(u.pathname) && (u.hostname.endsWith('digitaloceanspaces.com') || u.origin === location.origin);
  if (son) {
    e.respondWith((async () => {
      const c = await caches.open(SONS);
      // Son versionne (?v=) ou petit son de l'appli : il ne change jamais a cette adresse,
      // on le sert du cache sans redemander au serveur.
      const fige = u.origin === location.origin && (u.searchParams.has('v') || u.pathname.startsWith('/sons/'));
      if (fige) {
        const deja = await c.match(u.href);
        if (deja) return deja;
      }
      try {
        const rep = await fetch(u.href, { mode: 'cors', cache: 'no-cache' });
        if (rep.ok) { c.put(u.href, rep.clone()); rognerSons(); }
        return rep;
      } catch {
        return (await c.match(u.href)) || fetch(r);
      }
    })());
    return;
  }
  if (u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  if (u.pathname.startsWith('/_next/static/') || u.pathname.startsWith('/icones/') || /\.(svg|png|woff2?)$/.test(u.pathname)) {
    e.respondWith(caches.open(STATIQUE).then(async (c) => (await c.match(r)) || fetch(r).then((rep) => { if (rep.ok) c.put(r, rep.clone()); return rep; })));
    return;
  }
  if (r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html') || u.searchParams.has('_rsc')) {
    e.respondWith((async () => {
      const c = await caches.open(PAGES);
      try {
        const rep = await fetch(r);
        if (rep.ok) c.put(r, rep.clone());
        return rep;
      } catch {
        return (await c.match(r, { ignoreSearch: r.mode === 'navigate' })) || (r.mode === 'navigate' ? c.match('/hors-ligne') : Response.error());
      }
    })());
  }
});

const MESSAGES = [
  'Tes mots t’attendent. Cinq minutes suffisent aujourd’hui.',
  'Une petite révision pour garder ta série ?',
  'Quelques cartes, un mot de plus : on continue ?',
  'Ta langue se retient un peu chaque jour. À toi !',
];

self.addEventListener('push', (e) => {
  const corps = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  e.waitUntil(self.registration.showNotification('Toloba', { body: corps, icon: '/icones/icone-192.png', badge: '/icones/icone-192.png', tag: 'rappel', data: { url: '/moi' } }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data?.url || '/';
  e.waitUntil((async () => {
    const fen = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const f = fen.find((c) => new URL(c.url).origin === location.origin);
    if (f) { await f.focus(); return f.navigate(url); }
    return self.clients.openWindow(url);
  })());
});
