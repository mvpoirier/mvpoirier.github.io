// The offline copy: a service worker that keeps the whole game on the device, so it starts without a connection.
// offlineCopy() in vite.config.ts fills in the build and the file list and writes this to dist/sw.js.
//
// - The page: from the site first, so a new beta shows at once. The saved copy only when the site cannot be reached or is slow.
// - Its files: from the saved copy first. A file that changed has a new address, so an old one is never mixed into a new build.
// - Anything else (the leaderboard, Mike's other apps on this address) is left alone.
const BUILD = '4fb578ffa305e171';
/** Address and SHA-256 of every file. */
const FILES = [["assets/art.js?v=af0a7017","af0a7017c87bb5dcb2ed6269bbe738e1a618852b2ee8051f94f9d99337fa8dce"],["assets/index.js?v=eadd4df6","eadd4df6ed11237ce18ba86f4dec25d1166ab9b8cac2824a9e041f236adbd767"],["assets/phaser.js?v=791ef84d","791ef84df2a485b8679b20788d44353a903ebc81d8d959d580d75026689de314"],["audio/boss1.mp3?v=32fb86fb","4f54cc6b3e5df81434b0934a115fed9fa61e3e502d4ea0249bcb4565b1c0ec73"],["audio/boss2.mp3?v=32fb86fb","0f5ec8c1330b3cdd17a33bbcb77a803075c46e9be6a7ddcfce44deb2b6c6d10a"],["audio/boss3.mp3?v=32fb86fb","1a6ff1bedacdbdca8a706f7f47540573ac967768a5b25d0dca58a5818ee4cc48"],["audio/p1.mp3?v=32fb86fb","166fa568aa12d3c22ecd4b2963a282c21b04c6cbc7262a6f1e15adb45493387d"],["audio/p2.mp3?v=32fb86fb","a8e14d82dbc39359da19b735954be0141177f76f7fc4aff4d6178b56cbe9f97c"],["audio/p3.mp3?v=32fb86fb","6cec5a3ee875f82d51f1589236ecde1c8d09676b5a65708f0acedcad02600f5d"],["audio/sfx.mp3?v=32fb86fb","24712d286d10498a5ecf957c6faf921f79862b79dec33ae6ec9e42518380f6da"],["audio/shop.mp3?v=32fb86fb","88f23bfef2a60ac800f316025ef0071db16eddaa880a9705f86ee4b941aa18e5"],["audio/title.mp3?v=32fb86fb","e313ae38215a9852b3a1e75bd4a73acce3de7a98526422b2b3562e20cd924863"],["favicon-32.png","83f612434b34a6a02a41e0d46b5f7583e5dd817269d584014aefbc07bef7eb89"],["favicon-64.png","8790d5d3bd316c1ba25625f8e966512509f765375907d74a2d1e09242fa2e17d"],["fonts/Anton.ttf","a4ba3a92350ebb031da0cb47630ac49eb265082ca1bc0450442f4a83ab947cab"],["fonts/Bangers.ttf","4160a7311de9342674cce9160cde9fcbb30f48190397d86ff1b70b455af65824"],["fonts/PressStart2P.ttf","034c77f1f05ec89421e4a63f0e3a4ca1ecf852cc6d2bf611f126f275728e017d"],["fonts/alfa.woff2","48a110c7fda81f9921a6437e1a813dcea56df5a9f52f778c7b2f2151e36e4f2c"],["fonts/elite.woff2","770493d84cbb753cd0573d0f014550583138f40469d137e310d239593a1949d8"],["fonts/lobster.woff2","aed68c73817364906ff95d97be87246d106bd38d5e4397e4866ec831ee22f7ba"],["fonts/oswald.woff2","541b12882301dc44b73eaaed9e230709df1d299379c3594695870fc2f9e3ff0a"],["icon-180.png","a914563e59df18811760a3786b5153057819d90bc960d9e9407f7b8e59a0acfb"],["icon-192.png","18bc920d51cebbaf12d6d8938b622c820a19c2bce27fe29d6adcc5ed609a9d5b"],["icon-512.png","93d2d61014a1ec3d8c2cc9dfe9bfa3549ce5b51c7a77b3968b073db4d4349ba6"],["manifest.webmanifest","2917a52d4e5c05f12ed5e9b17d3eb9e21d789f21479e7d1f2dbc76e63f935a11"],["places/cave.webp","855c6c16c5c75b2f21280ed774d98f439fb9577faec8362f0010ccbf0d7f593e"],["places/harbour.webp","4cc5e953f2e4ddc4523a14daf46c863a5cb17fab044b0c2260db599fe870765c"],["places/lake.webp","5a01520b1ea85307c5a6ecdca688f6ea0c48b38ca88ce2e51021463351ab917b"],["places/village.webp","dabf3b4767e30eacda9b678dac70bcdb6671110bd71b98e1ced42f98728b2bf1"]];
const PREFIX = 'hockey-survivors-', CACHE = PREFIX + BUILD;
const SCOPE = new URL(self.registration.scope), PAGE = SCOPE.href, PAGE_WAIT = 5000;
const full = (file) => new URL(file, PAGE).href, KNOWN = new Set(FILES.map(([file]) => full(file)));
const ours = async () => (await caches.keys()).filter((k) => k.startsWith(PREFIX));

/** The response if it holds exactly this file. Just after a release the site can still send the one before. */
async function checked(res, sha) {
  if (!res || !res.ok) return null;
  const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', await res.clone().arrayBuffer()));
  return [...sum].map((b) => b.toString(16).padStart(2, '0')).join('') === sha ? res : null;
}
async function save() {
  const cache = await caches.open(CACHE), page = await fetch(PAGE, { cache: 'reload' });
  if (!page.ok || !(await page.clone().text()).includes(BUILD)) throw new Error('the page is not this build yet');
  const had = await ours();
  for (const [file, sha] of FILES) {
    const url = full(file); let res = null;
    for (const key of had) res ??= await checked(await (await caches.open(key)).match(url), sha); // unchanged since the last build
    res ??= await checked(await fetch(url), sha); // usually the browser has just downloaded it to play
    res ??= await checked(await fetch(url, { cache: 'reload' }), sha);
    if (!res) throw new Error(`${file} is not this build's`);
    await cache.put(url, res);
  }
  await cache.put(PAGE, page); // last, so a half-saved copy is never opened
}
/** If saving fails, the browser keeps the copy it had and tries again on a later visit. */
self.addEventListener('install', (e) => e.waitUntil(save().catch(async (err) => { await caches.delete(CACHE); throw err; }).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(ours().then((all) => Promise.all(all.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

const saved = async (url) => (await caches.has(CACHE)) ? (await caches.open(CACHE)).match(url, { ignoreVary: true }) : undefined;
async function openPage(e) {
  const site = fetch(e.request), slow = new Promise((_, no) => setTimeout(() => no(new Error('slow')), PAGE_WAIT));
  try {
    const res = await Promise.race([site, slow]);
    if (res.status >= 500) return (await saved(PAGE)) ?? res;
    return res;
  } catch { return (await saved(PAGE)) ?? site; }
}
self.addEventListener('fetch', (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || request.cache === 'no-store' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  if (request.mode === 'navigate') {
    const path = url.pathname.slice(SCOPE.pathname.length); if (path && path !== 'index.html') return;
    const page = openPage(e); e.respondWith(page);
    e.waitUntil(page.then(async () => { if (!(await saved(PAGE))) await save(); }).catch(() => undefined)); // the copy was cleared: make it again
  } else if (KNOWN.has(url.href)) e.respondWith(saved(url.href).then((hit) => hit ?? fetch(request)));
});
