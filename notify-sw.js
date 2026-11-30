/* Мой план: обработчик клика по уведомлению и Web Push (если появится сервер) */
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const action = event.action
  const tag = event.notification.tag || (event.notification.data && event.notification.data.tag) || ''
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        client.postMessage({ type: 'myplan-notification-action', action, tag, key: tag.replace(/^\d{4}-\d{2}-\d{2}-/, '') })
      }
      if (clients.length === 0 && self.clients.openWindow) return self.clients.openWindow('/')
      return undefined
    })
  )
})

self.addEventListener('push', (event) => {
  let payload = { title: 'Мой план', body: 'Напоминание о привычке' }
  try {
    if (event.data) payload = { ...payload, ...event.data.json() }
  } catch {
    if (event.data) payload.body = event.data.text()
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      data: { url: '/' }
    })
  )
})
