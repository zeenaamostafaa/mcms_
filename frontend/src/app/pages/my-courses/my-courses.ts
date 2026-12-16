import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './my-courses.html'
})
export class MyCourses implements OnInit {
  courses: any[] = [];
  user: any = null;
  showAddForm = false;
  newTitle = ''; newDescription = ''; newCategory = 'Web Development'; newPrice = 0; newDuration = 0;
  newThumbnail: File | null = null;
  addMessage = '';

  constructor(private courseService: CourseService, private auth: AuthService, private router: Router, private cdr: ChangeDetectorRef, private alertService: AlertService) {
  this.user = this.auth.getUser();
}

  ngOnInit() { this.loadCourses(); }

  loadCourses() {
    this.courseService.getMyCourses().subscribe({
      next: (data) => {
        this.courses = data.data.courses;
        this.cdr.detectChanges();
      }
    });
  }

  onFileSelected(event: any) { this.newThumbnail = event.target.files[0]; }

 createCourse() {
  const formData = new FormData();
  formData.append('title', this.newTitle);
  formData.append('description', this.newDescription);
  formData.append('category', this.newCategory);
  formData.append('price', this.newPrice.toString());
  formData.append('duration', this.newDuration.toString());
  if (this.newThumbnail) formData.append('thumbnail', this.newThumbnail);

  this.courseService.create(formData).subscribe({
    next: () => {
      this.alertService.success('Course created!');
      this.loadCourses();
    },
    error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
  });
}

  manageLessons(id: string) { this.router.navigate(['/manage-course', id]); }

 async deleteCourse(id: string) {
  const confirmed = await this.alertService.confirm('This course will be permanently deleted.');
  if (!confirmed) return;
  this.courseService.delete(id).subscribe({
    next: () => {
      this.loadCourses();
      this.alertService.success('Course deleted.');
    },
    error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
  });
}

  imageUrl(course: any) {
    return course.thumbnail && course.thumbnail !== 'default-course.jpg'
      ? `http://localhost:5000/uploads/${course.thumbnail}` : null;
  }
}