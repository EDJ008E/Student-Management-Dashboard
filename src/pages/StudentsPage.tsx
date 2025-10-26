import { useState, useMemo } from 'react';
import StudentList, { Student } from '../components/StudentList';
import SearchBar from '../components/SearchBar';
import { Users } from 'lucide-react';

interface StudentsPageProps {
  students: Student[];
  onDeleteStudent: (id: number) => void;
}

const StudentsPage = ({ students, onDeleteStudent }: StudentsPageProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');

  const departments = useMemo(() => {
    const depts = new Set(students.map((s) => s.department));
    return Array.from(depts).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        !filterDepartment || student.department === filterDepartment;

      return matchesSearch && matchesDepartment;
    });
  }, [students, searchTerm, filterDepartment]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">
              Student Directory
            </h1>
            <p className="text-gray-400">
              {filteredStudents.length} of {students.length} students
            </p>
          </div>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterDepartment={filterDepartment}
          onFilterChange={setFilterDepartment}
          departments={departments}
        />
      </div>

      <StudentList students={filteredStudents} onDelete={onDeleteStudent} />
    </div>
  );
};

export default StudentsPage;
