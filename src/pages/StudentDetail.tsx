import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Edit3, ChevronRight, FileText, Plus, X } from 'lucide-react';
import { students } from '@/data/students';
import { ExamRecord, ClassRecord, SubjectProgress } from '@/types/student';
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

const allSubjects = ['数学', '中文', '经济', '商务', '物理', '化学', '会计', '生物'];

const examBoardColors: Record<string, string> = {
  'Edexcel': 'bg-blue-500 text-white',
  'CIE': 'bg-purple-500 text-white',
  'AP': 'bg-green-500 text-white',
  'AQA': 'bg-orange-500 text-white',
  'IB': 'bg-red-500 text-white',
};

const allExamBoards = ['Edexcel', 'CIE', 'AP', 'AQA', 'IB'];

const gradeColors: Record<string, string> = {
  'A*': 'bg-green-100 text-green-600',
  'A': 'bg-blue-100 text-blue-600',
  'B': 'bg-yellow-100 text-yellow-600',
  'C': 'bg-red-100 text-red-600',
};

const getGradeFromScore = (percentage: number): string => {
  if (percentage >= 90) return 'A*';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B';
  return 'C';
};

const getPercentageFromExam = (student: any, subject: string): number => {
  const recentExam = student.examRecords
    .filter((e: ExamRecord) => e.subject === subject)
    .sort((a: ExamRecord, b: ExamRecord) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  
  if (recentExam) {
    return Math.round((recentExam.score / recentExam.total) * 100);
  }
  return 0;
};

export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [studentsData, setStudentsData] = useState<any[]>([]);
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await api.students.getAll();
        setStudentsData(data.length > 0 ? data : students);
        const found = data.length > 0 
          ? data.find((s: any) => s.id === id)
          : students.find((s: any) => s.id === id);
        setStudent(found);
      } catch (error) {
        console.error('Failed to fetch students:', error);
        setStudentsData(students);
        const found = students.find((s: any) => s.id === id);
        setStudent(found);
      }
    };
    fetchStudent();
  }, [id]);

  const [showExamModal, setShowExamModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState<ExamRecord | null>(null);
  const [showAddSubjectDropdown, setShowAddSubjectDropdown] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.subject-dropdown-container')) {
        setShowAddSubjectDropdown(false);
      }
    };

    if (showAddSubjectDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAddSubjectDropdown]);

  const [editForm, setEditForm] = useState({
    name: '',
    grade: '',
    age: '',
    school: '',
    examBoard: '',
    description: '',
    subjectProgress: [] as SubjectProgress[],
  });

  if (!student) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">学生信息不存在</p>
          <button
            onClick={() => navigate('/students')}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg"
          >
            返回列表
          </button>
        </div>
      </div>
    );
  }

  const handleExamClick = (exam: ExamRecord) => {
    setSelectedExam(exam);
    setShowExamModal(true);
  };

  const openEditModal = () => {
    setEditForm({
      name: student.name,
      grade: student.grade,
      age: student.age.toString(),
      school: student.school,
      examBoard: student.examBoard || 'Edexcel',
      description: student.description,
      subjectProgress: student.subjectProgress.map((sp: SubjectProgress) => ({ ...sp })),
    });
    setShowEditModal(true);
    setShowAddSubjectDropdown(false);
  };

  const closeEditModal = () => {
    setShowEditModal(false);
    setShowAddSubjectDropdown(false);
  };

  const availableSubjects = allSubjects.filter(
    s => !editForm.subjectProgress.find((sp: SubjectProgress) => sp.subject === s)
  );

  const addSubject = (subject: string) => {
    setEditForm(prev => ({
      ...prev,
      subjectProgress: [
        ...prev.subjectProgress,
        { subject, percentage: 0, target: 'A' },
      ],
    }));
    setShowAddSubjectDropdown(false);
  };

  const removeSubject = (subject: string) => {
    setEditForm(prev => ({
      ...prev,
      subjectProgress: prev.subjectProgress.filter((sp: SubjectProgress) => sp.subject !== subject),
    }));
  };

  const updateSubjectTarget = (subject: string, target: string) => {
    setEditForm(prev => ({
      ...prev,
      subjectProgress: prev.subjectProgress.map((sp: SubjectProgress) =>
        sp.subject === subject ? { ...sp, target } : sp
      ),
    }));
  };

  const handleSave = async () => {
    const updatedStudent = {
      ...student,
      name: editForm.name,
      grade: editForm.grade,
      age: parseInt(editForm.age),
      school: editForm.school,
      examBoard: editForm.examBoard,
      description: editForm.description,
      subjectProgress: editForm.subjectProgress,
      subjects: editForm.subjectProgress.map((sp: SubjectProgress) => sp.subject),
      initial: editForm.name.charAt(0),
    };
    try {
      await api.students.update(id!, updatedStudent);
      closeEditModal();
      window.location.reload();
    } catch (error) {
      console.error('Failed to save student:', error);
    }
  };

  const getSubjectColor = (subject: string) => {
    return subjectColors[subject] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] pb-4">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/students')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">学生详情</h1>
          <button
            onClick={openEditModal}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <Edit3 className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 ${student.initialColor} rounded-xl flex items-center justify-center`}>
              <span className="text-white font-bold text-2xl">{student.initial}</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{student.name}</h2>
              <p className="text-sm text-gray-500">{student.grade} · {student.age}岁</p>
              <div className="mt-2">
                <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${examBoardColors[student.examBoard] || 'bg-gray-100 text-gray-600'}`}>
                  {student.examBoard}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 bg-gray-50 rounded-lg p-3">
            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="text-sm text-gray-600">{student.school}</span>
          </div>

          <p className="mt-4 text-sm text-gray-600 leading-relaxed">
            {student.description}
          </p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">科目进度</h3>
          <div className="space-y-4">
            {student.subjectProgress.map((item) => {
              const percentage = getPercentageFromExam(student, item.subject);
              const grade = getGradeFromScore(percentage);
              return (
                <div key={item.subject}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${getSubjectColor(item.subject)}`}>
                      {item.subject}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 text-xs rounded ${gradeColors[grade] || 'bg-gray-100 text-gray-600'}`}>
                        {grade}
                      </span>
                      <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                    </div>
                  </div>
                  <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">模考记录</h3>
            <span className="text-sm text-gray-400">{student.examRecords.length}次</span>
          </div>
          <div className="space-y-3">
            {student.examRecords.slice(0, 3).map((exam) => (
              <div
                key={exam.id}
                onClick={() => handleExamClick(exam)}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className={`w-2 h-2 rounded-full ${getSubjectColor(exam.subject).includes('blue') ? 'bg-blue-500' : getSubjectColor(exam.subject).includes('purple') ? 'bg-purple-500' : 'bg-red-500'}`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-1.5 py-0.5 text-xs rounded ${getSubjectColor(exam.subject)}`}>
                      {exam.subject}
                    </span>
                    <span className="text-sm text-gray-500">{exam.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-bold text-gray-900">{exam.score}</span>
                    <span className="text-sm text-gray-400">/{exam.total}</span>
                    <span className={`px-1.5 py-0.5 text-xs rounded ${gradeColors[exam.grade] || 'bg-gray-100 text-gray-600'}`}>
                      {exam.grade}
                    </span>
                  </div>
                  <div className="relative h-1.5 bg-gray-200 rounded-full mt-2 overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                      style={{ width: `${(exam.score / exam.total) * 100}%` }}
                    />
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </div>
            ))}
          </div>
          {student.examRecords.length > 3 && (
            <button className="w-full mt-3 py-2 text-sm text-blue-500 hover:text-blue-600 flex items-center justify-center gap-1">
              <span>查看全部{student.examRecords.length}次记录</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">最近上课记录</h3>
          <div className="space-y-3">
            {student.classRecords.map((classItem) => (
              <div
                key={classItem.id}
                onClick={() => navigate(`/students/${student.id}/class/${classItem.id}`)}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 text-xs rounded ${getSubjectColor(classItem.subject)}`}>
                        {classItem.subject}
                      </span>
                      <span className="text-sm text-gray-500">{classItem.date}</span>
                    </div>
                    <span className="text-sm text-gray-400">{classItem.teacherName}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-sm text-gray-400">{classItem.startTime}</span>
                    <div className="flex-1 relative h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                        style={{ width: '100%' }}
                      />
                    </div>
                    <span className="text-sm text-gray-400">{classItem.endTime}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-400">上课时长</span>
                    <span className="text-sm font-medium text-blue-600">{classItem.duration}分钟</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {showExamModal && selectedExam && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-2xl max-h-[85vh] overflow-y-auto animate-slide-up">
            <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 text-xs rounded ${getSubjectColor(selectedExam.subject)}`}>
                    {selectedExam.subject}
                  </span>
                  <span className={`px-2 py-0.5 text-xs rounded ${gradeColors[selectedExam.grade] || 'bg-gray-100 text-gray-600'}`}>
                    {selectedExam.grade}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mt-1">模拟考试详情</h3>
                <p className="text-sm text-gray-400">{selectedExam.date} · {selectedExam.duration}</p>
              </div>
              <button
                onClick={() => setShowExamModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <span className="text-gray-500 text-lg">×</span>
              </button>
            </div>

            <div className="px-4 py-6">
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold text-blue-600">{selectedExam.score}</span>
                  <span className="text-gray-500 mb-1">/{selectedExam.total}</span>
                  <span className={`px-2 py-1 text-sm rounded ${gradeColors[selectedExam.grade] || 'bg-gray-100 text-gray-600'}`}>
                    {selectedExam.grade}
                  </span>
                </div>
                <div className="mt-3 relative h-3 bg-white rounded-full overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
                    style={{ width: `${(selectedExam.score / selectedExam.total) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {(selectedExam.score / selectedExam.total * 100).toFixed(1)}%得分率
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">试卷扫描</h4>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                  <FileText className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-900">查看原卷</p>
                  <p className="text-xs text-gray-400 mt-1">点击查看扫描文档</p>
                </div>
              </div>

              {selectedExam.analysis.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">错误点分析</h4>
                  <div className="space-y-2">
                    {selectedExam.analysis.map((item, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-yellow-50 rounded-xl p-4">
                <h4 className="font-medium text-yellow-700 mb-2">老师寄语</h4>
                <p className="text-sm text-yellow-800 italic">"{selectedExam.teacherNote}"</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
            <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">编辑学生信息</h3>
              <button
                onClick={closeEditModal}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="px-4 py-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">年级</label>
                  <select
                    value={editForm.grade}
                    onChange={(e) => setEditForm(prev => ({ ...prev, grade: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <optgroup label="初中">
                      <option value="1年级">1年级</option>
                      <option value="2年级">2年级</option>
                      <option value="3年级">3年级</option>
                      <option value="4年级">4年级</option>
                      <option value="5年级">5年级</option>
                      <option value="6年级">6年级</option>
                      <option value="7年级">7年级</option>
                      <option value="8年级">8年级</option>
                      <option value="9年级">9年级</option>
                    </optgroup>
                    <optgroup label="高中">
                      <option value="10年级" className="font-bold">10年级</option>
                      <option value="11年级" className="font-bold">11年级</option>
                      <option value="12年级" className="font-bold">12年级</option>
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">年龄</label>
                  <input
                    type="number"
                    value={editForm.age}
                    onChange={(e) => setEditForm(prev => ({ ...prev, age: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学校</label>
                <input
                  type="text"
                  value={editForm.school}
                  onChange={(e) => setEditForm(prev => ({ ...prev, school: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">考试局</label>
                <select
                  value={editForm.examBoard}
                  onChange={(e) => setEditForm(prev => ({ ...prev, examBoard: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {allExamBoards.map(board => (
                    <option key={board} value={board}>{board}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">目前情况</label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">科目进度</label>
                
                <div className="space-y-3">
                  {editForm.subjectProgress.map((item) => (
                    <div key={item.subject} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="relative subject-dropdown-container">
                        <button
                          onClick={() => setShowAddSubjectDropdown(!showAddSubjectDropdown)}
                          className={`px-2 py-1 text-xs rounded-full ${getSubjectColor(item.subject)} cursor-pointer`}
                        >
                          {item.subject}
                        </button>
                        {showAddSubjectDropdown && (
                          <div className="absolute left-0 top-full mt-2 w-36 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-10">
                            {availableSubjects.map(subject => (
                              <button
                                key={subject}
                                onClick={() => {
                                  removeSubject(item.subject);
                                  addSubject(subject);
                                  setShowAddSubjectDropdown(false);
                                }}
                                className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${getSubjectColor(subject)}`}
                              >
                                {subject}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500">目标等级</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={item.target}
                          onChange={(e) => updateSubjectTarget(item.subject, e.target.value)}
                          className="px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="A*">目标 A*</option>
                          <option value="A">目标 A</option>
                          <option value="B">目标 B</option>
                          <option value="C">目标 C</option>
                        </select>
                        <button
                          onClick={() => removeSubject(item.subject)}
                          className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition-colors"
                        >
                          <X className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      if (availableSubjects.length > 0) {
                        const randomSubject = availableSubjects[Math.floor(Math.random() * availableSubjects.length)];
                        addSubject(randomSubject);
                      }
                    }}
                    disabled={availableSubjects.length === 0}
                    className="w-full flex items-center justify-center gap-1 px-3 py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                    添加科目
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={closeEditModal}
                  className="flex-1 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}