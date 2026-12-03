/* global importScripts, firebase, clients */
importScripts('https://www.gstatic.com/firebasejs/12.3.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.3.0/firebase-messaging-compat.js');

(function initKaamMessagingSw() {
  try {
    const params = new URL(self.location.href).searchParams;
    const apiKey = params.get('apiKey') || '';
    const projectId = params.get('projectId') || '';
    const messagingSenderId = params.get('messagingSenderId') || '';
    const appId = params.get('appId') || '';

    if (!apiKey || !projectId || !messagingSenderId || !appId) {
      return;
    }

    if (!firebase.apps.length) {
      firebase.initializeApp({
        apiKey,
        authDomain: params.get('authDomain') || undefined,
        projectId,
        storageBucket: params.get('storageBucket') || undefined,
        messagingSenderId,
        appId,
      });
    }

    const messaging = firebase.messaging();

    function resolveKaamNotificationUrl(data) {
      if (data && typeof data.url === 'string' && data.url.startsWith('/')) {
        return data.url;
      }
      if (data && data.conversationId) {
        return '/app?tab=inbox&conv=' + encodeURIComponent(String(data.conversationId));
      }
      const kind = data && typeof data.kind === 'string' ? data.kind : '';
      const jobSuffix =
        data && data.jobId ? '&jobId=' + encodeURIComponent(String(data.jobId)) : '';
      if (kind.indexOf('worker_') === 0) {
        return '/app?tab=customer' + jobSuffix;
      }
      if (
        kind === 'new_job_match' ||
        kind === 'direct_job_request' ||
        kind === 'bid_accepted'
      ) {
        return '/app?tab=worker' + jobSuffix;
      }
      return '/app';
    }

    messaging.onBackgroundMessage(function (payload) {
      const notif = payload && payload.notification ? payload.notification : {};
      const data = payload && payload.data ? payload.data : {};
      const title = notif.title || data.title || 'Kaam · Real-Time Task Update';
      const body = notif.body || data.body || 'Open Kaam Marketplace to view this update.';
      const targetUrl = resolveKaamNotificationUrl(data);

      return self.registration.showNotification(title, {
        body,
        tag: data.notificationId || 'kaam-push-alert',
        data: {
          url: targetUrl,
          kind: data.kind || '',
          jobId: data.jobId || '',
          conversationId: data.conversationId || '',
        },
      });
    });
  } catch (err) {
    // Graceful no-op if SW messaging is initialized without params
    console.warn('Kaam FCM service worker init warning:', err);
  }
})();

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const data = (event.notification && event.notification.data) || {};
  const targetUrl =
    (typeof data.url === 'string' && data.url.startsWith('/') && data.url) ||
    (data.conversationId
      ? '/app?tab=inbox&conv=' + encodeURIComponent(String(data.conversationId))
      : typeof data.kind === 'string' && data.kind.indexOf('worker_') === 0
        ? '/app?tab=customer'
        : '/app');

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (windowClients) {
      for (let i = 0; i < windowClients.length; i += 1) {
        const client = windowClients[i];
        if ('focus' in client) {
          client.focus();
          if ('navigate' in client && !client.url.includes(targetUrl)) {
            return client.navigate(targetUrl);
          }
          return client;
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
