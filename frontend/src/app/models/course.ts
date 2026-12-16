export interface Course {
  _id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail?: string;
  category: string;
  price: number;
  duration: number;
}