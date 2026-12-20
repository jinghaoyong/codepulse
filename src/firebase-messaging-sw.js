importScripts("./assets/codepulse-firebase-config.js");

const config = self.CODEPULSE_FIREBASE_CONFIG;
if (config && config.apiKey && config.projectId && config.messagingSenderId && config.appId) {
  importScripts("https://www.gstatic.com/firebasejs/10.10.0/firebase-app-compat.js");
  importScripts("https://www.gstatic.com/firebasejs/10.10.0/firebase-messaging-compat.js");

  firebase.initializeApp(config);
  firebase.messaging();
}
