import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router, private alertService: AlertService) {}

  onSubmit() {
    this.auth.login(this.email, this.password).subscribe({
      next: (data) => {
        this.auth.saveSession(data.token, data.data.user);
        this.alertService.success('Login successful!');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.alertService.error(err.error?.message || 'Something went wrong.');
      }
    });
  }
}