import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { CourseService } from '../../services/course.service';
import { LessonService } from '../../services/lesson.service';
import { PaymentService } from '../../services/payment.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { AssignmentService } from '../../services/assignment.service';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './course-details.html'
})
export class CourseDetails implements OnInit {
  course: any = null;
  lessons: any[] = [];
  courseId = '';
  user: any = null;
  isEnrolled = false;
  submissionText = '';
  submissionFile: File | null = null;

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private lessonService: LessonService,
    private paymentService: PaymentService,
    private enrollmentService: EnrollmentService,
    private assignmentService: AssignmentService,
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
    private alertService: AlertService
  ) {
    this.user = this.auth.getUser();
  }

  ngOnInit() {
    this.courseId = this.route.snapshot.paramMap.get('id') || '';

    this.courseService.getOne(this.courseId).subscribe({
      next: (data) => {
        this.course = data.data.course;
        this.cdr.detectChanges();
      }
    });

    this.lessonService.getForCourse(this.courseId).subscribe({
      next: (data) => {
        this.lessons = data.data.lessons;
        this.cdr.detectChanges();
      }
    });

    if (this.user?.role === 'student') {
      this.enrollmentService.getMyEnrollments().subscribe({
        next: (data) => {
          const enrollments = data.data.enrollments || [];
          this.isEnrolled = enrollments.some((e: any) => e.course._id === this.courseId);
          this.cdr.detectChanges();
        }
      });
    }
  }

  imageUrl() {
    return this.course?.thumbnail && this.course.thumbnail !== 'default-course.jpg'
      ? `http://localhost:5000/uploads/${this.course.thumbnail}` : null;
  }

  enroll() {
    this.paymentService.createCheckoutSession(this.courseId).subscribe({
      next: (data) => (window.location.href = data.url),
      error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
    });
  }

  onFileSelected(event: any) {
    this.submissionFile = event.target.files[0];
  }

  submitAssignment() {
    const formData = new FormData();
    formData.append('courseId', this.courseId);
    formData.append('submissionText', this.submissionText);
    if (this.submissionFile) formData.append('file', this.submissionFile);

    this.assignmentService.submit(formData).subscribe({
      next: () => {
        this.alertService.success('Assignment submitted!');
        this.submissionText = '';
        this.submissionFile = null;
      },
      error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
    });
  }
}