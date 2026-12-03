self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      const appClient = clients.find((client) => client.url.startsWith(self.registration.scope));

      if (appClient) return appClient.focus();
      return self.clients.openWindow(event.notification.data?.url || self.registration.scope);
    })
  );
});
