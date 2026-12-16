import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

const API = 'http://localhost:5000/api/v1/courses';

@Injectable({ providedIn: 'root' })
export class CourseService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  getAll() { return this.http.get<any>(API); }
  getOne(id: string) { return this.http.get<any>(`${API}/${id}`); }
  getMyCourses() { return this.http.get<any>(`${API}/my-courses` ); }
  create(formData: FormData) { return this.http.post<any>(API, formData); }
  update(id: string, formData: FormData) { return this.http.patch<any>(`${API}/${id}`, formData ); }
  delete(id: string) { return this.http.delete<any>(`${API}/${id}`,); }
}