import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-kategori',
  templateUrl: './kategori.page.html',
  styleUrls: ['./kategori.page.scss'],
  standalone: false
})
export class KategoriPage {

  constructor(public router: Router) {}

  selectCategory(kat: string) {
    // Navigasi ke halaman mode untuk pilih Quiz/Susun/Belajar
    this.router.navigate(['/mode'], { 
      queryParams: { kategori: kat } 
    });
  }
}