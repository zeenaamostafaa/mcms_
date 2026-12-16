export interface Lesson {
  _id: string;
  title: string;
  content: string;
  videoUrl?: string;
  resourceFile?: string;
  order: number;
  course: any;
}