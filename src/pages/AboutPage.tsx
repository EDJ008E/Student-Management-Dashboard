import { Info, Code, Palette, Zap } from 'lucide-react';

const AboutPage = () => {
  const technologies = [
    { name: 'React 18', description: 'Modern UI library with hooks' },
    { name: 'TypeScript', description: 'Type-safe JavaScript' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
    { name: 'Vite', description: 'Lightning-fast build tool' },
  ];

  const features = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Well-structured, maintainable, and documented code',
    },
    {
      icon: Palette,
      title: 'Beautiful Design',
      description: 'Modern UI with smooth light/dark mode transitions',
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Optimized for speed and efficiency',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Info className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">About This Project</h1>
        </div>

        <div className="bg-gray-800 rounded-xl shadow-lg p-8 mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">
            Student Management Dashboard
          </h2>
          <p className="text-gray-300 mb-4 leading-relaxed">
            A modern, frontend-only React application designed to efficiently manage student
            information. This dashboard demonstrates clean architecture, responsive design,
            and smooth user experience with support for both light and dark themes.
          </p>
          <p className="text-gray-300 leading-relaxed">
            The application uses mock JSON data to simulate a complete student management
            system with features like search, filtering, adding new students, and viewing
            detailed student information in an elegant card layout.
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white">
            Technologies Used
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-lg p-4 shadow-md border border-gray-700"
              >
                <h3 className="font-bold text-white mb-1">
                  {tech.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Project Highlights</h2>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Fully responsive design that works seamlessly on all devices</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Beautiful dark theme with modern styling</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Real-time search and filter functionality for efficient data navigation</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Form validation with clear error messaging</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Beautiful 3D animated background using canvas rendering</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Component-based architecture for maintainability and reusability</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
