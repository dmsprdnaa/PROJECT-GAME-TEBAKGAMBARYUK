import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-mode',
  templateUrl: './mode.page.html',
  styleUrls: ['./mode.page.scss'],
  standalone: false
})
export class ModePage {
  selectedMode: string = 'Quiz'; // Default seleksi
  kategori: string = '';

  constructor(private route: ActivatedRoute, public router: Router) {}

  // 🔥 Gunakan ionViewWillEnter agar params selalu fresh
  // (ngOnInit hanya dipanggil 1x karena Ionic cache halaman)
  ionViewWillEnter() {
    const params = this.route.snapshot.queryParams;
    this.kategori = (params['kategori'] || 'Hewan').trim();
    this.selectedMode = params['mode'] || 'Quiz';
  }

  selectMode(mode: string) {
    this.selectedMode = mode;
  }

  goToGame() {
    // Kirim mode dan kategori ke folder game
    this.router.navigate(['/game'], {
      queryParams: { 
        mode: this.selectedMode,
        kategori: this.kategori 
      }
    });
  }
}