import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "@core/services/auth.service";


export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    // authService.fetchUserInfo();
    return true; // Usuario autenticado, permite el acceso
  } else {
    router.navigate(['/login']); // Redirige a login si no está autenticado
    return false;
  }
};
