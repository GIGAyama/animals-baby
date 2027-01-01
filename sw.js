/* =========================================================================
   sw.js — どうぶつの赤ちゃんずかん を オフラインでも ひらける ように する

   ■ 版（APP_VERSION）は 手で かえない
     node tools/build-sw.mjs が、PRECACHE_URLS の ファイルと
     sw-build.config.json の extraHash（30まいの 写真）の 中身から きめる。
     中身が 1バイトでも かわれば 版が かわり、端末に とどく。

   ■ 先に 読む もの と、見た ときに 読む もの
     ・画面の かたち（HTML・CSS・JS・書体・アイコン・offline.html）は 先に 読む
     ・写真（assets/*.webp、30まいで 2MB くらい）は、その ページを 見た ときに
       はじめて 読んで しまって おく。クラスの 30人が いっせいに ひらいた ときに、
       見ない 写真まで 学校の 回線で 読まない ため

   ■ してはいけない こと
     ・install で skipWaiting() しない（子どもが 読んで いる とちゅうで 版が かわる）。
       きりかえは 画面の「更新する」（web/giga-sw-updater.js）から SKIP_WAITING で。
     ・ほかの アプリの キャッシュを 消さない（おなじ ドメインの なかま）。
       消すのは CACHE_PREFIX で はじまる ものだけ。
   ========================================================================= */
const APP_VERSION = 'vd9fe81d8'; /* __APP_VERSION__ */
const CACHE_PREFIX = 'animals-baby-';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;

const PRECACHE_URLS = [
  './',
  './index.html',
  './offline.html',
  './credits.html',
  './privacy.html',
  './terms.html',
  './manifest.webmanifest',
  './install-hook.js',
  './fonts.css',
  './fonts/biz-udpgothic-400-1.woff2',
  './fonts/biz-udpgothic-400-2.woff2',
  './fonts/biz-udpgothic-700-1.woff2',
  './fonts/biz-udpgothic-700-2.woff2',
  './fonts/kosugi-maru-400-1.woff2',
  './fonts/kosugi-maru-400-2.woff2',
  './css/zukan.css',
  './js/animals-data.js',
  './js/photo-credits.js',
  './js/zukan-data.js',
  './js/page.js',
  './js/app.js',
  './web/giga-app-links.js',
  './web/giga-sw-updater.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

/* ひらいた ページを、なんの 名前で しまって おくか。PRECACHE_URLS に ない ページは null（しまわない）。
   ⚠️ どの ページも './index.html' の 名前で しまわない こと。まえは そう して いた。
      利用規約などを 1回 見る、404 や 503 が 1回 かえる、それだけで しまって あった
      ずかんが その ページと 入れかわり、つぎに ネットなしで ひらくと ずかんが 出なかった。
      tests/offline-start.test.mjs が 見はって いる。 */
const HOME_PATH = new URL('./', self.location.href).pathname;
function pageKeyOf(url) {
  if (!url.pathname.startsWith(HOME_PATH)) { return null; }
  const key = './' + (url.pathname.slice(HOME_PATH.length) || 'index.html');
  return PRECACHE_URLS.includes(key) ? key : null;
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') { self.skipWaiting(); }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') { return; }
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) { return; }

  /* ページを ひらく とき：まず ネット、だめなら しまって ある その ページ、
     なければ ずかんの はじめの ページ、それも なければ offline.html */
  if (req.mode === 'navigate') {
    const pageKey = pageKeyOf(url);
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (pageKey && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(pageKey, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => (pageKey && (await caches.match(pageKey)))
          || (await caches.match('./index.html'))
          || caches.match('./offline.html'))
    );
    return;
  }

  /* それ以外：しまって ある もの → なければ ネットから 読んで しまう（写真も ここ） */
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
