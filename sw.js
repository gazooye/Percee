// Lets Percée show notifications on phones. It stores nothing and never touches page loading.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = e.notification.data;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(all => {
    const open = all.find(c => c.url === url) || all[0];
    return open ? open.focus() : self.clients.openWindow(url);
  }));
});
