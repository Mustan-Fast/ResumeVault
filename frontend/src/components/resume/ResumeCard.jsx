/**
 * Resume Card Component
 * 
 * Displays a single resume in the dashboard list.
 * Shows resume info and action buttons.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiEdit2, 
  FiTrash2, 
  FiDownload, 
  FiCopy, 
  FiMoreVertical,
  FiFileText,
  FiCalendar
} from 'react-icons/fi';

/**
 * Template badge colors
 */
const templateColors = {
  student: 'bg-purple-100 text-purple-800',
  professional: 'bg-blue-100 text-blue-800',
  worker: 'bg-gray-100 text-gray-800'
};

/**
 * ResumeCard Component
 * 
 * @param {Object} props - Component props
 * @param {Object} props.resume - Resume data
 * @param {Function} props.onDelete - Delete handler
 * @param {Function} props.onDownload - Download PDF handler
 * @param {Function} props.onDuplicate - Duplicate handler
 */
const ResumeCard = ({ resume, onDelete, onDownload, onDuplicate }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Handle download
  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await onDownload(resume._id);
    } finally {
      setIsDownloading(false);
    }
  };

  // Handle delete with confirmation
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      onDelete(resume._id);
    }
    setShowMenu(false);
  };

  // Handle duplicate
  const handleDuplicate = () => {
    onDuplicate(resume._id);
    setShowMenu(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
      {/* Card Header */}
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            {/* Icon */}
            <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <FiFileText className="w-6 h-6 text-primary-600" />
            </div>
            
            {/* Info */}
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {resume.title}
              </h3>
              <p className="text-sm text-gray-500 truncate">
                {resume.personalInfo?.fullName || 'No name set'}
              </p>
              <div className="flex items-center mt-2 space-x-3">
                {/* Template Badge */}
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${templateColors[resume.template] || templateColors.professional}`}>
                  {resume.template}
                </span>
                
                {/* Date */}
                <span className="flex items-center text-xs text-gray-400">
                  <FiCalendar className="w-3 h-3 mr-1" />
                  {formatDate(resume.updatedAt)}
                </span>
              </div>
            </div>
          </div>

          {/* Actions Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FiMoreVertical className="w-5 h-5" />
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <>
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowMenu(false)}
                />
                
                {/* Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-20 py-1">
                  <button
                    onClick={handleDuplicate}
                    className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <FiCopy className="w-4 h-4 mr-3" />
                    Duplicate
                  </button>
                  <button
                    onClick={handleDelete}
                    className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <FiTrash2 className="w-4 h-4 mr-3" />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <Link
          to={`/resume/${resume._id}`}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors duration-200"
        >
          <FiEdit2 className="w-4 h-4 mr-2" />
          Edit
        </Link>
        
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDownloading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Downloading...
            </>
          ) : (
            <>
              <FiDownload className="w-4 h-4 mr-2" />
              Download PDF
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;
