import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AudioService } from '../services/audio.service';

@Component({
  selector: 'app-game',
  templateUrl: './game.page.html',
  styleUrls: ['./game.page.scss'],
  standalone: false
})
export class GamePage {

  // =========================
  // STATE GAME
  // =========================
  mode: string = 'Quiz';
  kategori: string = 'Benda';

  score: number = 0;
  lives: number = 3;
  indexSoal: number = 0;

  correctCount: number = 0;
  wrongCount: number = 0;

  soalList: any[] = [];
  currentSoal: any;

  loading: boolean = true;

  // =========================
  // MODE QUIZ
  // =========================
  selectedJawaban: string = '';

  // =========================
  // MODE SUSUN HURUF
  // =========================
  userJawaban: string[] = [];
  hurufAcak: { val: string; used: boolean; id: number }[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    public audio: AudioService
  ) {}

  // =========================
  // INIT — Gunakan ionViewWillEnter agar params selalu fresh
  // (ngOnInit hanya dipanggil 1x karena Ionic cache halaman)
  // =========================
  ionViewWillEnter() {
    const params = this.route.snapshot.queryParams;

    // 1. Reset state agar tidak membawa data dari game sebelumnya
    this.indexSoal = 0;
    this.score = 0;
    this.lives = 3;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.userJawaban = [];
    this.soalList = []; // 🔥 Reset soal agar tidak campur kategori
    this.loading = true;

    this.mode = params['mode'] || 'Quiz';
    this.kategori = (params['kategori'] || 'Benda').trim();

    this.loadData();
  }

  // =========================
  // LOAD DATA
  // =========================
  loadData() {
    this.loading = true;

    this.http.get('assets/data/soal.json').subscribe({
      next: (res: any) => {
        const semua = res?.soal || [];

        this.soalList = semua.filter((s: any) =>
          s.kategori?.toLowerCase().trim() === this.kategori.toLowerCase().trim()
        );

        // 🔥 2. Acak soal agar tidak bosan dan mencegah bug urutan
        this.soalList = this.soalList.sort(() => Math.random() - 0.5);

        if (this.soalList.length > 0) {
          this.loadSoal();
        } else {
          console.warn('Tidak ada soal di kategori:', this.kategori);
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Gagal load soal:', err);
        this.loading = false;
      }
    });
  }

  // =========================
  // LOAD SOAL
  // =========================
  loadSoal() {
    if (!this.soalList.length) return;

    this.currentSoal = this.soalList[this.indexSoal];
    this.selectedJawaban = '';

    // 🔥 3. Acak pilihan jawaban jika mode Quiz
    if (this.mode === 'Quiz' && this.currentSoal?.pilihan) {
      this.currentSoal.pilihanRandom = [...this.currentSoal.pilihan].sort(() => Math.random() - 0.5);
    }

    if (this.mode === 'Susun Huruf') {
      this.prepareHuruf();
    }
  }

  // =========================
  // QUIZ MODE
  // =========================
  pilihJawaban(jawaban: string) {
    this.selectedJawaban = jawaban;
    // 🔥 Hanya mainkan suara nama jawaban yang dipilih (tanpa playClick
    // agar tidak konflik audio di mobile — 2 Audio bersamaan bisa saling cancel)
    this.audio.playVoice(this.kategori, jawaban);
  }

  submitJawaban() {
    if (!this.selectedJawaban) return;

    if (this.selectedJawaban === this.currentSoal.jawaban) {
      this.score += 20;
      this.correctCount++;
      this.audio.playSfx('correct');
    } else {
      this.wrongCount++;
      this.lives = Math.max(0, this.lives - 1);
      this.audio.playSfx('wrong');
    }

    this.nextSoal();
  }

  // =========================
  // SUSUN HURUF MODE
  // =========================
  prepareHuruf() {
    this.userJawaban = [];

    const word = this.currentSoal.jawaban
      .toUpperCase()
      .replace(/\s/g, '');

    this.hurufAcak = word
      .split('')
      .map((h: string, i: number) => ({
        val: h,
        used: false,
        id: i
      }))
      .sort(() => Math.random() - 0.5);
  }

  pilihHuruf(index: number) {
    const huruf = this.hurufAcak[index];

    if (!huruf.used) {
      this.userJawaban.push(huruf.val);
      huruf.used = true;
      this.audio.playClick();
      this.audio.playLetter(huruf.val);
    }
  }

  hapusHuruf(index: number) {
    const char = this.userJawaban[index];

    const target = this.hurufAcak.find(h => h.val === char && h.used);
    if (target) target.used = false;

    this.userJawaban.splice(index, 1);
    this.audio.playClick();
  }

  cekJawabanHuruf() {
    const jawabanUser = this.userJawaban.join('').toUpperCase();
    const jawabanBenar = this.currentSoal.jawaban
      .toUpperCase()
      .replace(/\s/g, '');

    if (jawabanUser === jawabanBenar) {
      this.score += 20;
      this.correctCount++;
      this.audio.playSfx('correct');
      this.nextSoal();
    } else {
      this.wrongCount++;
      this.audio.playSfx('wrong');
      this.lives = Math.max(0, this.lives - 1);
      this.resetHuruf();

      if (this.lives <= 0) {
        this.nextSoal();
      }
    }
  }

  resetHuruf() {
    this.prepareHuruf();
  }

  // =========================
  // NAVIGASI GAME
  // =========================
  nextSoal() {
    this.audio.playClick();
    this.indexSoal++;

    if (this.indexSoal < this.soalList.length && this.lives > 0) {
      this.loadSoal();
    } else {
      this.finishGame();
    }
  }

  prevSoal() {
    this.audio.playClick();
    if (this.indexSoal > 0) {
      this.indexSoal--;
      this.loadSoal();
    }
  }

  finishGame() {
    this.router.navigate(['/result'], {
      queryParams: {
        score: this.score,
        benar: this.correctCount,
        salah: this.wrongCount,
        kategori: this.kategori,
        mode: this.mode,
        status: this.lives <= 0 ? 'gameover' : 'finish'
      }
    });
  }

  backToMenu() {
    this.audio.playClick();
    // 🔥 Kirim kategori kembali agar mode page tidak default ke 'Hewan'
    this.router.navigate(['/mode'], {
      queryParams: { kategori: this.kategori }
    });
  }

  goToRanking() {
    this.audio.playClick();
    this.router.navigate(['/ranking']);
  }

  // =========================
  // UTIL
  // =========================
  getSlotKosong() {
    const total =
      this.currentSoal?.jawaban?.replace(/\s/g, '').length || 0;

    return new Array(
      Math.max(0, total - this.userJawaban.length)
    );
  }

  getWarna(index: number) {
    const warna = ['#FF9F43', '#FF6B6B', '#4834D4', '#6AB04C', '#F0932B'];
    return warna[index % warna.length];
  }

  // =========================
  // AUDIO / TTS
  // =========================
  playAudioSoal() {
    if (this.currentSoal) {
      this.audio.playVoice(this.kategori, this.currentSoal.jawaban);
    }
  }

}