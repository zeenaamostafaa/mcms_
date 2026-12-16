import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

const API = 'http://localhost:5000/api/v1/payments';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  createCheckoutSession(courseId: string) {
    return this.http.post<any>(`${API}/create-checkout-session`, { courseId });
  }
}