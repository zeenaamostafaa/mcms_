import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

const API = 'http://localhost:5000/api/v1/enrollments';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  enroll(courseId: string) { return this.http.post<any>(API, { courseId }); }
  getMyEnrollments() { return this.http.get<any>(`${API}/my-enrollments`); }
  updateProgress(id: string, progress: number) { return this.http.patch<any>(`${API}/${id}`, { progress }); }
  unenroll(id: string) { return this.http.delete<any>(`${API}/${id}`); }
}