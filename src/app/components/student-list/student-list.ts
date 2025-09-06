import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule,NgFor,CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  newStudent = {
    id: 0,
    name: '',
    course: ''
  };

 studList:{id:number,name:string,course:string}[]=[];
//  name: string = '';
//   id:number = 0;
// course: string = '';
  
// addStudent() {
//   if (this.newStudent.name.trim() && this.newStudent.course.trim()) {
//     this.studList.push({
//       id: this.studList.length + 1,
//       name: this.newStudent.name,
//       course: this.newStudent.course
//     });

//     // reset form
//     this.newStudent = { id: 0, name: '', course: '' };
//   }
// }


addStudent() {
  if (this.newStudent.name.trim() && this.newStudent.course.trim()) {
    this.studList.push({
      id: this.studList.length + 1,
      name: this.newStudent.name,
      course: this.newStudent.course
    });

    
    this.newStudent = { id: 0, name: '', course: '' };
  }
}
trackById(index: number, student: any): number {
  return student.id;
}
deleteStudent(studentId: number) {
  this.studList = this.studList.filter(student => student.id !== studentId);
}
}
