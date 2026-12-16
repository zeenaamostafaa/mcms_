import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { LessonService } from '../../services/lesson.service';

@Component({
  selector: 'app-my-lessons',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './my-lessons.html'
})
export class MyLessons implements OnInit {
  lessons: any[] = [];

  constructor(private lessonService: LessonService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.lessonService.getMyLessons().subscribe({
      next: (data) => {
        this.lessons = data.data.lessons;
        this.cdr.detectChanges();
      }
    });
  }

  manage(courseId: string) { this.router.navigate(['/manage-course', courseId]); }
}