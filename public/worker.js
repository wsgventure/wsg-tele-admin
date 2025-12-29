self.addEventListener("install", () => {
  console.log("service worker installed");
});

self.addEventListener("activate", () => {
  console.log("service worker activated");
});

self.addEventListener("push", (event) => {
  // PushData keys structure standart https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification
  let pushData = event.data.json();

  let options = {
    title: "default title",
    body: "Default body text",
    dir: "auto",
    icon: "https://example.com/default-icon.png",
    image: "https://example.com/default-image.png",
    badge: "https://example.com/default-badge.png",
    sound: "https://example.com/default-sound.mp3",
    vibrate: [200, 100, 200],
    data: {
      url: "http://localhost:3000",
    },
    requireInteraction: false,
    actions: [
      { action: "open", title: "Open" },
      { action: "close", title: "Close" },
    ],
    tag: "default-tag",
    timestamp: Date.now(),
    renotify: false,
    silent: false,
  };

  event.waitUntil(
    self.registration
      .showNotification(pushData.title, Object.assign(options, pushData))
      .then(() => {
        // You can save to your analytics fact that push was shown
        // fetch('https://your_backend_server.com/track_show?message_id=' + pushData.data.message_id);
      })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  if (!event.notification.data) {
    console.error(
      "Click on WebPush with empty data, where url should be. Notification: ",
      event.notification
    );
    return;
  }
  if (!event.notification.data.url) {
    console.error(
      "Click on WebPush without url. Notification: ",
      event.notification
    );
    return;
  }

  clients.openWindow(event.notification.data.url).then(() => {
    // You can send fetch request to your analytics API fact that push was clicked
    // fetch('https://your_backend_server.com/track_click?message_id=' + pushData.data.message_id);
  });
});
