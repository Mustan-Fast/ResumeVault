/**
 * Worker Template Component
 * 
 * Practical resume template for skilled workers and technicians.
 * Emphasizes work history, skills, and certifications.
 */

import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGlobe, FiGithub } from 'react-icons/fi';

const WorkerTemplate = ({ data }) => {
  const { personalInfo, summary, education, experience, skills, projects, certifications, languages, references } = data;

  return (
    <div className="bg-white min-h-full font-sans text-gray-800" style={{ fontSize: '11px', lineHeight: '1.5' }}>
      {/* Header */}
      <div className="bg-gray-900 text-white px-6 py-5 -mx-4 -mt-4 mb-4">
        <h1 className="text-2xl font-bold mb-2">
          {personalInfo?.fullName || 'Your Name'}
        </h1>
        
        {/* Contact Info */}
        <div className="grid grid-cols-1 gap-1 text-gray-300" style={{ fontSize: '10px' }}>
          {personalInfo?.phone && (
            <span className="flex items-center">
              <FiPhone className="w-3 h-3 mr-2" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo?.email && (
            <span className="flex items-center">
              <FiMail className="w-3 h-3 mr-2" />
              {personalInfo.email}
            </span>
          )}
          {(personalInfo?.address || personalInfo?.city) && (
            <span className="flex items-center">
              <FiMapPin className="w-3 h-3 mr-2" />
              {personalInfo.address && `${personalInfo.address}, `}
              {personalInfo.city}
              {personalInfo.country && `, ${personalInfo.country}`}
            </span>
          )}
        </div>
        
        {/* Links */}
        <div className="flex flex-wrap gap-4 text-gray-400 mt-2" style={{ fontSize: '10px' }}>
          {personalInfo?.linkedIn && (
            <span className="flex items-center">
              <FiLinkedin className="w-3 h-3 mr-1" />
              {personalInfo.linkedIn}
            </span>
          )}
          {personalInfo?.github && (
            <span className="flex items-center">
              <FiGithub className="w-3 h-3 mr-1" />
              {personalInfo.github}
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
        <div className="mb-4 p-3 bg-gray-100 border-l-4 border-gray-900 rounded-r">
          <p className="text-gray-700 font-medium">{summary}</p>
        </div>
      )}

      {/* Key Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
            Key Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-900 text-white rounded text-xs font-medium"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Work History */}
      {experience && experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
            Work History
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-gray-600">
                    {exp.company}{exp.location ? `, ${exp.location}` : ''}
                  </p>
                </div>
                <span className="text-gray-500 text-xs font-medium bg-gray-100 px-2 py-1 rounded">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate || 'Present'}
                </span>
              </div>
              {exp.description && (
                <p className="text-gray-700 mt-2">{exp.description}</p>
              )}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                  {exp.highlights.filter(h => h).map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education & Training */}
      {education && education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
            Education & Training
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold text-gray-900">{edu.degree}</span>
                  {edu.field && <span className="text-gray-600"> in {edu.field}</span>}
                  <span className="text-gray-600"> - {edu.institution}</span>
                </div>
                <span className="text-gray-500 text-xs">
                  {edu.startDate}{edu.endDate ? ` - ${edu.endDate}` : ''}
                </span>
              </div>
              {edu.grade && (
                <p className="text-gray-500 text-xs mt-1">Grade: {edu.grade}</p>
              )}
              {edu.description && (
                <p className="text-gray-700 mt-1">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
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

      {/* Languages */}
      {languages && languages.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
            Languages
          </h2>
          <div className="flex flex-wrap gap-3">
            {languages.map((lang, index) => (
              <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded text-xs">
                {lang.language} <span className="text-gray-500">({lang.proficiency})</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Licenses & Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
            Licenses & Certifications
          </h2>
          <div className="grid grid-cols-1 gap-2">
            {certifications.map((cert, index) => (
              <div key={index} className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold text-gray-900">{cert.name}</span>
                  {cert.issuer && <span className="text-gray-600"> - {cert.issuer}</span>}
                </div>
                {cert.date && <span className="text-gray-500 text-xs">{cert.date}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* References */}
      <div className="mb-4">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b-2 border-gray-900 pb-1 mb-2">
          References
        </h2>
        {references && references.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {references.map((ref, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded">
                <p className="font-semibold text-gray-900">{ref.name}</p>
                {ref.position && (
                  <p className="text-gray-600 text-xs">
                    {ref.position}{ref.company ? ` at ${ref.company}` : ''}
                  </p>
                )}
                {ref.phone && (
                  <p className="text-gray-500 text-xs mt-1">
                    <FiPhone className="w-3 h-3 inline mr-1" />
                    {ref.phone}
                  </p>
                )}
                {ref.email && (
                  <p className="text-gray-500 text-xs">
                    <FiMail className="w-3 h-3 inline mr-1" />
                    {ref.email}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 italic">Available upon request</p>
        )}
      </div>
    </div>
  );
};

export default WorkerTemplate;
