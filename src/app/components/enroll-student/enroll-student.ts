import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-enroll-student',
  imports: [CommonModule, FormsModule],
  templateUrl: './enroll-student.html',
  styleUrl: './enroll-student.css',
})
export class EnrollStudent {
  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Data:', form.value);
      alert('Student enrolled successfully!');
      form.resetForm();
    }
  }
}
