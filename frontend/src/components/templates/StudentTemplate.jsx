/**
 * Student Template Component
 * 
 * Modern resume template designed for students and fresh graduates.
 * Emphasizes education, projects, and skills.
 */

import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiGlobe } from 'react-icons/fi';

const StudentTemplate = ({ data }) => {
  const { personalInfo, summary, education, experience, skills, projects, certifications, interests } = data;

  return (
    <div className="bg-white min-h-full font-sans text-gray-800" style={{ fontSize: '11px', lineHeight: '1.5' }}>
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-5 -mx-4 -mt-4 mb-4">
        <h1 className="text-2xl font-bold mb-1">
          {personalInfo?.fullName || 'Your Name'}
        </h1>
        
        {/* Contact Info */}
        <div className="flex flex-wrap gap-3 text-purple-100" style={{ fontSize: '10px' }}>
          {personalInfo?.email && (
            <span className="flex items-center">
              <FiMail className="w-3 h-3 mr-1" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo?.phone && (
            <span className="flex items-center">
              <FiPhone className="w-3 h-3 mr-1" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo?.city && (
            <span className="flex items-center">
              <FiMapPin className="w-3 h-3 mr-1" />
              {personalInfo.city}
            </span>
          )}
        </div>
        
        {/* Links */}
        <div className="flex flex-wrap gap-3 text-purple-100 mt-1" style={{ fontSize: '10px' }}>
          {personalInfo?.github && (
            <span className="flex items-center">
              <FiGithub className="w-3 h-3 mr-1" />
              {personalInfo.github}
            </span>
          )}
          {personalInfo?.linkedIn && (
            <span className="flex items-center">
              <FiLinkedin className="w-3 h-3 mr-1" />
              {personalInfo.linkedIn}
            </span>
          )}
          {personalInfo?.website && (
            <span className="flex items-center">
              <FiGlobe className="w-3 h-3 mr-1" />
              {personalInfo.website}
            </span>
          )}
        </div>
      </div>

      {/* Objective */}
      {summary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Objective
          </h2>
          <p className="text-gray-700">{summary}</p>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                <span className="text-gray-500 text-xs">
                  {edu.startDate} - {edu.endDate || 'Present'}
                </span>
              </div>
              <p className="text-gray-700">
                {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
              </p>
              {edu.grade && (
                <p className="text-purple-600 text-xs font-medium">GPA/Grade: {edu.grade}</p>
              )}
              {edu.description && (
                <p className="text-gray-600 text-xs mt-1">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Projects
          </h2>
          {projects.map((project, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">{project.name}</h3>
                {project.startDate && (
                  <span className="text-gray-500 text-xs">
                    {project.startDate}{project.endDate ? ` - ${project.endDate}` : ''}
                  </span>
                )}
              </div>
              {project.description && (
                <p className="text-gray-700">{project.description}</p>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-purple-600 text-xs mt-1">
                  <span className="font-medium">Technologies:</span> {project.technologies.join(', ')}
                </p>
              )}
              {project.link && (
                <p className="text-gray-500 text-xs">{project.link}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Experience
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                <span className="text-gray-500 text-xs">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate || 'Present'}
                </span>
              </div>
              <p className="text-gray-600">{exp.company}</p>
              {exp.description && (
                <p className="text-gray-700 mt-1">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Certifications & Courses
          </h2>
          <div className="space-y-1">
            {certifications.map((cert, index) => (
              <div key={index}>
                <span className="font-medium text-gray-900">{cert.name}</span>
                {cert.issuer && <span className="text-gray-600"> - {cert.issuer}</span>}
                {cert.date && <span className="text-gray-500 text-xs"> ({cert.date})</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interests */}
      {interests && interests.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-purple-700 uppercase tracking-wide border-b-2 border-purple-200 pb-1 mb-2">
            Interests
          </h2>
          <p className="text-gray-700">{interests.filter(i => i).join(' • ')}</p>
        </div>
      )}
    </div>
  );
};

export default StudentTemplate;
