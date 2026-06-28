import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, User, Plus } from 'lucide-react';
import { courses as defaultCourses } from '@/data/courses';
import { Course } from '@/types/course';
import { api } from '@/api';

const subjectColors: Record<string, string> = {
  '数学': 'bg-blue-500',
  '中文': 'bg-pink-500',
  '经济': 'bg-amber-500',
  '商务': 'bg-indigo-500',
  '物理': 'bg-purple-500',
  '化学': 'bg-red-500',
  '会计': 'bg-cyan-500',
  '生物': 'bg-emerald-500',
};

const statusColors: Record<string, string> = {
  'pending': 'bg-blue-100 text-blue-600',
  'in_progress': 'bg-yellow-100 text-yellow-700',
  'completed': 'bg-green-100 text-green-600',
  'absent': 'bg-red-100 text-red-600',
};

const statusLabels: Record<string, string> = {
  'pending': '待上课',
  'in_progress': '上课中',
  'completed': '已完成',
  'absent': '缺勤',
};

export default function CourseCalendar() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await api.courses.getAll();
        setCourses(data.length > 0 ? data : defaultCourses);
      } catch (error) {
        console.error('Failed to fetch courses:', error);
        setCourses(defaultCourses);
      }
    };
    fetchCourses();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const formatDate = (day: number) => {
    const m = (month + 1).toString().padStart(2, '0');
    const d = day.toString().padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const getAllCourses = (): Course[] => {
    return courses;
  };

  const getCoursesForDate = (day: number): Course[] => {
    const dateStr = formatDate(day);
    return courses.filter(course => course.date === dateStr);
  };

  const handleDateClick = (day: number) => {
    const dateStr = formatDate(day);
    const dayCourses = getCoursesForDate(day);
    
    if (dayCourses.length === 1) {
      const course = dayCourses[0];
      if (course.classRecordId && course.studentId) {
        navigate(`/students/${course.studentId}/class/${course.classRecordId}`, { state: { from: '/calendar' } });
      } else {
        navigate(`/course/${course.id}`, { state: { from: '/calendar' } });
      }
    } else if (dayCourses.length > 1) {
      setSelectedDate(selectedDate === dateStr ? null : dateStr);
    }
  };

  const handleCourseClick = (course: Course) => {
    if (course.classRecordId && course.studentId) {
      navigate(`/students/${course.studentId}/class/${course.classRecordId}`, { state: { from: '/calendar' } });
    } else {
      navigate(`/course/${course.id}`, { state: { from: '/calendar' } });
    }
  };

  const days: (number | null)[] = [];
  for (let i = 0; i < startDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
  const totalCourses = getAllCourses().length;

  const selectedDateCourses = selectedDate
    ? getAllCourses().filter(course => course.date === selectedDate)
    : [];

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">课程日历</h1>
          <button
            onClick={() => navigate('/schedule/add')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500 hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={prevMonth}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h2 className="text-lg font-semibold text-gray-900">
              {year}年{month + 1}月
            </h2>
            <button
              onClick={nextMonth}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-xs text-gray-400 font-medium py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (day === null) {
                return <div key={index} className="aspect-square" />;
              }

              const dateStr = formatDate(day);
              const dayCourses = getCoursesForDate(day);
              const hasCourses = dayCourses.length > 0;
              const isToday = dateStr === todayStr;
              const isSelected = dateStr === selectedDate;

              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day)}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg transition-colors relative
                    ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}
                    ${isToday ? 'bg-blue-100' : ''}
                  `}
                >
                  <span className={`text-sm ${isToday ? 'text-blue-600 font-bold' : 'text-gray-700'}`}>
                    {day}
                  </span>
                  {hasCourses && (
                    <div className="absolute bottom-1.5 flex gap-0.5">
                      {dayCourses.slice(0, 3).map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {selectedDate && selectedDateCourses.length > 0 && (
          <div className="bg-white rounded-xl p-4 shadow-sm mb-4 animate-slide-up">
            <h3 className="font-semibold text-gray-900 mb-3">
              {selectedDate} 共 {selectedDateCourses.length} 节课
            </h3>
            <div className="space-y-3">
              {selectedDateCourses.map(course => (
                <div
                  key={course.id}
                  onClick={() => handleCourseClick(course)}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${subjectColors[course.subject] || 'bg-gray-500'}`}>
                    <span className="text-white font-bold text-sm">{course.teacherName.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900 truncate">{course.title}</span>
                      <span className={`px-2 py-0.5 text-xs rounded-full flex-shrink-0 ${statusColors[course.status]}`}>
                        {statusLabels[course.status]}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {course.studentName}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {course.location}
                      </span>
                      <span>{course.startTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">全部课程</h3>
            <span className="text-sm text-gray-500">{totalCourses}节</span>
          </div>
          <div className="space-y-3">
            {getAllCourses().map(course => (
              <div
                key={course.id}
                onClick={() => handleCourseClick(course)}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${subjectColors[course.subject] || 'bg-gray-500'}`}>
                  <span className="text-white font-bold text-sm">{course.teacherName.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 truncate">{course.title}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full flex-shrink-0 ${statusColors[course.status]}`}>
                      {statusLabels[course.status]}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {course.studentName}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {course.location}
                    </span>
                    <span>{course.date.slice(5)} {course.startTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}