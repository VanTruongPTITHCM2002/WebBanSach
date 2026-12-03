import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject, catchError, map, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private static readonly API_URL = 'http://localhost:5000/api/v1/auth';
  private authState = new BehaviorSubject<boolean>(this.hasAuthFlag());

  constructor(
    private cookieService: CookieService,
    private http: HttpClient,
  ) {
    this.authState.next(this.hasAuthFlag());
  }

  private hasAuthFlag(): boolean {
    return (
      typeof localStorage !== 'undefined' &&
      localStorage.getItem('isAuthenticated') === 'true'
    );
  }

  // Observable để các component subscribe
  get isAuthenticated$(): Observable<boolean> {
    return this.authState.asObservable();
  }

  // getter thuần cho ngIf dùng
  get isAuthenticated(): boolean {
    return this.authState.value;
  }

  checkAuthStatus(): Observable<boolean> {
    return this.http
      .get<{ authenticated: boolean; username?: string }>(
        `${AuthService.API_URL}/status`,
        { withCredentials: true },
      )
      .pipe(
        map((response) => {
          if (typeof localStorage !== 'undefined' && response.username) {
            localStorage.setItem('username', response.username);
          }
          return !!response.authenticated;
        }),
        tap((isAuthenticated) => {
          if (isAuthenticated && typeof localStorage !== 'undefined') {
            localStorage.setItem('isAuthenticated', 'true');
          }
          this.authState.next(isAuthenticated);
        }),
        catchError(() => {
          this.authState.next(false);
          return of(false);
        }),
      );
  }

  setAuthenticated(username?: string) {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('isAuthenticated', 'true');
      if (username) {
        localStorage.setItem('username', username);
      }
    }
    this.authState.next(true);
  }

  login(token: string, username: string) {
    this.cookieService.set('token', token, {
      expires: 7,
      path: '/',
      secure: false,
      sameSite: 'Lax',
    });
    this.setAuthenticated(username);
  }

  logout() {
    this.cookieService.delete('token', '/');
    this.cookieService.delete('username', '/');
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('username');
    }
    this.authState.next(false);
  }

  getUsername(): string {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem('username') ?? '';
    }
    return '';
  }

  getToken(): string {
    return this.cookieService.get('token');
  }
}
