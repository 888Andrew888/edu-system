import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ChevronRight, ArrowLeft } from 'lucide-react';
import { students } from '@/data/students';
import { Student } from '@/types/student';
import { api } from '@/api';

const subjectColors: Record<string, string> = {
  '数学': 'bg-blue-100 text-blue-600',
  '中文': 'bg-pink-100 text-pink-600',
  '经济': 'bg-amber-100 text-amber-600',
  '商务': 'bg-indigo-100 text-indigo-600',
  '物理': 'bg-purple-100 text-purple-600',
  '化学': 'bg-red-100 text-red-600',
  '会计': 'bg-cyan-100 text-cyan-600',
  '生物': 'bg-emerald-100 text-emerald-600',
};

const examBoardColors: Record<string, string> = {
  'Edexcel': 'bg-blue-500 text-white',
  'CIE': 'bg-purple-500 text-white',
  'AP': 'bg-green-500 text-white',
  'AQA': 'bg-orange-500 text-white',
  'IB': 'bg-red-500 text-white',
};

export default function StudentList() {
  const navigate = useNavigate();
  const [studentList, setStudentList] = useState<Student[]>([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await api.students.getAll();
        setStudentList(data.length > 0 ? data : students);
      } catch (error) {
        console.error('Failed to fetch students:', error);
        setStudentList(students);
      }
    };
    fetchStudents();
  }, []);

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4 max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">我的学生</h1>
              <p className="text-sm text-gray-400">{studentList.length}名在读</p>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center hover:bg-blue-600 transition-colors">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-3">
        {studentList.map((student) => (
          <div
            key={student.id}
            onClick={() => navigate(`/students/${student.id}`)}
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${student.initialColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-bold text-lg">{student.initial}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-900">{student.name}</span>
                  <span className="text-sm text-gray-500">{student.grade}</span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${examBoardColors[student.examBoard] || 'bg-gray-100 text-gray-600'}`}>
                    {student.examBoard}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {student.subjects.slice(0, 3).map((subject) => (
                      <span
                        key={subject}
                        className={`px-2 py-0.5 text-xs rounded-full ${subjectColors[subject] || 'bg-gray-100 text-gray-600'}`}
                      >
                        {subject}
                      </span>
                    ))}
                    {student.subjects.length > 3 && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-500">
                        +{student.subjects.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`absolute left-0 top-0 h-full ${getProgressColor(student.progress)} rounded-full`}
                    style={{ width: `${student.progress}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-400">学习进度</span>
                  <span className="text-xs font-medium text-gray-600">{student.progress}%</span>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}