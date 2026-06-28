import { subjects } from '@/data/teachers';

interface SubjectFilterProps {
  selectedSubject: string;
  onSelect: (subject: string) => void;
}

export default function SubjectFilter({ selectedSubject, onSelect }: SubjectFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
      {subjects.map((subject) => (
        <button
          key={subject}
          onClick={() => onSelect(subject)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
            selectedSubject === subject
              ? 'bg-gray-900 text-white shadow-md'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {subject}
        </button>
      ))}
    </div>
  );
}