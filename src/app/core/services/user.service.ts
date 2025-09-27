import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = environment.API_URL;
  private _profile = new BehaviorSubject<any>(null);
  private profile$ = this._profile.asObservable();

  constructor(private http: HttpClient) { }

  getProfile(username: string) {
    return this.http.get<{ data: any }>(`${this.apiUrl}/api/users/${username}`).subscribe(
      profile => this._profile.next(profile.data)
    );
  }

  getUserArticles(username: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/users/${username}/articles`);
  }

  getUserFollowers(username: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/users/${username}/followers`);
  }

  getUserFollowing(username: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/users/${username}/following`);
  }

  followUser(username: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/users/${username}/follow`, {});
  }

  unFollowUser(username: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/api/users/${username}/unfollow`);
  }

  get profile(): any {
    return this._profile.value;
  }

  clearProfile(): void {
    this._profile.next(null);
  }

}
