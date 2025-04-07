import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'Ocurrió un error desconocido';

        if (error.status === 0) {
          // Error cuando el backend está caído o no hay conexión
          errorMessage = 'No se pudo conectar con el servidor. Verifica tu conexión a internet.';
        } else if (error.status === 400) {
          // Errores de validación u otros errores de solicitud
          errorMessage = error.error?.error || 'Solicitud incorrecta.';
        } else if (error.status === 401) {
          // No autorizado
          errorMessage = error.error?.error || 'No tienes autorización para esta acción.';
        } else if (error.status === 403) {
          // Acceso prohibido
          errorMessage = 'No tienes permisos para acceder a este recurso.';
        } else if (error.status === 404) {
          // No encontrado
          errorMessage = 'El recurso solicitado no existe.';
        } else if (error.status === 500) {
          // Error interno del servidor
          errorMessage = 'Ocurrió un error en el servidor. Intenta de nuevo más tarde.';
        } else {
          // Otros errores desconocidos
          errorMessage = error.error?.error || error.message || 'Error desconocido.';
        }

        console.error(`Error HTTP ${error.status}: ${errorMessage}`);
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}
