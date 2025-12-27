/**
 * Professional Template Component
 * 
 * Classic professional resume template suitable for experienced professionals.
 * Clean, traditional layout with emphasis on work experience.
 */

import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGlobe } from 'react-icons/fi';

const ProfessionalTemplate = ({ data }) => {
  const { personalInfo, summary, education, experience, skills, projects, certifications, languages } = data;

  return (
    <div className="bg-white min-h-full font-sans text-gray-800" style={{ fontSize: '11px', lineHeight: '1.5' }}>
      {/* Header */}
      <div className="text-center border-b-4 border-blue-700 pb-4 mb-4">
        <h1 className="text-2xl font-bold text-blue-800 mb-1">
          {personalInfo?.fullName || 'Your Name'}
        </h1>
        
        {/* Contact Info */}
        <div className="flex flex-wrap justify-center gap-3 text-gray-600" style={{ fontSize: '10px' }}>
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
              {personalInfo.city}{personalInfo.country ? `, ${personalInfo.country}` : ''}
            </span>
          )}
        </div>
        
        {/* Links */}
        <div className="flex flex-wrap justify-center gap-3 text-gray-500 mt-1" style={{ fontSize: '10px' }}>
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

      {/* Summary */}
      {summary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
            Professional Experience
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                <span className="text-gray-500 text-xs">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate || 'Present'}
                </span>
              </div>
              <p className="text-gray-600 italic">
                {exp.company}{exp.location ? ` | ${exp.location}` : ''}
              </p>
              {exp.description && (
                <p className="text-gray-700 mt-1">{exp.description}</p>
              )}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="list-disc list-inside mt-1 text-gray-700">
                  {exp.highlights.filter(h => h).map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">
                  {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
                </h3>
                <span className="text-gray-500 text-xs">
                  {edu.startDate} - {edu.endDate || 'Present'}
                </span>
              </div>
              <p className="text-gray-600">{edu.institution}</p>
              {edu.grade && (
                <p className="text-gray-500 text-xs">Grade: {edu.grade}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs"
              >
                {skill.name}{skill.level ? ` (${skill.level})` : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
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
              {project.link && (
                <p className="text-blue-600 text-xs">{project.link}</p>
              )}
              {project.description && (
                <p className="text-gray-700 mt-1">{project.description}</p>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <p className="text-gray-500 text-xs mt-1">
                  <span className="font-medium">Technologies:</span> {project.technologies.filter(t => t).join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
            Certifications
          </h2>
          {certifications.map((cert, index) => (
            <div key={index} className="mb-1">
              <span className="font-semibold text-gray-900">{cert.name}</span>
              {cert.issuer && <span className="text-gray-600"> - {cert.issuer}</span>}
              {cert.date && <span className="text-gray-500 text-xs"> ({cert.date})</span>}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-blue-800 uppercase tracking-wide border-b border-blue-200 pb-1 mb-2">
            Languages
          </h2>
          <div className="flex flex-wrap gap-3">
            {languages.map((lang, index) => (
              <span key={index} className="text-gray-700">
                {lang.language} <span className="text-gray-500">({lang.proficiency})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalTemplate;
