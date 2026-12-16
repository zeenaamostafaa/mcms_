import { Course } from './course';

export interface Enrollment {
  _id: string;
  student: string;
  course: Course;
  progress: number;
}