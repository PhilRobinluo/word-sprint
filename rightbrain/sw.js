// 旧备用站清理型 Service Worker：清掉全部旧缓存、注销自身并引导至正式主站
const TARGET = 'https://word.luolaoshi.club/';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try {
      const ks = await caches.keys();
      await Promise.all(ks.map(k => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      await Promise.all(cs.map(c => c.navigate ? c.navigate(TARGET).catch(() => {}) : Promise.resolve()));
    } catch (err) {}
  })());
});
