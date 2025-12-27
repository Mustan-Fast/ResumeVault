/**
 * Dashboard Page Component
 * 
 * User dashboard showing all resumes with actions.
 * Allows creating, editing, deleting, and downloading resumes.
 */

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { resumeAPI } from '../api/axios';
import ResumeCard from '../components/resume/ResumeCard';
import Button from '../components/common/Button';
import { 
  FiPlus, 
  FiFileText, 
  FiLoader, 
  FiAlertCircle,
  FiUser,
  FiMail,
  FiCalendar
} from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // State
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch user's resumes on mount
   */
  useEffect(() => {
    fetchResumes();
  }, []);

  /**
   * Fetch resumes from API
   */
  const fetchResumes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await resumeAPI.getAll();
      setResumes(response.data.data);
    } catch (err) {
      console.error('Error fetching resumes:', err);
      setError(err.message || 'Failed to load resumes');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle resume deletion
   */
  const handleDelete = async (id) => {
    try {
      await resumeAPI.delete(id);
      setResumes(prev => prev.filter(r => r._id !== id));
      toast.success('Resume deleted successfully');
    } catch (err) {
      console.error('Error deleting resume:', err);
      toast.error(err.message || 'Failed to delete resume');
    }
  };

  /**
   * Handle PDF download
   */
  const handleDownload = async (id) => {
    try {
      const response = await resumeAPI.generatePDF(id);
      
      // Create blob from response
      const blob = new Blob([response.data], { type: 'application/pdf' });
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from content-disposition header or use default
      const contentDisposition = response.headers['content-disposition'];
      let filename = 'resume.pdf';
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match) filename = match[1];
      }
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('PDF downloaded successfully');
    } catch (err) {
      console.error('Error downloading PDF:', err);
      toast.error(err.message || 'Failed to download PDF');
    }
  };

  /**
   * Handle resume duplication
   */
  const handleDuplicate = async (id) => {
    try {
      const response = await resumeAPI.duplicate(id);
      setResumes(prev => [response.data.data, ...prev]);
      toast.success('Resume duplicated successfully');
    } catch (err) {
      console.error('Error duplicating resume:', err);
      toast.error(err.message || 'Failed to duplicate resume');
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
              <p className="mt-1 text-gray-500">
                Manage and download your professional resumes
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link to="/resume/new">
                <Button variant="primary" icon={<FiPlus className="w-5 h-5" />}>
                  Create New Resume
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* User Info Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <FiUser className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
              <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-gray-500">
                <span className="flex items-center">
                  <FiMail className="w-4 h-4 mr-1" />
                  {user?.email}
                </span>
                <span className="flex items-center">
                  <FiCalendar className="w-4 h-4 mr-1" />
                  Member since {formatDate(user?.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          // Loading State
          <div className="flex flex-col items-center justify-center py-16">
            <FiLoader className="w-10 h-10 animate-spin text-primary-600 mb-4" />
            <p className="text-gray-500">Loading your resumes...</p>
          </div>
        ) : error ? (
          // Error State
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <FiAlertCircle className="w-10 h-10 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-700 mb-2">
              Error Loading Resumes
            </h3>
            <p className="text-red-600 mb-4">{error}</p>
            <Button variant="outline" onClick={fetchResumes}>
              Try Again
            </Button>
          </div>
        ) : resumes.length === 0 ? (
          // Empty State
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiFileText className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Resumes Yet
            </h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Create your first resume to get started. Choose from our professional templates designed for students, professionals, and workers.
            </p>
            <Link to="/resume/new">
              <Button variant="primary" icon={<FiPlus className="w-5 h-5" />}>
                Create Your First Resume
              </Button>
            </Link>
          </div>
        ) : (
          // Resumes Grid
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {resumes.map(resume => (
              <ResumeCard
                key={resume._id}
                resume={resume}
                onDelete={handleDelete}
                onDownload={handleDownload}
                onDuplicate={handleDuplicate}
              />
            ))}
          </div>
        )}

        {/* Stats */}
        {!loading && !error && resumes.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-500">
            You have {resumes.length} resume{resumes.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
