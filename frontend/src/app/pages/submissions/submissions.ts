import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Navbar } from '../../components/navbar';
import { AssignmentService } from '../../services/assignment.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-submissions',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './submissions.html'
})
export class Submissions implements OnInit {
  submissions: any[] = [];
  courseId = '';
  grades: { [key: string]: number } = {};
  feedbacks: { [key: string]: string } = {};

 constructor(private route: ActivatedRoute, private assignmentService: AssignmentService, private cdr: ChangeDetectorRef, private alertService: AlertService) {}


 ngOnInit() {
  this.courseId = this.route.snapshot.queryParamMap.get('courseId') || '';
  this.assignmentService.getForCourse(this.courseId).subscribe({
    next: (data) => {
      this.submissions = data.data.submissions;
      this.submissions.forEach((s) => {
        if (s.grade !== null) this.grades[s._id] = s.grade;
        if (s.feedback) this.feedbacks[s._id] = s.feedback;
      });
      this.cdr.detectChanges();
    }
  });
}

 saveGrade(id: string) {
  this.assignmentService.grade(id, this.grades[id], this.feedbacks[id]).subscribe({
    next: () => this.alertService.success('Grade saved!'),
    error: (err) => this.alertService.error(err.error?.message || 'Something went wrong.')
  });
}};