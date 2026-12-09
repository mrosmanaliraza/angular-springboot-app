import { Component, computed, inject, signal, effect } from '@angular/core';
import { StudentService } from '../../core/service/student.service';
import { StudentData, TableColumn } from '../../core/models/student-data.model';
import {filter, map, toArray} from 'rxjs/operators';
import { from } from 'rxjs';
import { TreeTableModule } from 'primeng/treetable';
import { Table } from 'primeng/table';
import { email } from '@angular/forms/signals';

@Component({
  imports: [TreeTableModule, Table],
  selector: 'app-student-form',
  styleUrl: './student-form.component.css',
  templateUrl: './student-form.component.html',
})
export class StudentFormComponent {
 
 readonly studentService = inject(StudentService);

 readonly isStudent = this.studentService.studentData;
 readonly isLoading = this.studentService.isLoading;
 readonly error = this.studentService.error;

   readonly activeStudentInfo= signal<{firstName: string, email: string}[]>([]);

 readonly STUD_MAIN_COLUMNS  =  signal<TableColumn[]> ([ 
  {field:'id', header: 'ID', width: '5%'},
  {field:'firstName', header: 'First Name',  width: '15%'},
  {field:'lastName', header: 'Last Name', width: '8%'},
  {field: 'age', header: 'Age', width: '5%'},
  {field: 'gender', header: 'Gender', width: '5%'},
  {field: 'email', header: 'Email', width: '15%'},
  ]).asReadonly();

// Option 1: Modern Signal Approach (Recommended )
readonly isStudentActive = computed(() => 
  this.isStudent().filter((student) => student.isActive === true)
);

// Option 2: Keep Your RxJS from().pipe() Code and Bind It to HTML
constructor() {
   effect(() => {
  const students = this.isStudent();
  if(students.length === 0) return;

  from(students)
  .pipe( 
    filter((data) => data.isActive === true),
    map((data) => ({
      firstName: data.firstName ?? ''  ,
      email: data.email ?? '',
      // map((data) => `${data.firstName ?? ''} (${data.email ?? ''})`),
    })),
      
    toArray()
  )
 .subscribe((result) => { 
  console.log('Active students first name', result);
  this.activeStudentInfo.set(result);
   });

 });
}




}
