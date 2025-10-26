import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import StudentsPage from './pages/StudentsPage';
import AboutPage from './pages/AboutPage';
import AddStudentForm from './components/AddStudentForm';
import { Student } from './components/StudentList';
import studentsData from './data/students.json';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    setStudents(studentsData);
  }, []);

  const handleAddStudent = (newStudent: Omit<Student, 'id'>) => {
    const maxId = students.length > 0 ? Math.max(...students.map((s) => s.id)) : 0;
    const studentWithId = {
      ...newStudent,
      id: maxId + 1,
    };
    setStudents([...students, studentWithId]);
    setCurrentPage('students');
  };

  const handleDeleteStudent = (id: number) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'students':
        return <StudentsPage students={students} onDeleteStudent={handleDeleteStudent} />;
      case 'add-student':
        return <AddStudentForm onAddStudent={handleAddStudent} />;
      case 'about':
        return <AboutPage />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col transition-colors duration-300 dark">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
