import { Component } from '@angular/core';
import { getMessaging, getToken, isSupported } from "firebase/messaging";
import { environment } from 'src/environments/environment';
import { AuthService } from './features/auth/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})


export class AppComponent {
  constructor(
    private authServ: AuthService,
  ) {

  }
  ngOnInit() {
    this.authServ.startSessionTimeout();
    this.requestPermission();
  }

  title = 'codepulse';
  async requestPermission() {
    if (!environment.firebaseConfig.vpaidKey) return;
    try {
      if (!(await isSupported())) return;
      const messaging = getMessaging();
      await getToken(messaging, { vapidKey: environment.firebaseConfig.vpaidKey });
    } catch (error) {
      console.warn('Firebase messaging is unavailable:', error);
    }
  }
}


