import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { initializeApp } from 'firebase/app';
import { AppModule } from './app/app.module';
import { firebaseConfig, isFirebaseConfigured } from './environments/firebase-config';

if (isFirebaseConfigured) {
  initializeApp(firebaseConfig);
  platformBrowserDynamic().bootstrapModule(AppModule)
    .catch(err => console.error(err));
} else {
  const root = document.querySelector('app-root');
  if (root) {
    root.innerHTML = '<main class="container py-5"><h1>Codepulse</h1><p>Firebase configuration is not set. Please configure the Firebase web environment variables and redeploy.</p></main>';
  }
}
