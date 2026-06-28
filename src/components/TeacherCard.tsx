import { ChevronRight, Users, Star } from 'lucide-react';
import { Teacher } from '@/types/teacher';

interface TeacherCardProps {
  teacher: Teacher;
  onClick?: () => void;
}

const subjectColors: Record<string, string> = {
  '数学': 'bg-orange-100 text-orange-600',
  '物理': 'bg-blue-100 text-blue-600',
  '化学': 'bg-red-100 text-red-600',
  '英语': 'bg-green-100 text-green-600',
  '语文': 'bg-pink-100 text-pink-600',
  '历史': 'bg-amber-100 text-amber-600',
  '生物': 'bg-emerald-100 text-emerald-600',
};

export default function TeacherCard({ teacher, onClick }: TeacherCardProps) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      <img
        src={teacher.avatar}
        alt={teacher.name}
        className="w-14 h-14 rounded-full object-cover bg-gray-100"
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-gray-800 text-lg">{teacher.name}</span>
          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">{teacher.degree}</span>
        </div>
        
        <div className="flex flex-wrap gap-1.5 mb-2">
          {teacher.subjects.map((subject) => (
            <span
              key={subject}
              className={`px-2 py-0.5 text-xs rounded-full ${subjectColors[subject] || 'bg-gray-100 text-gray-600'}`}
            >
              {subject}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>已带学生 {teacher.studentsCount} 人</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-600 font-medium">{teacher.rating}</span>
          </div>
        </div>
      </div>
      
      <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
    </div>
  );
}