import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar';
import { AdminService } from '../../services/admin.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './admin-panel.html'
})
export class AdminPanel implements OnInit {
  users: any[] = [];
  tokens: any[] = [];
  generatedToken = '';
  showGeneratedToken = false;

constructor(private adminService: AdminService, private cdr: ChangeDetectorRef, private alertService: AlertService) {}

  ngOnInit() {
    this.loadUsers();
    this.loadTokens();
  }

  loadUsers() {
    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data.data.users;
        this.cdr.detectChanges();
      }
    });
  }

  loadTokens() {
    this.adminService.getAllTokens().subscribe({
      next: (data) => {
        this.tokens = data.data.tokens;
        this.cdr.detectChanges();
      }
    });
  }

 changeRole(id: string, event: any) {
  this.adminService.updateUserRole(id, event.target.value).subscribe({
    next: () => this.alertService.success('Role updated!'),
    error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
  });
}

async deleteUser(id: string) {
  const confirmed = await this.alertService.confirm('This user will be permanently deleted.');
  if (!confirmed) return;
  this.adminService.deleteUser(id).subscribe({
    next: () => {
      this.loadUsers();
      this.alertService.success('User deleted.');
    },
    error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
  });
}
  generateToken() {
    this.adminService.generateToken().subscribe({
      next: (data) => {
        this.generatedToken = data.data.token;
        this.showGeneratedToken = true;
        this.loadTokens();
        this.cdr.detectChanges();
      }
    });
  }

 async deleteToken(id: string) {
  const confirmed = await this.alertService.confirm('This token will be permanently deleted.');
  if (!confirmed) return;
  this.adminService.deleteToken(id).subscribe({
    next: () => {
      this.loadTokens();
      this.alertService.success('Token deleted.');
    },
    error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
  });
}};