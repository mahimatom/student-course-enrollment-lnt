import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface Enrollment {
  id: number;
  studentId: number;
  courseId: number;
  enrollmentDate: string;
  status: string;
}

@Component({
  selector: 'app-enrollment-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './enrollment-details.html',
  styleUrl: './enrollment-details.css'
})
export class EnrollmentDetailsComponent implements OnInit {
  enrollments: any[] = [];
  isLoading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadEnrollments();
  }

  loadEnrollments() {
    this.http.get<any>('./enrollments.json').pipe(
      map(data => this.enrichEnrollmentData(data.enrollments))
    ).subscribe({
      next: (data) => {
        this.enrollments = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load enrollment details';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  enrichEnrollmentData(enrollments: Enrollment[]) {
    // In a real app, you'd join this data from services
    return enrollments.map(e => ({
      ...e,
      studentName: this.getStudentName(e.studentId),
      courseName: this.getCourseName(e.courseId)
    }));
  }

  getStudentName(id: number): string {
    const students = ['', 'Asha', 'Bala', 'Charu', 'Dhanesh', 'Emilia', 'Farhan', 'Gita', 'Harsh'];
    return students[id] || 'Unknown';
  }

  getCourseName(id: number): string {
    const courses = ['', 'Angular', 'Python', 'React', 'Java', 'TypeScript', 'Node.js', 'MongoDB', 'SQL'];
    return courses[id] || 'Unknown';
  }
}
