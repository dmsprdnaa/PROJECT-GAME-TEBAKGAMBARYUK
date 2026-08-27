import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  public score: number = 0;
  public nyawa: number = 3;
  public jawabanBenar: number = 0;
  public jawabanSalah: number = 0;
  public skorTertinggi: number = 0;

  constructor() {}

  // reset game
  public reset() {
    this.score = 0;
    this.nyawa = 3;
    this.jawabanBenar = 0;
    this.jawabanSalah = 0;
  }

  // update highscore (tanpa localStorage)
  public updateHighScore() {
    if (this.score > this.skorTertinggi) {
      this.skorTertinggi = this.score;
    }
  }

  // dummy soal (opsional, kamu sudah pakai JSON jadi ini bisa dihapus)
  getSoalByKategori(kategori: string) {
    const dataSoal = [
      {
        id: 1,
        kategori: 'Hewan',
        gambar: 'assets/img/dog.png',
        jawaban: 'Anjing',
        pilihan: ['Kucing', 'Anjing', 'Ayam', 'Bebek']
      }
    ];

    const filtered = dataSoal.filter(s => 
      s.kategori.toLowerCase() === kategori.toLowerCase()
    );

    return of(filtered);
  }

  playSfx(type: 'correct' | 'wrong') {
  const audio = new Audio();

  if (type === 'correct') {
    audio.src = 'assets/audio/sfx/correct.mp3';
  }

  if (type === 'wrong') {
    audio.src = 'assets/audio/sfx/wrong.mp3';
  }

  audio.play();
}
}