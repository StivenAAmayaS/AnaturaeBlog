import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { environment } from '@environments/environment';
import { jwtDecode } from 'jwt-decode';

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  fullname: string;
}

export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface LoginResponse {
  data: {
    user: {
      id: number;
      username: string;
      fullname?: string;
      avatarUrl?: string;
    },
    token: string;
  },
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.API_URL;

  private tokenKey = environment.AUTH_TOKEN;
  private userKey = environment.AUTH_USER;


  private userSubject = new BehaviorSubject<any>(null);
  public user$ = this.userSubject.asObservable();


  constructor(private http: HttpClient) {
    this.loadStoredUser();
  }

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/auth/register`, data);
  }

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/api/auth/login`, data).pipe(
      tap((response: any) => {
        localStorage.setItem(this.tokenKey, response.data.token);
        localStorage.setItem(this.userKey, JSON.stringify(response.data.user));
        this.userSubject.next(response.data.user);
        console.log(this.userSubject.value);

      })
    );
  }

  forgotPassword(email: string, url_reset_password: string) {
    // const params = new HttpParams().set('email', email);
    return this.http.post<{ message: string, success: boolean }>(`${this.apiUrl}/api/auth/forgot-password`, {email, url_reset_password});
  }

  resetPassword(token: string, new_password: string) {
    return this.http.post<{ message: string, success: boolean }>(`${this.apiUrl}/api/auth/reset-password`, { token, new_password });
  }

  logout() {
    this.removeToken();
    this.removeStoredUser(); // Elimina el usuario almacenado
    this.userSubject.next(null); // Cambia el estado a "logged out"
    window.location.href = '/';
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey); // Obtiene el token
  }

  getUserInfo() {
    console.log(this.userSubject.value);

    return this.userSubject.value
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

  private loadStoredUser() {

    const userJson = localStorage.getItem(this.userKey);

    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.userSubject.next(user); // Actualiza el BehaviorSubject con el usuario almacenado
      } catch {
        this.removeStoredUser(); // Si hay un error al parsear, elimina el usuario almacenado
      }
    }
  }

  removeStoredUser() {
    localStorage.removeItem(this.userKey);

  }

  removeToken() {
    localStorage.removeItem(this.tokenKey);
  }
}


