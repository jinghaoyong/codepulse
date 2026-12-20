// Both the Angular app and messaging worker use this generated public web config.
const fs = require('node:fs');
const path = require('node:path');

const variables = {
  "apiKey": "FIREBASE_API_KEY",
  "authDomain": "FIREBASE_AUTH_DOMAIN",
  "projectId": "FIREBASE_PROJECT_ID",
  "storageBucket": "FIREBASE_STORAGE_BUCKET",
  "messagingSenderId": "FIREBASE_MESSAGING_SENDER_ID",
  "appId": "FIREBASE_APP_ID",
  "measurementId": "FIREBASE_MEASUREMENT_ID",
  "vpaidKey": "FIREBASE_VAPID_KEY"
};

const config = Object.fromEntries(Object.entries(variables).map(([key, name]) => {
  const value = process.env[name]?.trim();
  return [key, value && value.toLowerCase() !== 'null' ? value : null];
}));

const output = path.resolve(__dirname, '../src/assets/codepulse-firebase-config.js');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, 'self.CODEPULSE_FIREBASE_CONFIG = ' + JSON.stringify(config) + ';\n');
console.log('Generated Firebase web configuration.');
