import { GraduationCap, Users, FileText, TrendingUp } from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';

import React, { useEffect, useState } from 'react';


// ...existing code...

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

const AnimatedNumber: React.FC<{
  end: number;
  duration?: number;
  decimals?: number;
  className?: string;
  suffix?: string;
}> = ({ end, duration = 1500, decimals = 0, className = '', suffix = '' }) => {
  const [value, setValue] = useState<number>(1);

  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();
    const startValue = 1;
    const change = end - startValue;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = startValue + change * progress;
      setValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString();

  return (
    <div className={className}>
      {formatted}
      {suffix}
    </div>
  );
};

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
      <div className="absolute inset-0 bg-gradient-to-br from-black-900 via-black-800 to-black-900 transition-colors duration-500">
        <ThreeBackground />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-6 py-20 md:py-24">
          <div className="text-center mb-30">
            <div className="flex justify-center mb-6">
              <div className="w-30 h-30 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-2xl">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-10xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-blue-400 to-blue-400 bg-clip-text text-transparent">
              Student Management Dashboard
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              A modern, intuitive platform to manage student information efficiently.
              Search, filter, and organize student records with ease.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('students')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-600 hover:from-blue-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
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
                className="
                  group relative overflow-hidden
                  bg-gray-800 rounded-xl p-8 border border-gray-700
                  shadow-lg transition-all duration-500 transform
                  hover:-translate-y-2 hover:shadow-2xl
                "
              >
                {/* Background overlay for top-to-bottom color transition */}
                <div
                  className="
                    absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-700
                    opacity-0 group-hover:opacity-100
                    transition-opacity duration-500 ease-in-out
                  "
                ></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-start">
                  <div
                    className="
                      w-14 h-14 rounded-full flex items-center justify-center mb-4
                      bg-gradient-to-br from-blue-500 to-blue-600
                      transition-all duration-500 group-hover:from-white group-hover:to-white
                    "
                  >
                    <feature.icon
                      className="
                        w-7 h-7 text-white
                        transition-colors duration-500
                        group-hover:text-blue-600
                      "
                    />
                  </div>
                  <h3
                    className="
                      text-xl font-bold text-white mb-3
                      transition-colors duration-500
                      group-hover:text-white
                    "
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="
                      text-gray-400
                      transition-colors duration-500
                      group-hover:text-gray-100
                    "
                  >
                    {feature.description}
                  </p>
                </div>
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
                  <AnimatedNumber
                    end={1000}
                    duration={1800}
                    className="text-4xl font-bold text-blue-500 mb-2"
                    suffix="+"
                  />
                  <div className="text-white mb-8">Students Managed</div>
                </div>

                <div>
                  <AnimatedNumber
                    end={50}
                    duration={1400}
                    className="text-4xl font-bold text-blue-500 mb-2"
                    suffix="+"
                  />
                  <div className="text-white mb-8">Departments</div>
                </div>

                <div>
                  <AnimatedNumber
                    end={99.9}
                    duration={2000}
                    decimals={1}
                    className="text-4xl font-bold text-blue-500 mb-2"
                    suffix="%"
                  />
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