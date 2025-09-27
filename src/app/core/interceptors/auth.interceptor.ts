import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "@core/services/auth.service";
import { catchError, Observable, throwError } from "rxjs";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService, private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    const token = this.authService.getToken(); // Obtiene el token del AuthService

    let authReq = req;
    if (token) {
      authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` } // Agrega el token a la petición
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          console.log("Unauthorized");

          // El token ha expirado o es inválido
          // this.authService.removeToken();
          // this.router.navigate(['/login'], { queryParams: { sesionExpired: true } });
          this.authService.logout();
        }
        return throwError(() => error);
      })
    );

    // return next.handle(req);
  }
}
