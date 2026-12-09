import { signal } from "@angular/core";
import { CourseTableColumn, EducationColumn } from "../models/education.model";

export const EDU_MAIN_COL = signal<EducationColumn[]>([
  { field: 'department', header: 'Department', width: '15%' },
  { field: 'semester', header: 'Semester', width: '10%' },
  { field: 'courseId', header: 'Course ID', width: '8%' },
  { field: 'title', header: 'Title', width: '25%' },
  { field: 'instructor', header: 'Instructor', width: '15%' },
  { field: 'credits', header: 'Credits', width: '8%' },             // 'domains' (plural)
  { field: 'enrolledStudents', header: 'Enrolled Students', width: '12%' },
  { field: 'isActive', header: 'Is Active', width: '13%' } ,
  { field: 'country', header: 'Country', width: '15%' },
]).asReadonly();

export const COURSE_MAIN_COLUMNS = signal<CourseTableColumn[]> ([
  { field: 'id', header: 'ID', width: '60px' },
  { field: 'title', header: 'Course Title', width: '300px' },
  { field: 'category', header: 'Category', width: '150px' },
  { field: 'level', header: 'Level', width: '130px' },
  { field: 'instructor.name', header: 'Instructor', width: '240px' },
  { field: 'durationHours', header: 'Duration (Hrs)', width: '100px' },
  { field: 'lessonsCount', header: 'Lessons', width: '80px' },
  { field: 'enrolledCount', header: 'Enrolled', width: '100px' },
  { field: 'price', header: 'Price', width: '80px' },
  { field: 'publishedDate', header: 'Published', width: '130px' }
]).asReadonly();