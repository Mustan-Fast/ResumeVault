/**
 * Resume Form Component
 * 
 * Multi-section form for creating and editing resumes.
 * Includes all resume fields organized by category.
 */

import { useState } from 'react';
import Input from '../common/Input';
import TextArea from '../common/TextArea';
import Button from '../common/Button';
import { 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiLinkedin, 
  FiGlobe, 
  FiGithub,
  FiPlus,
  FiTrash2,
  FiChevronDown,
  FiChevronUp
} from 'react-icons/fi';

/**
 * Section Header Component
 */
const SectionHeader = ({ title, isOpen, onToggle, count }) => (
  <button
    type="button"
    onClick={onToggle}
    className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
  >
    <div className="flex items-center">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {count > 0 && (
        <span className="ml-2 px-2 py-0.5 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
          {count}
        </span>
      )}
    </div>
    {isOpen ? (
      <FiChevronUp className="w-5 h-5 text-gray-500" />
    ) : (
      <FiChevronDown className="w-5 h-5 text-gray-500" />
    )}
  </button>
);

/**
 * ResumeForm Component
 */
const ResumeForm = ({ formData, onChange, errors = {} }) => {
  // Section visibility state
  const [openSections, setOpenSections] = useState({
    personal: true,
    summary: true,
    education: true,
    experience: true,
    skills: true,
    projects: false,
    certifications: false,
    languages: false
  });

  /**
   * Toggle section visibility
   */
  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  /**
   * Handle personal info change
   */
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...formData,
      personalInfo: {
        ...formData.personalInfo,
        [name]: value
      }
    });
  };

  /**
   * Handle array field add
   */
  const handleArrayAdd = (field, template) => {
    onChange({
      ...formData,
      [field]: [...(formData[field] || []), template]
    });
  };

  /**
   * Handle array field remove
   */
  const handleArrayRemove = (field, index) => {
    onChange({
      ...formData,
      [field]: formData[field].filter((_, i) => i !== index)
    });
  };

  /**
   * Handle array field update
   */
  const handleArrayChange = (field, index, key, value) => {
    const updated = [...formData[field]];
    updated[index] = { ...updated[index], [key]: value };
    onChange({
      ...formData,
      [field]: updated
    });
  };

  /**
   * Handle skills array change
   */
  const handleSkillChange = (index, key, value) => {
    handleArrayChange('skills', index, key, value);
  };

  return (
    <div className="space-y-6">
      {/* Resume Title & Template */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Resume Title"
            name="title"
            value={formData.title || ''}
            onChange={(e) => onChange({ ...formData, title: e.target.value })}
            placeholder="e.g., Software Developer Resume"
            error={errors.title}
            required
          />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Template <span className="text-red-500">*</span>
            </label>
            <select
              name="template"
              value={formData.template || 'professional'}
              onChange={(e) => onChange({ ...formData, template: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white"
            >
              <option value="professional">Professional</option>
              <option value="student">Student</option>
              <option value="worker">Worker</option>
            </select>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Personal Information" 
          isOpen={openSections.personal}
          onToggle={() => toggleSection('personal')}
        />
        {openSections.personal && (
          <div className="p-6 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="fullName"
                value={formData.personalInfo?.fullName || ''}
                onChange={handlePersonalChange}
                placeholder="John Doe"
                icon={<FiUser className="w-5 h-5" />}
                error={errors['personalInfo.fullName']}
                required
              />
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.personalInfo?.email || ''}
                onChange={handlePersonalChange}
                placeholder="john@example.com"
                icon={<FiMail className="w-5 h-5" />}
                error={errors['personalInfo.email']}
                required
              />
              <Input
                label="Phone"
                type="tel"
                name="phone"
                value={formData.personalInfo?.phone || ''}
                onChange={handlePersonalChange}
                placeholder="+1 (555) 123-4567"
                icon={<FiPhone className="w-5 h-5" />}
              />
              <Input
                label="Address"
                name="address"
                value={formData.personalInfo?.address || ''}
                onChange={handlePersonalChange}
                placeholder="123 Main Street"
                icon={<FiMapPin className="w-5 h-5" />}
              />
              <Input
                label="City"
                name="city"
                value={formData.personalInfo?.city || ''}
                onChange={handlePersonalChange}
                placeholder="New York"
              />
              <Input
                label="Country"
                name="country"
                value={formData.personalInfo?.country || ''}
                onChange={handlePersonalChange}
                placeholder="USA"
              />
              <Input
                label="LinkedIn"
                name="linkedIn"
                value={formData.personalInfo?.linkedIn || ''}
                onChange={handlePersonalChange}
                placeholder="linkedin.com/in/johndoe"
                icon={<FiLinkedin className="w-5 h-5" />}
              />
              <Input
                label="Website"
                name="website"
                value={formData.personalInfo?.website || ''}
                onChange={handlePersonalChange}
                placeholder="johndoe.com"
                icon={<FiGlobe className="w-5 h-5" />}
              />
              <Input
                label="GitHub"
                name="github"
                value={formData.personalInfo?.github || ''}
                onChange={handlePersonalChange}
                placeholder="github.com/johndoe"
                icon={<FiGithub className="w-5 h-5" />}
              />
            </div>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Professional Summary" 
          isOpen={openSections.summary}
          onToggle={() => toggleSection('summary')}
        />
        {openSections.summary && (
          <div className="p-6 border-t border-gray-100">
            <TextArea
              label="Summary / Objective"
              name="summary"
              value={formData.summary || ''}
              onChange={(e) => onChange({ ...formData, summary: e.target.value })}
              placeholder="Write a brief professional summary or objective statement..."
              rows={4}
              helperText="2-4 sentences about your professional background and goals"
            />
          </div>
        )}
      </div>

      {/* Education */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Education" 
          isOpen={openSections.education}
          onToggle={() => toggleSection('education')}
          count={formData.education?.length || 0}
        />
        {openSections.education && (
          <div className="p-6 border-t border-gray-100">
            {formData.education?.map((edu, index) => (
              <div key={index} className="mb-6 p-4 bg-gray-50 rounded-lg relative">
                <button
                  type="button"
                  onClick={() => handleArrayRemove('education', index)}
                  className="absolute top-4 right-4 p-1 text-red-500 hover:bg-red-100 rounded transition-colors duration-200"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                  <Input
                    label="Institution"
                    value={edu.institution || ''}
                    onChange={(e) => handleArrayChange('education', index, 'institution', e.target.value)}
                    placeholder="University of Example"
                    required
                  />
                  <Input
                    label="Degree"
                    value={edu.degree || ''}
                    onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)}
                    placeholder="Bachelor of Science"
                    required
                  />
                  <Input
                    label="Field of Study"
                    value={edu.field || ''}
                    onChange={(e) => handleArrayChange('education', index, 'field', e.target.value)}
                    placeholder="Computer Science"
                  />
                  <Input
                    label="Grade / GPA"
                    value={edu.grade || ''}
                    onChange={(e) => handleArrayChange('education', index, 'grade', e.target.value)}
                    placeholder="3.8 / 4.0"
                  />
                  <Input
                    label="Start Date"
                    value={edu.startDate || ''}
                    onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)}
                    placeholder="Sep 2018"
                    required
                  />
                  <Input
                    label="End Date"
                    value={edu.endDate || ''}
                    onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)}
                    placeholder="May 2022 or Present"
                  />
                </div>
                <div className="mt-4 pr-10">
                  <TextArea
                    label="Description"
                    value={edu.description || ''}
                    onChange={(e) => handleArrayChange('education', index, 'description', e.target.value)}
                    placeholder="Relevant coursework, achievements, activities..."
                    rows={2}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => handleArrayAdd('education', {
                institution: '',
                degree: '',
                field: '',
                startDate: '',
                endDate: '',
                grade: '',
                description: ''
              })}
              icon={<FiPlus className="w-4 h-4" />}
            >
              Add Education
            </Button>
          </div>
        )}
      </div>

      {/* Experience */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Work Experience" 
          isOpen={openSections.experience}
          onToggle={() => toggleSection('experience')}
          count={formData.experience?.length || 0}
        />
        {openSections.experience && (
          <div className="p-6 border-t border-gray-100">
            {formData.experience?.map((exp, index) => (
              <div key={index} className="mb-6 p-4 bg-gray-50 rounded-lg relative">
                <button
                  type="button"
                  onClick={() => handleArrayRemove('experience', index)}
                  className="absolute top-4 right-4 p-1 text-red-500 hover:bg-red-100 rounded transition-colors duration-200"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                  <Input
                    label="Company"
                    value={exp.company || ''}
                    onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)}
                    placeholder="Acme Corporation"
                    required
                  />
                  <Input
                    label="Position"
                    value={exp.position || ''}
                    onChange={(e) => handleArrayChange('experience', index, 'position', e.target.value)}
                    placeholder="Software Engineer"
                    required
                  />
                  <Input
                    label="Location"
                    value={exp.location || ''}
                    onChange={(e) => handleArrayChange('experience', index, 'location', e.target.value)}
                    placeholder="New York, NY"
                  />
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`current-${index}`}
                      checked={exp.current || false}
                      onChange={(e) => handleArrayChange('experience', index, 'current', e.target.checked)}
                      className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                    />
                    <label htmlFor={`current-${index}`} className="ml-2 text-sm text-gray-700">
                      Currently working here
                    </label>
                  </div>
                  <Input
                    label="Start Date"
                    value={exp.startDate || ''}
                    onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)}
                    placeholder="Jan 2020"
                    required
                  />
                  <Input
                    label="End Date"
                    value={exp.endDate || ''}
                    onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)}
                    placeholder="Dec 2023 or Present"
                    disabled={exp.current}
                  />
                </div>
                <div className="mt-4 pr-10">
                  <TextArea
                    label="Description"
                    value={exp.description || ''}
                    onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)}
                    placeholder="Describe your responsibilities and achievements..."
                    rows={3}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => handleArrayAdd('experience', {
                company: '',
                position: '',
                location: '',
                startDate: '',
                endDate: '',
                current: false,
                description: '',
                highlights: []
              })}
              icon={<FiPlus className="w-4 h-4" />}
            >
              Add Experience
            </Button>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Skills" 
          isOpen={openSections.skills}
          onToggle={() => toggleSection('skills')}
          count={formData.skills?.length || 0}
        />
        {openSections.skills && (
          <div className="p-6 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {formData.skills?.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={skill.name || ''}
                    onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                    placeholder="Skill name"
                    className="flex-1"
                  />
                  <select
                    value={skill.level || 'Intermediate'}
                    onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                    className="px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('skills', index)}
                    className="p-2 text-red-500 hover:bg-red-100 rounded transition-colors duration-200"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleArrayAdd('skills', { name: '', level: 'Intermediate' })}
                icon={<FiPlus className="w-4 h-4" />}
              >
                Add Skill
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Projects */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Projects" 
          isOpen={openSections.projects}
          onToggle={() => toggleSection('projects')}
          count={formData.projects?.length || 0}
        />
        {openSections.projects && (
          <div className="p-6 border-t border-gray-100">
            {formData.projects?.map((project, index) => (
              <div key={index} className="mb-6 p-4 bg-gray-50 rounded-lg relative">
                <button
                  type="button"
                  onClick={() => handleArrayRemove('projects', index)}
                  className="absolute top-4 right-4 p-1 text-red-500 hover:bg-red-100 rounded transition-colors duration-200"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                  <Input
                    label="Project Name"
                    value={project.name || ''}
                    onChange={(e) => handleArrayChange('projects', index, 'name', e.target.value)}
                    placeholder="My Awesome Project"
                    required
                  />
                  <Input
                    label="Link"
                    value={project.link || ''}
                    onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)}
                    placeholder="https://github.com/..."
                  />
                  <Input
                    label="Technologies"
                    value={project.technologies?.join(', ') || ''}
                    onChange={(e) => handleArrayChange('projects', index, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>
                <div className="mt-4 pr-10">
                  <TextArea
                    label="Description"
                    value={project.description || ''}
                    onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)}
                    placeholder="Describe the project and your role..."
                    rows={2}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => handleArrayAdd('projects', {
                name: '',
                description: '',
                technologies: [],
                link: ''
              })}
              icon={<FiPlus className="w-4 h-4" />}
            >
              Add Project
            </Button>
          </div>
        )}
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Certifications" 
          isOpen={openSections.certifications}
          onToggle={() => toggleSection('certifications')}
          count={formData.certifications?.length || 0}
        />
        {openSections.certifications && (
          <div className="p-6 border-t border-gray-100">
            {formData.certifications?.map((cert, index) => (
              <div key={index} className="mb-4 p-4 bg-gray-50 rounded-lg relative">
                <button
                  type="button"
                  onClick={() => handleArrayRemove('certifications', index)}
                  className="absolute top-4 right-4 p-1 text-red-500 hover:bg-red-100 rounded transition-colors duration-200"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pr-10">
                  <Input
                    label="Certification Name"
                    value={cert.name || ''}
                    onChange={(e) => handleArrayChange('certifications', index, 'name', e.target.value)}
                    placeholder="AWS Solutions Architect"
                    required
                  />
                  <Input
                    label="Issuing Organization"
                    value={cert.issuer || ''}
                    onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)}
                    placeholder="Amazon Web Services"
                  />
                  <Input
                    label="Date"
                    value={cert.date || ''}
                    onChange={(e) => handleArrayChange('certifications', index, 'date', e.target.value)}
                    placeholder="Jan 2023"
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => handleArrayAdd('certifications', {
                name: '',
                issuer: '',
                date: '',
                link: ''
              })}
              icon={<FiPlus className="w-4 h-4" />}
            >
              Add Certification
            </Button>
          </div>
        )}
      </div>

      {/* Languages */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader 
          title="Languages" 
          isOpen={openSections.languages}
          onToggle={() => toggleSection('languages')}
          count={formData.languages?.length || 0}
        />
        {openSections.languages && (
          <div className="p-6 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {formData.languages?.map((lang, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={lang.language || ''}
                    onChange={(e) => handleArrayChange('languages', index, 'language', e.target.value)}
                    placeholder="Language"
                    className="flex-1"
                  />
                  <select
                    value={lang.proficiency || 'Professional'}
                    onChange={(e) => handleArrayChange('languages', index, 'proficiency', e.target.value)}
                    className="px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Conversational">Conversational</option>
                    <option value="Professional">Professional</option>
                    <option value="Fluent">Fluent</option>
                    <option value="Native">Native</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('languages', index)}
                    className="p-2 text-red-500 hover:bg-red-100 rounded transition-colors duration-200"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleArrayAdd('languages', { language: '', proficiency: 'Professional' })}
                icon={<FiPlus className="w-4 h-4" />}
              >
                Add Language
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeForm;
