import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { CourseService } from '../../services/course.service';
import { LessonService } from '../../services/lesson.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-manage-course',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './manage-course.html'
})
export class ManageCourse implements OnInit {
  courseId = '';
  editTitle = ''; editDescription = ''; editCategory = 'Web Development'; editPrice = 0; editDuration = 0;
  editThumbnail: File | null = null;
  lessons: any[] = [];
  lessonTitle = ''; lessonContent = ''; lessonOrder = 1; lessonVideo = '';
  lessonResource: File | null = null;
  lessonMessage = '';
  editingLessonId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private lessonService: LessonService,
    private cdr: ChangeDetectorRef,
    private alertService: AlertService
  ) {}

  ngOnInit() {
    this.courseId = this.route.snapshot.paramMap.get('id') || '';
    this.courseService.getOne(this.courseId).subscribe({
      next: (data) => {
        const c = data.data.course;
        this.editTitle = c.title; this.editDescription = c.description;
        this.editCategory = c.category; this.editPrice = c.price; this.editDuration = c.duration;
        this.cdr.detectChanges();
      }
    });
    this.loadLessons();
  }

  loadLessons() {
    this.lessonService.getForCourse(this.courseId).subscribe({
      next: (data) => {
        this.lessons = data.data.lessons;
        this.cdr.detectChanges();
      }
    });
  }

  onThumbnailSelected(event: any) { this.editThumbnail = event.target.files[0]; }
  onResourceSelected(event: any) { this.lessonResource = event.target.files[0]; }

  saveCourse() {
    const formData = new FormData();
    formData.append('title', this.editTitle);
    formData.append('description', this.editDescription);
    formData.append('category', this.editCategory);
    formData.append('price', this.editPrice.toString());
    formData.append('duration', this.editDuration.toString());
    if (this.editThumbnail) formData.append('thumbnail', this.editThumbnail);

    this.courseService.update(this.courseId, formData).subscribe({
      next: () => this.alertService.success('Course updated!'),
      error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
    });
  }

  startEditLesson(lesson: any) {
    this.editingLessonId = lesson._id;
    this.lessonTitle = lesson.title;
    this.lessonContent = lesson.content;
    this.lessonVideo = lesson.videoUrl || '';
    this.lessonOrder = lesson.order;
  }

  cancelEditLesson() {
    this.editingLessonId = null;
    this.lessonTitle = ''; this.lessonContent = ''; this.lessonVideo = ''; this.lessonOrder = 1;
  }

  saveLesson() {
    if (this.editingLessonId) {
      const body: any = {
        title: this.lessonTitle,
        content: this.lessonContent,
        videoUrl: this.lessonVideo,
        order: this.lessonOrder
      };

      this.lessonService.update(this.editingLessonId, body).subscribe({
        next: () => {
          this.alertService.success('Lesson updated!');
          this.cancelEditLesson();
          this.loadLessons();
        },
        error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
      });
    } else {
      const formData = new FormData();
      formData.append('title', this.lessonTitle);
      formData.append('content', this.lessonContent);
      formData.append('videoUrl', this.lessonVideo);
      formData.append('order', this.lessonOrder.toString());
      if (this.lessonResource) formData.append('resourceFile', this.lessonResource);

      this.lessonService.create(this.courseId, formData).subscribe({
        next: () => {
          this.alertService.success('Lesson added!');
          this.lessonTitle = ''; this.lessonContent = ''; this.lessonVideo = ''; this.lessonOrder = 1;
          this.loadLessons();
        },
        error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
      });
    }
  }

  async deleteLesson(id: string) {
    const confirmed = await this.alertService.confirm('This lesson will be permanently deleted.');
    if (!confirmed) return;
    this.lessonService.delete(id).subscribe({
      next: () => {
        this.loadLessons();
        this.alertService.success('Lesson deleted.');
      },
      error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
    });
  }

  goToSubmissions() { this.router.navigate(['/submissions'], { queryParams: { courseId: this.courseId } }); }
}