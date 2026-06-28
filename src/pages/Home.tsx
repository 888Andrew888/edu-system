import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import TeacherCard from '@/components/TeacherCard';
import SubjectFilter from '@/components/SubjectFilter';
import SearchBar from '@/components/SearchBar';
import { api } from '@/api';

export default function Home() {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await api.teachers.getAll();
        setTeachers(data);
      } catch (error) {
        console.error('Failed to fetch teachers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const matchesSubject = selectedSubject === '全部' || teacher.subjects.includes(selectedSubject);
      const matchesSearch = searchQuery === '' || teacher.name.includes(searchQuery);
      return matchesSubject && matchesSearch;
    });
  }, [teachers, selectedSubject, searchQuery]);

  const handleTeacherClick = (teacherId: string) => {
    navigate(`/teacher/${teacherId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate('/')}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-900">优选老师</h1>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          <p className="text-gray-500 text-sm">为你的孩子找到最合适的老师</p>
          
          <div className="mt-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>

        <div className="mb-6">
          <SubjectFilter selectedSubject={selectedSubject} onSelect={setSelectedSubject} />
        </div>

        <div className="space-y-3">
          {filteredTeachers.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              teacher={teacher}
              onClick={() => handleTeacherClick(teacher.id)}
            />
          ))}
        </div>

        {filteredTeachers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无匹配的老师</p>
          </div>
        )}
      </div>
    </div>
  );
}