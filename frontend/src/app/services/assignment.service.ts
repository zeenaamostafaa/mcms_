import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

const API = 'http://localhost:5000/api/v1/assignments';

@Injectable({ providedIn: 'root' })
export class AssignmentService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  submit(formData: FormData) { return this.http.post<any>(API, formData ); }
  getMySubmissions() { return this.http.get<any>(`${API}/my-submissions`); }
  getForCourse(courseId: string) { return this.http.get<any>(`${API}/course/${courseId}`); }
  grade(id: string, grade: number, feedback: string) { return this.http.patch<any>(`${API}/${id}/grade`, { grade, feedback }); }
}