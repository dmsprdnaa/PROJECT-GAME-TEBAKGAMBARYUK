import { Component, OnInit } from '@angular/core';
import { StorageService } from '../services/storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ranking',
  templateUrl: './ranking.page.html',
  styleUrls: ['./ranking.page.scss'],
  standalone: false
})
export class RankingPage implements OnInit {

  leaderboard: any[] = [];

  constructor(
    private storage: StorageService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData(); // refresh tiap masuk page
  }

  loadData() {
    this.leaderboard = this.storage.getLeaderboard();

    // pastikan tetap urut
    this.leaderboard.sort((a, b) => b.score - a.score);
  }

  getRankIcon(index: number) {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  }

  clearData() {
    this.storage.clearLeaderboard();
    this.loadData();
  }

  back() {
    this.router.navigate(['/home']);
  }
}