import { Component, OnInit } from '@angular/core';
import { AudioService } from './services/audio.service';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app'; // 🔥 Tambahkan plugin App

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {

  constructor(private audio: AudioService) {}

  ngOnInit() {
    this.audio.playBgm();
    this.initStatusBar();
    this.initAppListeners(); // 🔥 Tambahkan listener
  }

  initAppListeners() {
    App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        this.audio.resumeBgm();
      } else {
        this.audio.pauseBgm();
      }
    });
  }

  async initStatusBar() {
    if (Capacitor.getPlatform() !== 'web') {
      try {
        await StatusBar.setOverlaysWebView({ overlay: true });
        await StatusBar.setBackgroundColor({ color: '#00000000' });
        // Set style agar ikon (jam, baterai) terlihat jelas di background cerah
        await StatusBar.setStyle({ style: Style.Light });
      } catch (e) {
        console.warn('StatusBar gagal diinisialisasi:', e);
      }
    }
  }
}