import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { EnrollmentService } from '../../services/enrollment.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './payment-success.html'
})
export class PaymentSuccess implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private enrollmentService: EnrollmentService,
    private alertService: AlertService
  ) {}

  ngOnInit() {
    const courseId = this.route.snapshot.queryParamMap.get('courseId') || '';
    this.enrollmentService.enroll(courseId).subscribe({
      next: () => {
        this.alertService.success("You're enrolled!");
        setTimeout(() => this.router.navigate(['/my-enrollments']), 1500);
      },
      error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
    });
  }
}