import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../models/user';

const API = 'http://localhost:5000/api/v1';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient, private router: Router) {}

  register(data: any) {
    return this.http.post<any>(`${API}/auth/register`, data);
  }

  login(email: string, password: string) {
    return this.http.post<any>(`${API}/auth/login`, { email, password });
  }

  getMe() {
    return this.http.get<any>(`${API}/auth/me`, { headers: this.authHeader() });
  }

  saveSession(token: string, user: User) {
    sessionStorage.setItem('token', token);
    sessionStorage.setItem('user', JSON.stringify(user));
  }

  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  getUser(): User | null {
    const raw = sessionStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  authHeader() {
    return { Authorization: `Bearer ${this.getToken()}` };
  }
}