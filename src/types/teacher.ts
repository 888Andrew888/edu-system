export interface Teacher {
  id: string;
  name: string;
  avatar: string;
  coverImage: string;
  degree: '学士' | '硕士' | '博士';
  subjects: string[];
  studentsCount: number;
  rating: number;
  experience: string;
  description: string;
  education: string;
  age: number;
  teachingYears: number;
  tags: string[];
  avgScoreImprovement: number;
  positiveRate: number;
  reviews: Review[];
  studentCases: StudentCase[];
}

export interface Review {
  id: string;
  studentName: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface StudentCase {
  id: string;
  studentName: string;
  avatar: string;
  subject: string;
  rating: number;
  scoreBefore: number;
  scoreAfter: number;
  improvement: number;
  comment: string;
}