importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCCyH_5qGN3HAD8H-BlojLs6QcnuWLPgqc",
  authDomain: "autoroutine-da3d4-9afee.firebaseapp.com",
  projectId: "autoroutine-da3d4-9afee",
  storageBucket: "autoroutine-da3d4-9afee.firebasestorage.app",
  messagingSenderId: "32458009826",
  appId: "1:32458009826:web:577ffb14346a0e3562c2bb"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const { title, body } = payload.notification || payload.data || {};
  if (title) {
    self.registration.showNotification(title, {
      body: body || '',
      icon: '/qr/favicon.png',
      badge: '/qr/favicon.png',
    });
  }
});
