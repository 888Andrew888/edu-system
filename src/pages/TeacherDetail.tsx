import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, TrendingUp, CheckCircle, Users, BookOpen } from 'lucide-react';
import { api } from '@/api';

const subjectColors: Record<string, string> = {
  '数学': 'bg-blue-100 text-blue-600',
  '物理': 'bg-purple-100 text-purple-600',
  '化学': 'bg-red-100 text-red-600',
  '英语': 'bg-green-100 text-green-600',
  '语文': 'bg-pink-100 text-pink-600',
  '历史': 'bg-amber-100 text-amber-600',
  '生物': 'bg-emerald-100 text-emerald-600',
};

export default function TeacherDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const data = await api.teachers.getById(id!);
        setTeacher(data);
      } catch (error) {
        console.error('Failed to fetch teacher:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeacher();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">教师信息不存在</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] pb-20">
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-10">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/teachers')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">教师详情</h1>
          <div className="w-9"></div>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="relative h-48 overflow-hidden">
            <img
              src={teacher.coverImage}
              alt={teacher.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-end gap-3">
                <img
                  src={teacher.avatar}
                  alt={teacher.name}
                  className="w-16 h-16 rounded-full object-cover border-3 border-white shadow-md"
                />
                <div className="flex-1 pb-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-gray-900">{teacher.name}</h2>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs font-medium rounded">
                      {teacher.degree}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < Math.floor(teacher.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                      />
                    ))}
                    <span className="ml-1 text-sm text-yellow-600 font-medium">{teacher.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="flex flex-wrap gap-2 mt-3">
              {teacher.subjects.map((subject) => (
                <span
                  key={subject}
                  className={`px-3 py-1 text-sm rounded-full ${subjectColors[subject] || 'bg-gray-100 text-gray-600'}`}
                >
                  {subject}
                </span>
              ))}
            </div>

            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              {teacher.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-3">
              {teacher.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-3 border-t border-gray-100 mt-4 pt-4">
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">{teacher.age}</p>
                <p className="text-xs text-gray-500 mt-0.5">年龄</p>
              </div>
              <div className="text-center border-l border-r border-gray-100">
                <p className="text-xl font-bold text-gray-900">{teacher.teachingYears}</p>
                <p className="text-xs text-gray-500 mt-0.5">教龄(年)</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">{teacher.studentsCount}</p>
                <p className="text-xs text-gray-500 mt-0.5">学生数</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-gray-500">平均提分</span>
            </div>
            <p className="text-xl font-bold text-green-600">+{teacher.avgScoreImprovement}分</p>
            <div className="mt-1.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                style={{ width: `${Math.min(teacher.avgScoreImprovement * 3, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-gray-500">好评率</span>
            </div>
            <p className="text-xl font-bold text-blue-600">{teacher.positiveRate}%</p>
            <div className="mt-1.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full"
                style={{ width: `${teacher.positiveRate}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <Users className="w-4 h-4 text-purple-500" />
              <span className="text-xs text-gray-500">累计学生</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{teacher.studentsCount}人</p>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <BookOpen className="w-4 h-4 text-orange-500" />
              <span className="text-xs text-gray-500">授课科目</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{teacher.subjects.length}科</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {teacher.subjects.map((subject) => (
                <span
                  key={subject}
                  className={`px-1.5 py-0.5 text-xs rounded ${subjectColors[subject] || 'bg-gray-100 text-gray-600'}`}
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h2 className="text-base font-semibold text-gray-900 mb-3">学生评价</h2>
          <div className="space-y-2">
            {teacher.reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-xl p-3 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={review.avatar}
                    alt={review.studentName}
                    className="w-9 h-9 rounded-full object-cover bg-gray-100"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 text-sm">{review.studentName}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h2 className="text-base font-semibold text-gray-900 mb-3">往届学生详情</h2>
          <div className="space-y-2">
            {teacher.studentCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-white rounded-xl p-3 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={caseItem.avatar}
                    alt={caseItem.studentName}
                    className="w-9 h-9 rounded-full object-cover bg-gray-100"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-gray-900 text-sm">{caseItem.studentName}</span>
                        <span className={`px-1.5 py-0.5 text-xs rounded ${subjectColors[caseItem.subject] || 'bg-gray-100 text-gray-600'}`}>
                          {caseItem.subject}
                        </span>
                      </div>
                      <span className="text-green-500 font-semibold text-sm">+{caseItem.improvement}分</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < caseItem.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{caseItem.comment}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {caseItem.scoreBefore}分 → {caseItem.scoreAfter}分
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 px-4 py-3">
        <div className="max-w-lg mx-auto">
          <button className="w-full py-2.5 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors">
            立即预约
          </button>
        </div>
      </div>
    </div>
  );
}