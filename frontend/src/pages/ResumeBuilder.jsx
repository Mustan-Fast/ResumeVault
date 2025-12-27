/**
 * Resume Builder Page Component
 * 
 * Main page for creating and editing resumes.
 * Includes form, live preview, and save/download functionality.
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { resumeAPI } from '../api/axios';
import ResumeForm from '../components/resume/ResumeForm';
import ResumePreview from '../components/resume/ResumePreview';
import Button from '../components/common/Button';
import { 
  FiSave, 
  FiDownload, 
  FiArrowLeft, 
  FiLoader, 
  FiEye,
  FiEdit,
  FiAlertCircle
} from 'react-icons/fi';
import toast from 'react-hot-toast';

/**
 * Initial empty resume data structure
 */
const getInitialData = (email = '') => ({
  title: '',
  template: 'professional',
  personalInfo: {
    fullName: '',
    email: email,
    phone: '',
    address: '',
    city: '',
    country: '',
    linkedIn: '',
    website: '',
    github: ''
  },
  summary: '',
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  interests: [],
  references: []
});

const ResumeBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // State
  const [formData, setFormData] = useState(getInitialData(user?.email));
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview' for mobile
  const [hasChanges, setHasChanges] = useState(false);
  
  // Check if editing existing resume
  const isEditing = !!id && id !== 'new';

  /**
   * Fetch resume data if editing
   */
  useEffect(() => {
    if (isEditing) {
      fetchResume();
    }
  }, [id]);

  /**
   * Track changes
   */
  useEffect(() => {
    setHasChanges(true);
  }, [formData]);

  /**
   * Fetch existing resume
   */
  const fetchResume = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await resumeAPI.getOne(id);
      setFormData(response.data.data);
      setHasChanges(false);
    } catch (err) {
      console.error('Error fetching resume:', err);
      setError(err.message || 'Failed to load resume');
      toast.error('Failed to load resume');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle form data change
   */
  const handleFormChange = (newData) => {
    setFormData(newData);
  };

  /**
   * Validate form before saving
   */
  const validateForm = () => {
    const errors = {};
    
    if (!formData.title?.trim()) {
      errors.title = 'Resume title is required';
    }
    
    if (!formData.personalInfo?.fullName?.trim()) {
      errors['personalInfo.fullName'] = 'Full name is required';
    }
    
    if (!formData.personalInfo?.email?.trim()) {
      errors['personalInfo.email'] = 'Email is required';
    }
    
    return errors;
  };

  /**
   * Clean form data - remove empty array items to avoid validation errors
   */
  const cleanFormData = (data) => {
    return {
      ...data,
      education: (data.education || []).filter(e => e.institution?.trim() && e.degree?.trim() && e.startDate?.trim()),
      experience: (data.experience || []).filter(e => e.company?.trim() && e.position?.trim() && e.startDate?.trim()),
      skills: (data.skills || []).filter(s => s.name?.trim()),
      projects: (data.projects || []).filter(p => p.name?.trim()),
      certifications: (data.certifications || []).filter(c => c.name?.trim()),
      languages: (data.languages || []).filter(l => l.language?.trim()),
      interests: (data.interests || []).filter(i => i?.trim()),
      references: (data.references || []).filter(r => r.name?.trim())
    };
  };

  /**
   * Save resume
   */
  const handleSave = async () => {
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      const firstError = Object.values(errors)[0];
      toast.error(firstError);
      return;
    }
    
    setSaving(true);
    const cleanedData = cleanFormData(formData);
    
    try {
      if (isEditing) {
        await resumeAPI.update(id, cleanedData);
        toast.success('Resume updated successfully');
      } else {
        const response = await resumeAPI.create(cleanedData);
        toast.success('Resume created successfully');
        // Navigate to edit mode with new ID
        navigate(`/resume/${response.data.data._id}`, { replace: true });
      }
      setHasChanges(false);
    } catch (err) {
      console.error('Error saving resume:', err);
      toast.error(err.message || 'Failed to save resume');
    } finally {
      setSaving(false);
    }
  };

  /**
   * Download as PDF
   */
  const handleDownload = async () => {
    // Save first if there are changes
    if (hasChanges || !isEditing) {
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        toast.error('Please fill in required fields before downloading');
        return;
      }
      
      setSaving(true);
      const cleanedData = cleanFormData(formData);
      try {
        let resumeId = id;
        
        if (!isEditing) {
          const response = await resumeAPI.create(cleanedData);
          resumeId = response.data.data._id;
          navigate(`/resume/${resumeId}`, { replace: true });
        } else {
          await resumeAPI.update(id, cleanedData);
        }
        
        setHasChanges(false);
        
        // Now download
        setDownloading(true);
        const pdfResponse = await resumeAPI.generatePDF(resumeId);
        
        const blob = new Blob([pdfResponse.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${formData.personalInfo?.fullName?.replace(/\s+/g, '_') || 'Resume'}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        toast.success('PDF downloaded successfully');
      } catch (err) {
        console.error('Error:', err);
        toast.error(err.message || 'Failed to download PDF');
      } finally {
        setSaving(false);
        setDownloading(false);
      }
      return;
    }
    
    // Just download if no changes and editing
    setDownloading(true);
    try {
      const response = await resumeAPI.generatePDF(id);
      
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${formData.personalInfo?.fullName?.replace(/\s+/g, '_') || 'Resume'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('PDF downloaded successfully');
    } catch (err) {
      console.error('Error downloading PDF:', err);
      toast.error(err.message || 'Failed to download PDF');
    } finally {
      setDownloading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FiLoader className="w-10 h-10 animate-spin text-primary-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-md w-full text-center">
          <FiAlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Resume</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Button variant="primary" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Back button and title */}
            <div className="flex items-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="mr-4 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <FiArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  {isEditing ? 'Edit Resume' : 'Create New Resume'}
                </h1>
                {formData.title && (
                  <p className="text-sm text-gray-500">{formData.title}</p>
                )}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-3">
              {/* Mobile tab switcher */}
              <div className="lg:hidden flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('edit')}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 ${
                    activeTab === 'edit'
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  <FiEdit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 ${
                    activeTab === 'preview'
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  <FiEye className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant="secondary"
                onClick={handleSave}
                loading={saving}
                disabled={downloading}
                icon={<FiSave className="w-4 h-4" />}
              >
                <span className="hidden sm:inline">Save</span>
              </Button>
              <Button
                variant="primary"
                onClick={handleDownload}
                loading={downloading}
                disabled={saving}
                icon={<FiDownload className="w-4 h-4" />}
              >
                <span className="hidden sm:inline">Download PDF</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="lg:grid lg:grid-cols-2 lg:gap-6">
          {/* Form Section */}
          <div className={`${activeTab === 'preview' ? 'hidden lg:block' : ''}`}>
            <ResumeForm
              formData={formData}
              onChange={handleFormChange}
            />
          </div>

          {/* Preview Section */}
          <div className={`${activeTab === 'edit' ? 'hidden lg:block' : ''} lg:sticky lg:top-24 lg:self-start`}>
            <ResumePreview
              data={formData}
              template={formData.template}
            />
          </div>
        </div>
      </div>

      {/* Unsaved changes indicator */}
      {hasChanges && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full shadow-lg text-sm font-medium z-50">
          You have unsaved changes
        </div>
      )}
    </div>
  );
};

export default ResumeBuilder;
