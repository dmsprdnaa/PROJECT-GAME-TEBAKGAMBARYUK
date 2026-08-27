import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: false // Sesuai permintaan: menggunakan NgModule
})
export class SplashPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    // Simulasi loading selama 3 detik lalu pindah ke halaman home/mode
    setTimeout(() => {
      this.router.navigate(['/home']);
    }, 3000);
  }

}