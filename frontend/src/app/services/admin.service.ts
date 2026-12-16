import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

const API = 'http://localhost:5000/api/v1';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  getAllUsers() { return this.http.get<any>(`${API}/admin/users`); }
  updateUserRole(id: string, role: string) { return this.http.patch<any>(`${API}/admin/users/${id}`, { role }); }
  deleteUser(id: string) { return this.http.delete<any>(`${API}/admin/users/${id}`); }
  generateToken() { return this.http.post<any>(`${API}/admin-tokens`, {}); }
  getAllTokens() { return this.http.get<any>(`${API}/admin-tokens`); }
  deleteToken(id: string) { return this.http.delete<any>(`${API}/admin-tokens/${id}`); }
}