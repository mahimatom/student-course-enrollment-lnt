import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';
import { FilterByPipe } from '../../pipes/filter-by.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, FormsModule, FilterByPipe, HighlightDirective],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {
  students: Student[] = [];
  searchText: string = '';
  isLoading: boolean = true;
  error: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.isLoading = true;
    this.studentService.getStudents().subscribe({
      next: (data: any) => {
        this.students = data.students;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load students';
        this.isLoading = false;
        console.error(err);
      }
    });
  }
}
