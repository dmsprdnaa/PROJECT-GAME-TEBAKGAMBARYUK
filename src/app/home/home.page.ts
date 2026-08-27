import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AudioService } from '../services/audio.service';
import { StorageService } from '../services/storage.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  isSettingsOpen: boolean = false;

  musicVol: number = 0.5;
  sfxVol: number = 0.7;

  highScore: number = 0;
  totalPoin: number = 0;
  level: number = 1;

  constructor(
    private router: Router, 
    private audio: AudioService,
    private storage: StorageService
  ) {}

  ngOnInit() {
    this.loadStats();
    this.musicVol = this.audio.getBgmVolume();
    this.sfxVol = this.audio.getSfxVolume();
  }

  loadStats() {
    this.highScore = this.storage.getHighScore();
    const leaderboard = this.storage.getLeaderboard();
    this.totalPoin = leaderboard.reduce((sum, item) => sum + (item.score || 0), 0);
    this.level = Math.floor(this.totalPoin / 500) + 1;
  }

  ionViewWillEnter() {
    this.loadStats();
  }

  startGame() {
    this.router.navigate(['/kategori']);
  }

  toggleSettings() {
    this.isSettingsOpen = !this.isSettingsOpen;
  }

  updateAudio(event: any, type: 'music' | 'sfx') {
    const val = event.detail.value;
    if (type === 'music') {
      this.musicVol = val;
      this.audio.setBgmVolume(val);
    } else {
      this.sfxVol = val;
      this.audio.setSfxVolume(val);
    }
  }

  goToRanking() {
    this.router.navigate(['/ranking']);
  }
}