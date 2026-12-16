import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User } from '../models/user';
import { AlertService } from '../services/alert.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html'
})
export class Navbar {
  user: User | null = null;

  constructor(private auth: AuthService, private alertService: AlertService) {
    this.user = this.auth.getUser();
  }

 async logout() {
  const confirmed = await this.alertService.confirm('You will be logged out.', 'Yes, logout', '#0e1442');
  if (!confirmed) return;
  this.auth.logout();
}

  isStaff(): boolean {
    return !!this.user && ['instructor', 'admin', 'teacher assistant'].includes(this.user.role);
  }
  isStudent(): boolean { return this.user?.role === 'student'; }
  isAdmin(): boolean { return this.user?.role === 'admin'; }
}