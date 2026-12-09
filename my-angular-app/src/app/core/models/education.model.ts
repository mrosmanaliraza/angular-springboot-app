export interface Education {

}

export interface CourseData {
  courseId: string;
  title: string;
  instructor: string;
  credits: number;
  enrolledStudents: number;
  isActive: boolean;
  country: string;
}

export interface DepartmentCourses  extends CourseData{
  department: string;
  semester: string;
  courses: CourseData[];
}

export interface EducationRow extends CourseData {
  department: string;
  semester: string;
}


export interface EducationColumn {
    field?: keyof EducationRow;
    header?: string;
    width?: string;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  instructor: Instructor;
  durationHours: number;
  lessonsCount: number;
  rating: number;
  enrolledCount: number;
  price: number;
  isFree: boolean;
  tags: string[];
  publishedDate: string;
  syllabus: SyllabusModule[];
}

export interface SyllabusModule {
  module: number;
  title: string;
  durationMinutes: number;
}

export interface Instructor  {
  name: string;
  avatar: string;
  title: string;
}

export interface CourseTableColumn {
  field?: string;
  header?: string;
  width?: string;
}
