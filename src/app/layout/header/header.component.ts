import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
  isMenuOpen = false;
  isAuthRoute = false;

  user: any = null;

  constructor(private authService: AuthService, private router: Router) {
    this.router.events.subscribe(() => {
      this.isAuthRoute = this.router.url.startsWith('/auth');
    });
  }

  ngOnInit(): void {
    this.authService.user$.subscribe(
      user => {
        this.user = user;
      }
    )

  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.authService.logout();
  }
}


// styles:

// .navbar {
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background: #333;
//   padding: 10px 20px;
//   color: white;
//   position: relative;
// }

// /* Logo */
// .navbar-brand {
//   display: flex;
//   align-items: center;
//   font-size: 1.5rem;
//   font-weight: bold;
// }

// .navbar-brand img {
//   margin-right: 10px;
// }

// /* Botón de menú (para móviles) */
// .navbar-toggler {
//   display: none;
//   font-size: 24px;
//   background: none;
//   border: none;
//   color: white;
//   cursor: pointer;
// }

// /* Menú principal */
// .navbar-collapse {
//   display: flex;
//   align-items: center;
//   transition: max-height 0.3s ease-in-out;
// }

// .navbar-nav {
//   display: flex;
//   list-style: none;
// }

// .nav-item {
//   margin: 0 15px;
// }

// .nav-item a {
//   text-decoration: none;
//   color: white;
//   font-size: 1rem;
//   padding: 10px;
//   transition: 0.3s;
// }

// .nav-item a:hover {
//   background: #555;
//   border-radius: 5px;
// }

// /* Botones de autenticación */
// .nav-auth-btns {
//   display: flex;
//   gap: 10px;
// }

// .btn-login, .btn-register {
//   text-decoration: none;
//   padding: 8px 15px;
//   border-radius: 5px;
//   transition: 0.3s;
// }

// .btn-login {
//   background: transparent;
//   color: white;
//   border: 1px solid white;
// }

// .btn-register {
//   background: #f39c12;
//   color: white;
// }

// .btn-login:hover {
//   background: white;
//   color: #333;
// }

// .btn-register:hover {
//   background: #e67e22;
// }

// /* 📱 Responsivo para móviles */
// @media (max-width: 768px) {
//   .navbar-toggler {
//     display: block;
//     font-size: 28px;
//   }

//   .navbar-collapse {
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     position: absolute;
//     top: 60px;
//     left: 0;
//     width: 100%;
//     background: #333;
//     max-height: 0;
//     overflow: hidden;
//     transition: max-height 0.3s ease-in-out;
//   }

//   .navbar-collapse.active {
//     max-height: 300px;
//     padding: 10px 0;
//   }

//   .navbar-nav {
//     flex-direction: column;
//     width: 100%;
//     text-align: center;
//   }

//   .nav-item {
//     padding: 10px 0;
//   }

//   .nav-auth-btns {
//     width: 100%;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     margin-top: 10px;
//   }
// }

