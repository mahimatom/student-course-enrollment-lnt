import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from '../models/student';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = './students.json';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map((data: any) => data.students)
    );
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<any>(this.apiUrl).pipe(
      map((data: any) => data.students.find((s: Student) => s.id === id))
    );
  }

  addStudent(student: Student): Observable<Student> {
    // In a real application, this would make a POST request
    return new Observable(observer => {
      observer.next(student);
      observer.complete();
    });
  }
}
