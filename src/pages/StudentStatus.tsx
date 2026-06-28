import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, TrendingUp, Star, BookOpen, Users } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  subjects: string[];
  avgScore: number;
  improvement: number;
  teacherName: string;
}

const students: Student[] = [
  {
    id: '1',
    name: '王同学',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20asian%20male%20student%20portrait%20headshot%20friendly&image_size=square',
    grade: '高一',
    subjects: ['数学', '物理'],
    avgScore: 145,
    improvement: 33,
    teacherName: '林晓雯',
  },
  {
    id: '2',
    name: '陈同学',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20asian%20male%20student%20portrait%20headshot%20confident&image_size=square',
    grade: '高二',
    subjects: ['数学'],
    avgScore: 150,
    improvement: 10,
    teacherName: '林晓雯',
  },
  {
    id: '3',
    name: '刘同学',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20asian%20female%20student%20portrait%20headshot%20smiling&image_size=square',
    grade: '高一',
    subjects: ['数学'],
    avgScore: 127,
    improvement: 29,
    teacherName: '林晓雯',
  },
  {
    id: '4',
    name: '张同学',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20asian%20male%20student%20portrait%20headshot%20serious&image_size=square',
    grade: '高三',
    subjects: ['物理'],
    avgScore: 116,
    improvement: 31,
    teacherName: '林晓雯',
  },
  {
    id: '5',
    name: '赵同学',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20asian%20male%20student%20portrait%20headshot%20glasses&image_size=square',
    grade: '高二',
    subjects: ['物理', '化学'],
    avgScore: 95,
    improvement: 25,
    teacherName: '张明远',
  },
];

export default function StudentStatus() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter((student) =>
    student.name.includes(searchQuery) || student.grade.includes(searchQuery)
  );

  const subjectColors: Record<string, string> = {
    '数学': 'bg-blue-100 text-blue-600',
    '物理': 'bg-purple-100 text-purple-600',
    '化学': 'bg-red-100 text-red-600',
    '英语': 'bg-green-100 text-green-600',
    '语文': 'bg-pink-100 text-pink-600',
    '历史': 'bg-amber-100 text-amber-600',
    '生物': 'bg-emerald-100 text-emerald-600',
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-10">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">学生情况</h1>
          <div className="w-9"></div>
        </div>

        <div className="px-4 pb-3 max-w-lg mx-auto">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索学生"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-none rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-purple-500" />
              <span className="text-xs text-gray-500">总学生数</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{students.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-gray-500">平均提分</span>
            </div>
            <p className="text-2xl font-bold text-green-600">+{Math.round(students.reduce((sum, s) => sum + s.improvement, 0) / students.length)}分</p>
          </div>
        </div>

        <div className="space-y-3">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-12 h-12 rounded-full object-cover bg-gray-100"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{student.name}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded">{student.grade}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {student.subjects.map((subject) => (
                      <span
                        key={subject}
                        className={`px-2 py-0.5 text-xs rounded-full ${subjectColors[subject] || 'bg-gray-100 text-gray-600'}`}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-500">{student.avgScore}分</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-green-600 font-medium">+{student.improvement}分</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-gray-400">任课老师: {student.teacherName}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无匹配的学生</p>
          </div>
        )}
      </div>
    </div>
  );
}