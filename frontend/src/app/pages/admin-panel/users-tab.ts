import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-users-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-tab.html'
})
export class UsersTab implements OnInit {
  users: any[] = [];

  constructor(private adminService: AdminService, private alertService: AlertService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadUsers(); }

  loadUsers() {
    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data.data.users;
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
}