import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
  encapsulation: ViewEncapsulation.None

})
export class AuthComponent {

  sessionExpired = false;

  title = '';
  message = '';
  linkText = '';
  linkTo = '';

  constructor(private router: Router, private route: ActivatedRoute) {
  }

  ngOnInit() {
    // ✅ Cargar datos al iniciar
    this.loadRouteData(this.route);

    // ✅ Cargar datos en cada cambio de ruta
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(() => this.route)
      )
      .subscribe(route => {
        this.loadRouteData(route);
      });

    this.route.queryParams.subscribe(params => {
      this.sessionExpired = params['sesionExpired'] === 'true';
    });
  }

  private loadRouteData(route: ActivatedRoute) {
    let child = route;
    while (child.firstChild) {
      child = child.firstChild;
    }

    const data = child.snapshot.data || {};

    this.title = data['title'] || '';
    this.message = data['message'] || '';
    this.linkText = data['linkText'] || '';
    this.linkTo = data['linkTo'] || '';
  }

}
