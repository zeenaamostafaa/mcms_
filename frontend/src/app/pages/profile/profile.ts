import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../components/navbar';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './profile.html'
})
export class Profile implements OnInit {
  profileUser: any = null;
  editName = '';
  editPhone = '';
  editFile: File | null = null;
  editMessage = '';
  
  constructor(private auth: AuthService, private cdr: ChangeDetectorRef, private alertService: AlertService) {}

  ngOnInit() {
    this.auth.getMe().subscribe({
      next: (data) => {
        this.profileUser = data.data.user;
        this.editName = this.profileUser.name;
        this.editPhone = this.profileUser.phone || '';
        this.cdr.detectChanges();
      }
    });
  }

  initials(): string {
    if (!this.profileUser) return '';
    return this.profileUser.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  }

  avatarUrl() {
    return this.profileUser?.profileImage && this.profileUser.profileImage !== 'default-user.jpg'
      ? `http://localhost:5000/uploads/${this.profileUser.profileImage}` : null;
  }

  onFileSelected(event: any) { this.editFile = event.target.files[0]; }

saveChanges() {
  const formData = new FormData();
  formData.append('name', this.editName);
  formData.append('phone', this.editPhone);
  if (this.editFile) formData.append('profileImage', this.editFile);

  fetch('http://localhost:5000/api/v1/auth/update-me', {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${this.auth.getToken()}` },
    body: formData
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status === 'success') {
        sessionStorage.setItem('user', JSON.stringify(data.data.user));
        this.alertService.success('Profile updated!');
        setTimeout(() => window.location.reload(), 1200);
      } else {
        this.alertService.error(data.message);
      }
    })
    .catch(() => this.alertService.error('Something went wrong.'));
} }