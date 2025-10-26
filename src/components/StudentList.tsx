import { Mail, Phone, User, BookOpen, Calendar, Trash2 } from 'lucide-react';

export interface Student {
  id: number;
  name: string;
  department: string;
  year: string;
  email: string;
  phone: string;
}

interface StudentListProps {
  students: Student[];
  onDelete: (id: number) => void;
}

const StudentList = ({ students, onDelete }: StudentListProps) => {
  if (students.length === 0) {
    return (
      <div className="text-center py-12">
        <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-400 text-lg">No students found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {students.map((student) => (
        <div
          key={student.id}
          className="bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-700"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2"></div>

          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {student.name}
                  </h3>
                  <p className="text-sm text-gray-400">ID: {student.id}</p>
                </div>
              </div>
              <button
                onClick={() => onDelete(student.id)}
                className="text-red-500 hover:text-red-400 transition-colors duration-200"
                aria-label="Delete student"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span className="text-sm">{student.department}</span>
              </div>

              <div className="flex items-center space-x-2 text-gray-300">
                <Calendar className="w-4 h-4 text-purple-500" />
                <span className="text-sm">{student.year}</span>
              </div>

              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="w-4 h-4 text-green-500" />
                <a
                  href={`mailto:${student.email}`}
                  className="text-sm hover:text-blue-400 transition-colors duration-200"
                >
                  {student.email}
                </a>
              </div>

              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="w-4 h-4 text-orange-500" />
                <a
                  href={`tel:${student.phone}`}
                  className="text-sm hover:text-blue-400 transition-colors duration-200"
                >
                  {student.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentList;
