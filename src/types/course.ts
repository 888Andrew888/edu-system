export interface Course {
  id: string;
  title: string;
  subject: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  teacherName: string;
  studentName: string;
  studentId: string;
  location: string;
  status: 'pending' | 'in_progress' | 'completed' | 'absent';
  classRecordId?: string;
}