import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  isMenuOpen = false;
  isLoggedIn = false;
  isloginUser = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.checkUserLogin();

    // Re-check login every route change
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkUserLogin();
      }
    });
  }

  checkUserLogin() {
    const userData = sessionStorage.getItem('user');

    if (userData) {
      const user = JSON.parse(userData);
      this.isLoggedIn = true;
      this.isloginUser = user.username;
    } else {
      this.isLoggedIn = false;
      this.isloginUser = '';
    }
  }

  handleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : 'auto';
  }

  logout() {
    sessionStorage.clear();
    this.isLoggedIn = false;
    this.isloginUser = '';
    this.router.navigateByUrl('/');
  }
}
