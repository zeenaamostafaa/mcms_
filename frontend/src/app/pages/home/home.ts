import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { CourseService } from '../../services/course.service';
import { PaymentService } from '../../services/payment.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { AuthService } from '../../services/auth.service';
import { Course } from '../../models/course';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './home.html'
})
export class Home implements OnInit {
  courses: Course[] = [];
  enrolledCourseIds: string[] = [];
  user: any = null;
  loading = true;

  constructor(
    private courseService: CourseService,
    private paymentService: PaymentService,
    private enrollmentService: EnrollmentService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.user = this.auth.getUser();
  }

  ngOnInit() {
    this.courseService.getAll().subscribe({
      next: (data) => {
        this.courses = data.data.courses;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });

    if (this.user?.role === 'student') {
      this.enrollmentService.getMyEnrollments().subscribe({
        next: (data) => {
          this.enrolledCourseIds = (data.data.enrollments || []).map((e: any) => e.course._id);
          this.cdr.detectChanges();
        }
      });
    }
  }

  isEnrolled(courseId: string): boolean {
    return this.enrolledCourseIds.includes(courseId);
  }

  goToDetails(id: string) {
    this.router.navigate(['/course', id]);
  }

  enroll(courseId: string, event: Event) {
    event.stopPropagation();
    this.paymentService.createCheckoutSession(courseId).subscribe({
      next: (data) => (window.location.href = data.url),
      error: (err) => alert(err.error?.message || 'Something went wrong.')
    });
  }

  imageUrl(course: Course) {
    return course.thumbnail && course.thumbnail !== 'default-course.jpg'
      ? `http://localhost:5000/uploads/${course.thumbnail}` : null;
  }
}