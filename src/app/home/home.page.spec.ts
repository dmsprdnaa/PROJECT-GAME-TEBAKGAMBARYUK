import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular'; // 1. Import the module

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true, // Ensure this is true
  imports: [IonicModule] // 2. Add IonicModule to the imports array
})
export class HomePage {
  constructor() {}

  goToKategori() {
    // your navigation logic
  }
}