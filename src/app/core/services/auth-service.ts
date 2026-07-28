import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/auth`;

  register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/`, user);
  }

  login(credentials: any): Observable<string> {
    return this.http.post(`${this.baseUrl}/login`, credentials, { responseType: 'text' }).pipe(
      tap(token => {
        localStorage.setItem('token', token);
        this.decodeAndSaveUser(token);
      })
    );
  }

  private decodeAndSaveUser(token: string) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      localStorage.setItem('role', payload.Role || 'USER'); 
      localStorage.setItem('username', payload.sub);
      localStorage.setItem('user-id',payload.Id);
    } catch (e) {
      console.error('Error parsing security token context structure.', e);
    }
  }

  getUserId():number
  {
    return Number(localStorage.getItem('user-id')||null)
  }
  
  getRole(): string {
    return localStorage.getItem('role') || '';
  }

  getUsername(): string {
    return localStorage.getItem('username') || '';
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }
}
