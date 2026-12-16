import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar';
import { AssignmentService } from '../../services/assignment.service';

@Component({
  selector: 'app-my-grades',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './my-grades.html'
})
export class MyGrades implements OnInit {
  submissions: any[] = [];

  constructor(private assignmentService: AssignmentService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.assignmentService.getMySubmissions().subscribe({
      next: (data) => {
        this.submissions = data.data.submissions;
        this.cdr.detectChanges();
      }
    });
  }
}