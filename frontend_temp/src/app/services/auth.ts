import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/api/';

  constructor(private http: HttpClient) {}

register(user: { username: string; email: string; password: string }): Observable<any> {
  return this.http.post(this.apiUrl + 'accounts/register/', user);
}

  login(username: string, password: string): Observable<any> {
    return this.http.post('http://127.0.0.1:8000/api/accounts/login_user/',
    { username, password }).pipe(
      tap((response: any) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getProfile(): Observable<any> {
    return this.http.get(this.apiUrl + 'accounts/profile/', {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
  });
}


// auth.service.ts
addFriend(friendUsername: string): Observable<any> {
  return this.http.post(`${this.apiUrl}accounts/add_friend/`, 
    { username: friendUsername }, 
    { headers: { Authorization: `Token ${localStorage.getItem('token')}` } }
  );
}

removeFriend(friendUsername: string): Observable<any> {
  return this.http.post(`${this.apiUrl}accounts/remove_friend/`, 
    { username: friendUsername }, 
    { headers: { Authorization: `Token ${localStorage.getItem('token')}` } }
  );
}

getCounselorDashboard() {
  return this.http.get(
    this.apiUrl + "accounts/counselor/dashboard/",
    { headers: { Authorization: `Token ${localStorage.getItem('token')}` } }
  );
}

connectToCounselor() {
  return this.http.post(
    this.apiUrl + "accounts/connect_counselor/",
    {},
    { headers: { Authorization: `Token ${localStorage.getItem('token')}` } }
  );
}



}
