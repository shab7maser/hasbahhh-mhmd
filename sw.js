/* حساب الفاقد — كاش أوفلاين، محصور في نطاق التطبيق ده بس.
   لو حدّثت الملفات، غيّر رقم النسخة تحت (v6 -> v7).
   ملاحظة: الـservice worker ده بيتعامل مع ملفات البرنامج بس — عمره ما بيلمس بيانات المستخدم
   (localStorage أو IndexedDB) ولا بيمسح أي كاش برّه hasr-lost-*. */
const CACHE = 'hasr-lost-v8';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

/* زرار «تحديث» في البرنامج بيبعت الرسالة دي عشان النسخة الجديدة تاخد مكان القديمة فورًا */
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.indexOf('hasr-lost-') === 0 && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // أي طلب برّه الأصل أو برّه نطاق التطبيق ده يعدّي للشبكة عادي
  if (url.origin !== self.location.origin) return;
  if (url.href.indexOf(self.registration.scope) !== 0) return;

  // صفحات البرنامج: الأحدث من الشبكة الأول، ولو مفيش نت نفتح النسخة المحفوظة
  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') === 0;
  if (isPage) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
