import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import registerRequest from '../app/request/registerRequest';

const getStoredAuth = (): boolean =>
  typeof localStorage !== 'undefined' &&
  localStorage.getItem('isAuthenticated') === 'true';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  http = inject(HttpClient);
  static API_URL = 'http://localhost:5000/api/v1/auth';
 isAuthenticated = signal<boolean>(getStoredAuth());

  login(username?: string, password?: string) {
    return this.http.post<any>(
      `${AuthService.API_URL}/login`,
      { username, password },
      { withCredentials: true },
    );
  }

  setAutheticate() {
     this.isAuthenticated.set(true);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('isAuthenticated', 'true');
    }
  }

  logout() {
    this.isAuthenticated.set(false);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('isAuthenticated');
    }
  }

  signup(formData:registerRequest): Observable<any> {
        return this.http.post<any>(
          `${AuthService.API_URL}/signup`,
          formData,
          { withCredentials: true },
        );
    }
}
