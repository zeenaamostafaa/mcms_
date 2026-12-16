import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html'
})
export class Register {
  name = ''; email = ''; password = ''; phone = ''; role = 'student'; adminToken = '';

  constructor(private auth: AuthService, private router: Router, private alertService: AlertService) {}

  onSubmit() {
    this.auth.register({
      name: this.name, email: this.email, password: this.password,
      phone: this.phone, role: this.role, adminToken: this.adminToken
    }).subscribe({
      next: (data) => {
        this.auth.saveSession(data.token, data.data.user);
        this.alertService.success('Account created!');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.alertService.error(err.error?.message || 'Something went wrong.');
      }
    });
  }
}