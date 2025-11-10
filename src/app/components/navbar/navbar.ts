import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  isMenuOpen = false;
constructor(private router: Router) {
   
}
ngOnInit() {


}

  goToHome() {
    this.router.navigate(['/']);  // ✅ this changes the route
  }

  goToUpload() {
    this.router.navigate(['/upload']);  // ✅ this changes the route
  }

    goToVideo() {
    this.router.navigate(['/video']);  // ✅ this changes the route
  }
}
