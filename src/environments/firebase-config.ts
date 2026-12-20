// Firebase web configuration is supplied by the generated asset at build time.
type FirebaseWebConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId: string;
  vpaidKey: string;
};

const supplied = (globalThis as typeof globalThis & {
  CODEPULSE_FIREBASE_CONFIG?: Partial<Record<keyof FirebaseWebConfig, string | null>>;
}).CODEPULSE_FIREBASE_CONFIG;

export const firebaseConfig: FirebaseWebConfig = {
  apiKey: supplied?.apiKey ?? '',
  authDomain: supplied?.authDomain ?? '',
  projectId: supplied?.projectId ?? '',
  storageBucket: supplied?.storageBucket ?? '',
  messagingSenderId: supplied?.messagingSenderId ?? '',
  appId: supplied?.appId ?? '',
  measurementId: supplied?.measurementId ?? '',
  vpaidKey: supplied?.vpaidKey ?? '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.storageBucket &&
  firebaseConfig.messagingSenderId &&
  firebaseConfig.appId
);
