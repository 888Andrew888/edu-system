import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, User, BookOpen, Calendar, Save } from 'lucide-react';
import { students } from '@/data/students';
import { teachers } from '@/data/teachers';
import { api } from '@/api';

const subjects = ['数学', '中文', '经济', '商务', '物理', '化学', '会计', '生物'];

export default function AddSchedule() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    date: '',
    startTime: '',
    endTime: '',
    teacherName: '',
    studentId: '',
    location: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDuration = () => {
    if (formData.startTime && formData.endTime) {
      const [startH, startM] = formData.startTime.split(':').map(Number);
      const [endH, endM] = formData.endTime.split(':').map(Number);
      const minutes = (endH * 60 + endM) - (startH * 60 + startM);
      return Math.max(0, minutes);
    }
    return 0;
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.subject || !formData.date || !formData.startTime || !formData.endTime || !formData.teacherName || !formData.studentId || !formData.location) {
      alert('请填写完整信息');
      return;
    }

    const student = students.find(s => s.id === formData.studentId);
    if (!student) {
      alert('请选择有效的学生');
      return;
    }

    const newCourse = {
      id: `course${Date.now()}`,
      ...formData,
      duration: handleDuration(),
      studentName: student.name,
      status: 'pending' as const,
    };

    try {
      await api.courses.create(newCourse);
      
      const existingStudent = await api.students.getById(formData.studentId);
      if (existingStudent) {
        existingStudent.classRecords = [
          ...existingStudent.classRecords,
          {
            id: `c${Date.now()}`,
            subject: formData.subject,
            date: formData.date.slice(5),
            startTime: formData.startTime,
            endTime: formData.endTime,
            duration: handleDuration(),
            teacherName: formData.teacherName,
            feedback: '',
            photos: [],
            courseContents: [],
            summary: '',
            status: 'pending',
          },
        ];
        await api.students.update(formData.studentId, existingStudent);
      }

      navigate('/calendar');
    } catch (error) {
      console.error('Failed to save schedule:', error);
      alert('保存失败，请重试');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/calendar')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">新日程安排</h1>
          <button
            onClick={handleSubmit}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500 hover:bg-blue-600 transition-colors"
          >
            <Save className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <BookOpen className="w-4 h-4 text-gray-400" />
              课程标题
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="请输入课程标题"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <BookOpen className="w-4 h-4 text-gray-400" />
              科目
            </label>
            <select
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">请选择科目</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              上课日期
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 text-gray-400" />
                开始时间
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => handleChange('startTime', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 text-gray-400" />
                结束时间
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => handleChange('endTime', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">预计时长</span>
              <span className="font-semibold text-blue-600">{handleDuration()} 分钟</span>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 text-gray-400" />
              授课老师
            </label>
            <select
              value={formData.teacherName}
              onChange={(e) => handleChange('teacherName', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">请选择老师</option>
              {teachers.map(teacher => (
                <option key={teacher.id} value={teacher.name}>{teacher.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 text-gray-400" />
              学生姓名
            </label>
            <select
              value={formData.studentId}
              onChange={(e) => handleChange('studentId', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">请选择学生</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>{student.name} - {student.grade}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              上课地点
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="请输入上课地点"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}