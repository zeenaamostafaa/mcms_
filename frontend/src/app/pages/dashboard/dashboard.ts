import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {
  enrollments = signal<any[]>([]);
  totalCourses = computed(() => this.enrollments().length);
  completed = computed(() => this.enrollments().filter((e) => e.progress === 100).length);
  inProgress = computed(() => this.enrollments().filter((e) => e.progress > 0 && e.progress < 100).length);
  avgProgress = computed(() => {
    const list = this.enrollments();
    if (list.length === 0) return 0;
    return Math.round(list.reduce((sum, e) => sum + e.progress, 0) / list.length);
  });

  constructor(private enrollmentService: EnrollmentService) {}

  ngOnInit() {
    this.enrollmentService.getMyEnrollments().subscribe({
      next: (data) => this.enrollments.set(data.data.enrollments || [])
    });
  }
}