import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap, BookOpen, TrendingUp, Calendar } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">教育管理系统</h1>
          <p className="text-gray-500 mt-1">高效管理，助力成长</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => navigate('/teachers')}
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
          >
            <div className="w-14 h-14 mb-4 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <BookOpen className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">老师库</h3>
            <p className="text-sm text-gray-500 mt-1">浏览和管理教师资源</p>
          </button>

          <button
            onClick={() => navigate('/students')}
            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
          >
            <div className="w-14 h-14 mb-4 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
              <Users className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">学生情况</h3>
            <p className="text-sm text-gray-500 mt-1">查看学生学习进度</p>
          </button>
        </div>

        <button
          onClick={() => navigate('/calendar')}
          className="w-full group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 mb-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center group-hover:bg-amber-200 transition-colors">
              <Calendar className="w-7 h-7 text-amber-600" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-900">课程日历</h3>
              <p className="text-sm text-gray-500 mt-1">查看和管理课程安排</p>
            </div>
          </div>
        </button>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">统计概览</h3>
            <span className="text-xs text-gray-400">本月数据</span>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span className="text-2xl font-bold text-gray-900">5</span>
              </div>
              <p className="text-xs text-gray-500">在册教师</p>
            </div>
            <div className="text-center border-x border-gray-100">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Users className="w-4 h-4 text-purple-500" />
                <span className="text-2xl font-bold text-gray-900">827</span>
              </div>
              <p className="text-xs text-gray-500">累计学生</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-2xl font-bold text-green-600">+26</span>
              </div>
              <p className="text-xs text-gray-500">平均提分</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400">© 2024 教育管理系统</p>
        </div>
      </div>
    </div>
  );
}