import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { UserService } from '@core/services/user.service';
import Headroom from 'headroom.js';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, AfterViewInit {
  @ViewChild('navbar', { static: false }) navbarRef!: ElementRef;

  isMenuOpen = false;
  isAuthRoute = false;

  defaultAvatar = "assets/default-avatar.svg";

  user: any = null;

  constructor(private authService: AuthService, public userService: UserService, private router: Router) {
    this.router.events.subscribe(() => {
      this.isAuthRoute = this.router.url.startsWith('/auth');
    });

  }

  ngOnInit(): void {
    this.user = this.authService.getUserInfo();
  }


  ngAfterViewInit(): void {

    if (this.user && this.navbarRef) {
       const headroom = new Headroom(this.navbarRef.nativeElement, {
        offset: 100,
        tolerance: {
          up: 5,
          down: 10
        },
        classes: {
          initial: 'headroom',
          pinned: 'headroom--pinned',
          unpinned: 'headroom--unpinned',
          top: 'headroom--top',
          notTop: 'headroom--not-top',
          bottom: 'headroom--bottom',
          notBottom: 'headroom--not-bottom',
        }
      });
      headroom.init();
    }

  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.authService.logout();
  }

}
