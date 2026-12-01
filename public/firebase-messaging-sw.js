/* global firebase */
self.addEventListener("notificationclick", (event) => {
  const firebaseMessage = event.notification.data?.FCM_MSG;
  const data = firebaseMessage?.data ?? event.notification.data ?? {};

  if (data.type !== "negotiation_call" || data.action !== "incoming") return;

  event.stopImmediatePropagation();
  event.notification.close();

  const url = new URL("/chat", self.location.origin);
  url.searchParams.set("conversationId", data.conversationId);
  url.searchParams.set("incomingCallId", data.callId);
  url.searchParams.set("callType", data.callType);
  url.searchParams.set(
    "callTitle",
    firebaseMessage?.notification?.title ?? "Incoming call",
  );
  url.searchParams.set(
    "callBody",
    firebaseMessage?.notification?.body ?? "A merchant is calling you.",
  );

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((windowClients) => {
        const existingClient = windowClients[0];

        if (existingClient) {
          return existingClient
            .navigate(url.href)
            .then(() => existingClient.focus());
        }

        return clients.openWindow(url.href);
      }),
  );
});

importScripts(
  "https://www.gstatic.com/firebasejs/12.17.1/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/12.17.1/firebase-messaging-compat.js",
);

firebase.initializeApp({
  apiKey: "AIzaSyA0pmUOFisEtcbFco-T-2X3O2jGJDm2Yks",
  authDomain: "ordereth-a2f92.firebaseapp.com",
  projectId: "ordereth-a2f92",
  storageBucket: "ordereth-a2f92.firebasestorage.app",
  messagingSenderId: "314029072157",
  appId: "1:314029072157:web:aec27c2be0c2edd4924bf4",
});

firebase.messaging();
