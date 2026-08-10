const CACHE = 'malssum-v2';

// 서브경로 배포(예: /bible-app-preview/) 대응 — sw.js 자신의 위치 기준으로 base 계산
const BASE = new URL('.', self.location).pathname;

// 앱 셸 - 설치 시 캐시
const SHELL = [
  BASE,
  `${BASE}index.html`,
  `${BASE}manifest.json`,
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);

  // 같은 오리진만 처리
  if (url.origin !== location.origin) return;

  // 성경 JSON - Stale-While-Revalidate (오프라인 지원 + 서버 데이터 갱신 시 다음 로드부터 자동 반영)
  if (url.pathname.startsWith(`${BASE}data/`)) {
    e.respondWith(staleWhileRevalidate(request));
    return;
  }

  // JS/CSS 번들 - Cache First
  if (url.pathname.startsWith(`${BASE}assets/`)) {
    e.respondWith(cacheFirst(request));
    return;
  }

  // 나머지 - Network First (앱 셸 업데이트 반영)
  e.respondWith(networkFirst(request));
});

async function staleWhileRevalidate(req) {
  const cache  = await caches.open(CACHE);
  const cached = await cache.match(req);
  const networkPromise = fetch(req).then(res => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  }).catch(() => null);
  if (cached) return cached;
  return (await networkPromise) ?? new Response('Offline', { status: 503 });
}

async function cacheFirst(req) {
  const cached = await caches.match(req);
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res.ok) {
      const cache = await caches.open(CACHE);
      cache.put(req, res.clone());
    }
    return res;
  } catch {
    return new Response('Offline', { status: 503 });
  }
}

async function networkFirst(req) {
  try {
    const res = await fetch(req);
    if (res.ok) {
      const cache = await caches.open(CACHE);
      cache.put(req, res.clone());
    }
    return res;
  } catch {
    const cached = await caches.match(req);
    return cached ?? caches.match(`${BASE}index.html`);
  }
}
