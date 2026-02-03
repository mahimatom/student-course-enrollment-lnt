import { Routes } from '@angular/router';
import { StudentListComponent } from './components/student-list/student-list.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { EnrollStudent } from './components/enroll-student/enroll-student';
import { ReactiveEnrollComponent } from './components/reactive-enroll/reactive-enroll';
import { EnrollmentDetailsComponent } from './components/enrollment-details/enrollment-details';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'students', component: StudentListComponent },
  { path: 'courses', component: CourseListComponent },
  { path: 'enroll', component: EnrollStudent, canActivate: [AuthGuard] },
  { path: 'enroll-reactive', component: ReactiveEnrollComponent, canActivate: [AuthGuard] },
  { path: 'enrollments', component: EnrollmentDetailsComponent },
  { path: '', redirectTo: 'students', pathMatch: 'full' }
];
