/**
 * Home Page Component
 * 
 * Landing page for the Resume Builder application.
 * Shows features and call-to-action for new users.
 */

import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  FiFileText, 
  FiDownload, 
  FiEdit3, 
  FiUsers, 
  FiCheckCircle,
  FiArrowRight,
  FiStar
} from 'react-icons/fi';

const Home = () => {
  const { isAuthenticated } = useAuth();

  // Features list
  const features = [
    {
      icon: <FiFileText className="w-6 h-6" />,
      title: 'Multiple Templates',
      description: 'Choose from professional templates designed for students, professionals, and workers.'
    },
    {
      icon: <FiEdit3 className="w-6 h-6" />,
      title: 'Easy Editing',
      description: 'Intuitive form-based editor with real-time preview of your resume.'
    },
    {
      icon: <FiDownload className="w-6 h-6" />,
      title: 'PDF Download',
      description: 'Download your resume as a professionally formatted PDF document.'
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: 'Multiple Resumes',
      description: 'Create and manage multiple resumes for different job applications.'
    }
  ];

  // Template types
  const templates = [
    {
      name: 'Student',
      description: 'Perfect for students and fresh graduates',
      color: 'from-purple-500 to-indigo-600',
      features: ['Education focused', 'Projects section', 'Clean modern design']
    },
    {
      name: 'Professional',
      description: 'Ideal for experienced professionals',
      color: 'from-blue-500 to-blue-700',
      features: ['Experience focused', 'Skills highlight', 'Classic layout']
    },
    {
      name: 'Worker',
      description: 'Great for skilled workers and technicians',
      color: 'from-gray-700 to-gray-900',
      features: ['Work history focused', 'Certifications', 'References section']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Build Your Perfect
              <span className="block text-primary-200">Resume in Minutes</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto mb-8">
              Create professional, job-winning resumes with our easy-to-use builder. 
              Choose from multiple templates and download as PDF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl bg-white text-primary-700 hover:bg-primary-50 transition-colors duration-200 shadow-lg"
                >
                  Go to Dashboard
                  <FiArrowRight className="ml-2" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl bg-white text-primary-700 hover:bg-primary-50 transition-colors duration-200 shadow-lg"
                  >
                    Get Started Free
                    <FiArrowRight className="ml-2" />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl border-2 border-white/30 text-white hover:bg-white/10 transition-colors duration-200"
                  >
                    Login to Your Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Wave decoration */}
        <div className="relative h-16">
          <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
            <path 
              fill="#f9fafb" 
              d="M0,40 C480,80 960,0 1440,40 L1440,60 L0,60 Z"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Build a Great Resume
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our resume builder provides all the tools you need to create a professional resume that stands out.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Template
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We have templates designed for different career stages and industries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {templates.map((template, index) => (
              <div 
                key={index}
                className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200"
              >
                <div className={`bg-gradient-to-br ${template.color} p-6 text-white`}>
                  <h3 className="text-2xl font-bold mb-2">{template.name}</h3>
                  <p className="text-white/80">{template.description}</p>
                </div>
                <div className="bg-white p-6">
                  <ul className="space-y-3">
                    {template.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <FiCheckCircle className="w-5 h-5 text-green-500 mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className="w-8 h-8 text-yellow-400 fill-current" />
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build Your Resume?
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Join thousands of job seekers who have created winning resumes with our builder.
          </p>
          {!isAuthenticated && (
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200"
            >
              Create Your Resume Now
              <FiArrowRight className="ml-2" />
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center mr-2">
                <FiFileText className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-gray-900">Resume Builder</span>
            </div>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Resume Builder. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
