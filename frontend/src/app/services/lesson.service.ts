import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

const API = 'http://localhost:5000/api/v1';

@Injectable({ providedIn: 'root' })
export class LessonService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  getForCourse(courseId: string) { return this.http.get<any>(`${API}/courses/${courseId}/lessons`); }
  getOne(id: string) { return this.http.get<any>(`${API}/lessons/${id}`); }
  getMyLessons() { return this.http.get<any>(`${API}/lessons/my-lessons`); }
  create(courseId: string, formData: FormData) { return this.http.post<any>(`${API}/courses/${courseId}/lessons`, formData ); }
  update(id: string, body: any) { return this.http.patch<any>(`${API}/lessons/${id}`, body ); }
  delete(id: string) { return this.http.delete<any>(`${API}/lessons/${id}`); }
}