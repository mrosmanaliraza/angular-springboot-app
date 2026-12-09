import { JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import {EducationService } from '../education/education.service'
import { Table } from 'primeng/table';
import {COURSE_MAIN_COLUMNS, EDU_MAIN_COL } from '../../core/config/educationColumn';



@Component({
  imports: [JsonPipe, ButtonModule, FormsModule, InputTextModule, Table],
  selector: 'app-education',
  styleUrl: './education.component.css',
  templateUrl: './education.component.html',
})
export class EducationComponent {

  educationService = inject(EducationService );


 readonly mainColumns = EDU_MAIN_COL;
 readonly courseMainColumn = COURSE_MAIN_COLUMNS;

//  readonly courseData  = this.educationService.educationResource.value;
 readonly courseDetail = this.educationService.courseResources.value;
 
getFieldValue(row: any, field: string): any {
  return field.split('.').reduce((acc, part) => acc?.[part], row);
}

  

  // courseName = signal("Angular V22");
  // cityName: string = '';

  // // signal with string Array
  // cityList = signal<string []>(['Islamabad, Lahore, Karachi']);

  // // jsonpipe
  // studentObj = signal<any>({name: 'ABC', city: 'Islamabad'});

  // changeCourseName(){
  //   this.courseName.set('Java');
  // }

  // addCity(){
  //   this.cityList.update(oldCityList => [...oldCityList, this.cityName]);
  //   // this.cityList.update(oldCityList => ([...oldCityList,this.cityName]));
  // }

  


}
