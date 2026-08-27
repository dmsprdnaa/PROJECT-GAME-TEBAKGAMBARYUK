import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../services/storage.service';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
  standalone: false
})
export class ResultPage implements OnInit {

  finalScore: number = 0;
  totalCorrect: number = 0;
  totalWrong: number = 0;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private storage: StorageService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {

      // =========================
      // AMBIL DATA DARI GAME
      // =========================
      this.finalScore = Number(params['score']) || 0;
      this.totalCorrect = Number(params['benar']) || 0;
      this.totalWrong = Number(params['salah']) || 0;

      console.log("HASIL GAME:");
      console.log("Score:", this.finalScore);
      console.log("Benar:", this.totalCorrect);
      console.log("Salah:", this.totalWrong);

      // =========================
      // 🔥 SIMPAN KE LEADERBOARD
      // =========================
      this.storage.saveScore({
        score: this.finalScore,
        kategori: params['kategori'] || 'Umum',
        mode: params['mode'] || 'Quiz',
        benar: this.totalCorrect,
        salah: this.totalWrong
      });

      console.log("✅ DATA MASUK LEADERBOARD");
    });
  }

  // =========================
  // MAIN LAGI
  // =========================
  playAgain() {
    this.router.navigate(['/kategori']);
  }

  // =========================
  // KE HOME
  // =========================
  goHome() {
    this.router.navigate(['/home']);
  }

  // =========================
  // KE RANKING
  // =========================
  goRanking() {
    this.router.navigate(['/ranking']);
  }
}