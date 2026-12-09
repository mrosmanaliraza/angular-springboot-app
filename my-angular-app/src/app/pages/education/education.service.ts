import { httpResource } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import {CourseData, DepartmentCourses, EducationRow, Course } from '../../core/models/education.model';
import { Subscription } from 'rxjs';

@Injectable ({
    providedIn: 'root'
})
export class EducationService {

readonly courseResources = httpResource<Course[]> (
  () => 'assets/data/education.json',
  { defaultValue: [] }
); 






//     readonly educationResource = httpResource<CourseData[]>(
//      () => 'assets/data/education.json',
//      {
//         defaultValue: [],
//       parse: (response: unknown): EducationRow[] => {
//         const department = Array.isArray(response)
//        ? (response as DepartmentCourses[])
//         : [];

//         return department.flatMap((dept) =>
//         (dept.courses ?? []).map((course) => ({
//             department: dept.department,
//             semester: dept.semester,
//             ...course
//         }))
//         );
//       }
//   },
// );



  




}


