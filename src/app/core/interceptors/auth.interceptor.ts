import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AuthService } from "@core/services/auth.service";
import { Observable } from "rxjs";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    const token = this.authService.getToken(); // Obtiene el token del AuthService

    if (token) {
      const cloned = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` } // Agrega el token a la petición
      });

      return next.handle(cloned);
    }

    return next.handle(req);
  }
}
