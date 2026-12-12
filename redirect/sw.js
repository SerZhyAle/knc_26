// The game moved to https://knc.sza.od.ua/play/. This worker replaces the cache-first one of the earlier
// edition: it removes that edition's caches and its own registration, then sends open windows to the new game.
const TARGET = "https://knc.sza.od.ua/play/";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("knc-")).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((windows) => Promise.all(windows.map((client) => client.navigate(TARGET).catch(() => undefined))))
      .then(() => self.registration.unregister())
  );
});
