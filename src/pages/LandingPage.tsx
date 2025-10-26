import { GraduationCap, Users, FileText, TrendingUp } from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

const LandingPage = ({ onNavigate }: LandingPageProps) => {
  const features = [
    {
      icon: Users,
      title: 'Student Management',
      description: 'Efficiently manage student records with easy-to-use interface',
    },
    {
      icon: FileText,
      title: 'Quick Search',
      description: 'Find students instantly with powerful search and filter options',
    },
    {
      icon: TrendingUp,
      title: 'Real-time Updates',
      description: 'Add, edit, and manage student data in real-time',
    },
  ];

  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 transition-colors duration-500">
        <ThreeBackground />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Student Management Dashboard
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              A modern, intuitive platform to manage student information efficiently.
              Search, filter, and organize student records with ease.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('students')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                View Students
              </button>
              <button
                onClick={() => onNavigate('add-student')}
                className="px-8 py-3 bg-gray-800 text-white font-semibold rounded-lg border-2 border-gray-600 hover:border-blue-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Add New Student
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-700"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <div className="bg-gray-800 rounded-2xl p-12 shadow-xl border border-gray-700 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-6">
                Start Managing Your Students Today
              </h2>
              <p className="text-white mb-8">
                Join thousands of educational institutions using our platform to streamline
                their student management process.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-2">
                    1000+
                  </div>
                  <div className="text-white mb-8">Students Managed</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-purple-400 mb-2">
                    50+
                  </div>
                  <div className="text-white mb-8">Departments</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-pink-400 mb-2">
                    99.9%
                  </div>
                  <div className="text-white mb-8">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
