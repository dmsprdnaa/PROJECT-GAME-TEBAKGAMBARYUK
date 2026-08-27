import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private KEY = 'leaderboard';

  // ==========================
  // GET DATA
  // ==========================
  getLeaderboard(): any[] {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  }

  // ==========================
  // SAVE SCORE (VERSI BARU)
  // ==========================
  saveScore(data: any) {
    let leaderboard = this.getLeaderboard();

    leaderboard.push({
      score: data.score,
      kategori: data.kategori,
      mode: data.mode,
      benar: data.benar,
      salah: data.salah,
      tanggal: new Date()
    });

    // 🔥 urutkan dari score tertinggi
    leaderboard.sort((a, b) => b.score - a.score);

    localStorage.setItem(this.KEY, JSON.stringify(leaderboard));
  }

  // ==========================
  // HAPUS DATA
  // ==========================
  clearLeaderboard() {
    localStorage.removeItem(this.KEY);
  }

  // ==========================
  // HIGHSCORE
  // ==========================
  getHighScore(): number {
    const data = this.getLeaderboard();
    return data.length > 0 ? data[0].score : 0;
  }
}