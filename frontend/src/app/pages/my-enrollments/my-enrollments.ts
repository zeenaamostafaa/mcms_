import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-my-enrollments',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './my-enrollments.html'
})
export class MyEnrollments implements OnInit {
  enrollments: any[] = [];

  constructor(private enrollmentService: EnrollmentService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.enrollmentService.getMyEnrollments().subscribe({
      next: (data) => {
        this.enrollments = data.data.enrollments;
        this.cdr.detectChanges();
      }
    });
  }

  goToDetails(id: string) { this.router.navigate(['/course', id]); }

  imageUrl(course: any) {
    return course.thumbnail && course.thumbnail !== 'default-course.jpg'
      ? `http://localhost:5000/uploads/${course.thumbnail}` : null;
  }
}