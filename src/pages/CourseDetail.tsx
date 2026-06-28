import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, X, Camera, FileText, User, MapPin, Pencil, Send } from 'lucide-react';
import { Course } from '@/types/course';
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

const studentColors: Record<string, string> = {
  '林': 'bg-blue-500',
  '张': 'bg-green-500',
  '王': 'bg-purple-500',
  '陈': 'bg-red-500',
  '刘': 'bg-orange-500',
  '赵': 'bg-teal-500',
  '周': 'bg-pink-500',
  '吴': 'bg-indigo-500',
  '郑': 'bg-yellow-500',
  '孙': 'bg-cyan-500',
  '黄': 'bg-amber-500',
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

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [course, setCourse] = useState<Course | null>(null);
  const [student, setStudent] = useState<any>(null);
  const [status, setStatus] = useState<'pending' | 'in_progress' | 'completed' | 'absent'>('pending');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [actualStartTime, setActualStartTime] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [messageRole, setMessageRole] = useState<'teacher' | 'student' | 'parent'>('teacher');
  const [messageContent, setMessageContent] = useState('');
  const [messages, setMessages] = useState<Array<{role: string; time: string; content: string}>>([]);
  const [courseContents, setCourseContents] = useState<string[]>([]);
  const [feedback, setFeedback] = useState('');
  const [editingContent, setEditingContent] = useState(false);
  const [editingFeedback, setEditingFeedback] = useState(false);
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const data = await api.courses.getById(id!);
        setCourse(data);
        setStatus(data.status || 'pending');
        if (data.studentId) {
          const studentData = await api.students.getById(data.studentId);
          setStudent(studentData);
        }
      } catch (error) {
        console.error('Failed to fetch course:', error);
      }
    };
    fetchCourse();

    const key = `messages_course_${id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      setMessages(parseMessages(saved));
    } else {
      const defaultMessages = [
        { role: 'teacher', time: '11:05 · 6月25日', content: '今天的阅读训练效果很好，继续保持！' },
        { role: 'parent', time: '18:30 · 6月25日', content: '孩子回来说课上很有收获，感谢老师！' },
      ];
      setMessages(defaultMessages);
      localStorage.setItem(key, serializeMessages(defaultMessages));
    }
  }, [id]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (status === 'in_progress') {
      timer = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [status]);

  const serializeMessages = (msgs: Array<{role: string; time: string; content: string}>) => {
    return msgs.map(m => `${m.role}|${m.time}|${m.content}`).join('\n');
  };

  const parseMessages = (text: string) => {
    return text.split('\n').filter(line => line.trim()).map(line => {
      const [role, time, content] = line.split('|');
      return { role, time, content };
    });
  };

  const handleSendMessage = () => {
    if (!messageContent.trim()) return;
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} · ${now.getMonth() + 1}月${now.getDate()}日`;
    
    const newMessage = {
      role: messageRole,
      time: timeStr,
      content: messageContent.trim(),
    };
    
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setMessageContent('');
    setIsEditing(false);
    
    const key = `messages_course_${id}`;
    localStorage.setItem(key, serializeMessages(updatedMessages));
  };

  const handleStartClass = () => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    setActualStartTime(timeStr);
    setStatus('in_progress');
    setElapsedTime(0);
  };

  const handleEndClass = () => {
    setStatus('completed');
  };

  const handleMarkAbsent = () => {
    setStatus('absent');
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const calculateProgress = () => {
    if (!course) return 0;
    const totalMinutes = course.duration;
    const actualMinutes = Math.floor(elapsedTime / 60);
    return Math.min((actualMinutes / totalMinutes) * 100, 100);
  };

  const handleBack = () => {
    if (location.state?.from === '/calendar') {
      navigate('/calendar');
    } else if (course?.studentId) {
      navigate(`/students/${course.studentId}`);
    } else {
      navigate('/calendar');
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">课程信息不存在</p>
          <button
            onClick={() => navigate('/calendar')}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg"
          >
            返回课程日历
          </button>
        </div>
      </div>
    );
  }

  const dateDisplay = course.date.slice(5).replace('-', '月') + '日';
  const studentInitial = student?.name.charAt(0) || course.studentName.charAt(0);

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={handleBack}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">上课详情</h1>
          <button
            onClick={handleMarkAbsent}
            className="px-3 py-1.5 bg-red-500 text-white text-xs rounded-full hover:bg-red-600 transition-colors"
          >
            缺勤
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <div className="grid grid-cols-4 gap-2 mb-4">
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${subjectColors[course.subject] || 'bg-gray-100'}`}>
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-xs text-gray-500 mt-1">{course.subject}</span>
            </div>
            <div
              onClick={() => course.studentId && navigate(`/students/${course.studentId}`)}
              className="flex flex-col items-center cursor-pointer hover:opacity-75 transition-opacity"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${studentColors[studentInitial] || 'bg-gray-500'}`}>
                <User className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-500 mt-1">{course.studentName}</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100">
                <span className="text-lg font-bold text-gray-600">📅</span>
              </div>
              <span className="text-xs text-gray-500 mt-1">{dateDisplay}</span>
            </div>
            <div
              onClick={() => navigate(`/teacher/${course.teacherName}`)}
              className="flex flex-col items-center cursor-pointer hover:opacity-75 transition-opacity"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-blue-500">
                <span className="text-lg font-bold text-white">{course.teacherName.charAt(0)}</span>
              </div>
              <span className="text-xs text-gray-500 mt-1">{course.teacherName}</span>
            </div>
          </div>

          <div className="mb-6">
            {status === 'pending' && (
              <button
                onClick={handleStartClass}
                className="w-full py-4 bg-blue-500 text-white text-lg font-medium rounded-xl hover:bg-blue-600 transition-colors"
              >
                上课时间: {course.startTime} 签到
              </button>
            )}

            {status === 'in_progress' && (
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-500 mb-4 font-mono">
                  {formatTime(elapsedTime)}
                </div>
                <button
                  onClick={handleEndClass}
                  className="w-full py-4 bg-red-500 text-white text-lg font-medium rounded-xl hover:bg-red-600 transition-colors"
                >
                  结束课程
                </button>
              </div>
            )}

            {status === 'completed' && (
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">上课时间</span>
                  <span className="text-sm font-medium text-gray-900">{course.startTime} — {course.endTime}</span>
                </div>
                <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden mb-4">
                  <div
                    className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                    style={{ width: `${calculateProgress()}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-900">{Math.floor(elapsedTime / 60)}分钟</span>
                  </div>
                </div>
                <div className="text-center text-xs text-gray-500">
                  实际上课: {actualStartTime || course.startTime} — {course.endTime} · {Math.floor(elapsedTime / 60)}分钟
                </div>
              </div>
            )}

            {status === 'absent' && (
              <div className="bg-red-50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-red-500 mb-2">缺勤</div>
                <div className="text-sm text-red-600">该学生本次课程未出勤</div>
              </div>
            )}
          </div>

          {status !== 'pending' && (
            <>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">本节课内容</h3>
                  <button
                    onClick={() => setEditingContent(!editingContent)}
                    className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                  >
                    <Pencil className="w-3 h-3" />
                    编辑
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {courseContents.map((content, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-gray-50 rounded-full text-sm text-gray-600 flex items-center gap-1"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      {content}
                    </span>
                  ))}
                </div>
                {editingContent && (
                  <div className="mt-3">
                    <input
                      type="text"
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      placeholder="输入#知识点，按空格或回车添加"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          if (newContent.trim().startsWith('#')) {
                            const content = newContent.trim().slice(1);
                            if (content && !courseContents.includes(content)) {
                              setCourseContents([...courseContents, content]);
                            }
                          }
                          setNewContent('');
                        }
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">老师课后反馈</h3>
                  <button
                    onClick={() => setEditingFeedback(!editingFeedback)}
                    className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                  >
                    <Pencil className="w-3 h-3" />
                    编辑
                  </button>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">师</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{course.teacherName}</span>
                  </div>
                  {editingFeedback ? (
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="输入老师课后反馈..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows={3}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 leading-relaxed">{feedback || '暂无反馈'}</p>
                  )}
                  {editingFeedback && (
                    <div className="flex justify-end mt-3 gap-2">
                      <button
                        onClick={() => setEditingFeedback(false)}
                        className="px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        取消
                      </button>
                      <button
                        onClick={() => setEditingFeedback(false)}
                        className="px-3 py-1.5 text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        保存
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">上课照片</h3>
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white text-xs rounded-full hover:bg-blue-600 transition-colors">
                    <Camera className="w-3 h-3" />
                    拍照上传
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[...Array(2)].map((_, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                      <img src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=student%20studying%20classroom&image_size=square`} alt={`上课照片${index + 1}`} className="w-full h-full object-cover" />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 text-white text-xs rounded">
                        {index === 0 ? '课堂讲解' : '练习题目'}
                      </span>
                    </div>
                  ))}
                  <div className="aspect-square rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
                    <Camera className="w-6 h-6 text-gray-400" />
                    <span className="text-xs text-gray-400 mt-1">添加</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 mb-3">上课地点</h3>
                <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{course.location}</span>
                </div>
              </div>

              <div className="bg-amber-50 rounded-xl p-4">
                <h3 className="text-sm font-medium text-amber-700 mb-2">课程小结</h3>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-white">师</span>
                  </div>
                  <p className="text-sm text-amber-800">本节课已完成，学生表现良好。</p>
                </div>
              </div>
            </>
          )}

          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">留言板</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Pencil className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {isEditing && (
              <div className="mb-4 p-3 bg-gray-50 rounded-xl">
                <div className="flex gap-2 mb-3">
                  {(['teacher', 'student', 'parent'] as const).map(role => (
                    <button
                      key={role}
                      onClick={() => setMessageRole(role)}
                      className={`px-3 py-1.5 text-xs rounded-full transition-colors
                        ${messageRole === role
                          ? 'bg-blue-500 text-white'
                          : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
                        }`}
                    >
                      {role === 'teacher' ? '教师' : role === 'student' ? '学生' : '家长'}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="输入留言内容..."
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!messageContent.trim()}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {messages.map((msg, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-blue-600">
                      {msg.role === 'teacher' ? '教师' : msg.role === 'student' ? '学生' : '家长'}
                    </span>
                    <span className="text-xs text-gray-400">{msg.time}</span>
                  </div>
                  <p className="text-sm text-gray-700">"{msg.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}