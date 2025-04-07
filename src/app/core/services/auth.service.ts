import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { environment } from '@environments/environment';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'auth-token';

  private apiUrl = environment.API_URL;

  private userSubject = new BehaviorSubject<any>(null);
  public user$ = this.userSubject.asObservable();


  constructor(private http: HttpClient) {
  }

  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, userData);
  }

  login(credentials: {email: string, password: string}) {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response: any) => {
        localStorage.setItem(this.tokenKey, response.token);
        this.fetchUserInfo();
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey); // Elimina el token
    this.userSubject.next(null); // Cambia el estado a "logged out"
    window.location.href = '/';
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey); // Obtiene el token
  }

  getUserInfo() {
    return this.userSubject.value;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if(!token) return false;

    try {
      const decodedToken: any = jwtDecode(token);
      return decodedToken.exp * 1000 > Date.now(); // Verifica si el token ha expirado
    } catch (error) {
      return false;
    }
  }

  fetchUserInfo() {

    this.http.get(`${this.apiUrl}/user/me`).subscribe(
      {
        next: (response: any) => {
          this.userSubject.next(response.user_data);
          console.log(this.getUserInfo());

        },
        error: (error) => {
          // console.log("Error", error);

          this.userSubject.next(null);
          // this.logout();
        }
      }
    );
  }
}


