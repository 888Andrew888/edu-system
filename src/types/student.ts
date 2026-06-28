export interface Student {
  id: string;
  name: string;
  initial: string;
  initialColor: string;
  grade: string;
  age: number;
  school: string;
  examBoard: string;
  subjects: string[];
  progress: number;
  description: string;
  subjectProgress: SubjectProgress[];
  examRecords: ExamRecord[];
  classRecords: ClassRecord[];
}

export interface SubjectProgress {
  subject: string;
  percentage: number;
  target: string;
}

export interface ExamRecord {
  id: string;
  subject: string;
  date: string;
  score: number;
  total: number;
  grade: string;
  analysis: string[];
  teacherNote: string;
  duration: string;
}

export interface ClassRecord {
  id: string;
  subject: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  teacherName: string;
  feedback: string;
  photos: string[];
  courseContents: string[];
  summary: string;
  status: 'pending' | 'in_progress' | 'completed' | 'absent';
  actualStartTime?: string;
  actualEndTime?: string;
  actualDuration?: number;
}