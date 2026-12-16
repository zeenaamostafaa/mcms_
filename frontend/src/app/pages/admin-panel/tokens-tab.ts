import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-tokens-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tokens-tab.html'
})
export class TokensTab implements OnInit {
  tokens: any[] = [];
  generatedToken = '';
  showGeneratedToken = false;

  constructor(private adminService: AdminService, private alertService: AlertService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadTokens(); }

  loadTokens() {
    this.adminService.getAllTokens().subscribe({
      next: (data) => {
        this.tokens = data.data.tokens;
        this.cdr.detectChanges();
      }
    });
  }

  generateToken() {
    this.adminService.generateToken().subscribe({
      next: (data) => {
        this.generatedToken = data.data.token;
        this.showGeneratedToken = true;
        this.loadTokens();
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
  }
}