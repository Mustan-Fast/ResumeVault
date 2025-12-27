/**
 * PDF Generation Service
 * 
 * Uses Puppeteer to generate professional PDF resumes.
 * Renders HTML templates and converts them to PDF.
 */

const puppeteer = require('puppeteer');

/**
 * Generate PDF from resume data
 * @param {Object} resume - Resume document from database
 * @returns {Promise<Buffer>} - PDF buffer
 */
const generatePDF = async (resume) => {
  let browser = null;
  
  try {
    // Launch Puppeteer browser
    const launchOptions = {
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
        '--window-size=1920x1080'
      ]
    };

    // Use custom executable path if provided (for production/Render)
    if (process.env.PUPPETEER_EXECUTABLE_PATH) {
      launchOptions.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
    }

    browser = await puppeteer.launch(launchOptions);
    const page = await browser.newPage();

    // Generate HTML based on template type
    const html = generateHTML(resume);

    // Set page content
    await page.setContent(html, {
      waitUntil: 'networkidle0'
    });

    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '15mm',
        bottom: '20mm',
        left: '15mm'
      }
    });

    return pdfBuffer;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};

/**
 * Generate HTML content based on resume template
 * @param {Object} resume - Resume document
 * @returns {string} - HTML string
 */
const generateHTML = (resume) => {
  const { template } = resume;

  switch (template) {
    case 'student':
      return generateStudentTemplate(resume);
    case 'worker':
      return generateWorkerTemplate(resume);
    case 'professional':
    default:
      return generateProfessionalTemplate(resume);
  }
};

/**
 * Common CSS styles for all templates
 */
const getBaseStyles = () => `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
    background: white;
  }
  
  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
  }
  
  h1 {
    font-size: 28px;
    margin-bottom: 5px;
  }
  
  h2 {
    font-size: 16px;
    text-transform: uppercase;
    letter-spacing: 1px;
    border-bottom: 2px solid #333;
    padding-bottom: 5px;
    margin: 20px 0 15px 0;
  }
  
  h3 {
    font-size: 14px;
    margin-bottom: 3px;
  }
  
  p {
    font-size: 12px;
    margin-bottom: 5px;
  }
  
  .contact-info {
    font-size: 11px;
    color: #666;
    margin-bottom: 15px;
  }
  
  .contact-info span {
    margin-right: 15px;
  }
  
  .section {
    margin-bottom: 15px;
  }
  
  .entry {
    margin-bottom: 12px;
  }
  
  .entry-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  
  .entry-title {
    font-weight: bold;
    font-size: 13px;
  }
  
  .entry-date {
    font-size: 11px;
    color: #666;
  }
  
  .entry-subtitle {
    font-size: 12px;
    color: #555;
    font-style: italic;
  }
  
  .entry-description {
    font-size: 11px;
    color: #444;
    margin-top: 5px;
  }
  
  .skills-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
  }
  
  .skill-item {
    background: #f0f0f0;
    padding: 3px 10px;
    border-radius: 3px;
    font-size: 11px;
  }
  
  .summary {
    font-size: 12px;
    line-height: 1.5;
    color: #444;
    margin-bottom: 15px;
  }
  
  ul {
    margin-left: 20px;
    font-size: 11px;
  }
  
  li {
    margin-bottom: 3px;
  }
`;

/**
 * Generate Professional Template HTML
 */
const generateProfessionalTemplate = (resume) => {
  const { personalInfo, summary, education, experience, skills, certifications, languages } = resume;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${personalInfo.fullName} - Resume</title>
      <style>
        ${getBaseStyles()}
        
        .header {
          text-align: center;
          border-bottom: 3px solid #2c3e50;
          padding-bottom: 15px;
          margin-bottom: 20px;
        }
        
        h1 {
          color: #2c3e50;
        }
        
        h2 {
          color: #2c3e50;
          border-bottom-color: #2c3e50;
        }
        
        .two-column {
          display: flex;
          gap: 30px;
        }
        
        .main-column {
          flex: 2;
        }
        
        .side-column {
          flex: 1;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${personalInfo.fullName}</h1>
          <div class="contact-info">
            ${personalInfo.email ? `<span>📧 ${personalInfo.email}</span>` : ''}
            ${personalInfo.phone ? `<span>📱 ${personalInfo.phone}</span>` : ''}
            ${personalInfo.city ? `<span>📍 ${personalInfo.city}${personalInfo.country ? `, ${personalInfo.country}` : ''}</span>` : ''}
          </div>
          <div class="contact-info">
            ${personalInfo.linkedIn ? `<span>LinkedIn: ${personalInfo.linkedIn}</span>` : ''}
            ${personalInfo.website ? `<span>Website: ${personalInfo.website}</span>` : ''}
          </div>
        </div>

        ${summary ? `
          <div class="section">
            <h2>Professional Summary</h2>
            <p class="summary">${summary}</p>
          </div>
        ` : ''}

        ${experience && experience.length > 0 ? `
          <div class="section">
            <h2>Professional Experience</h2>
            ${experience.map(exp => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${exp.position}</span>
                  <span class="entry-date">${exp.startDate} - ${exp.current ? 'Present' : exp.endDate || 'Present'}</span>
                </div>
                <div class="entry-subtitle">${exp.company}${exp.location ? ` | ${exp.location}` : ''}</div>
                ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
                ${exp.highlights && exp.highlights.length > 0 ? `
                  <ul>
                    ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
                  </ul>
                ` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${education && education.length > 0 ? `
          <div class="section">
            <h2>Education</h2>
            ${education.map(edu => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${edu.degree}${edu.field ? ` in ${edu.field}` : ''}</span>
                  <span class="entry-date">${edu.startDate} - ${edu.endDate || 'Present'}</span>
                </div>
                <div class="entry-subtitle">${edu.institution}</div>
                ${edu.grade ? `<p class="entry-description">Grade: ${edu.grade}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${skills && skills.length > 0 ? `
          <div class="section">
            <h2>Skills</h2>
            <ul class="skills-list">
              ${skills.map(skill => `
                <li class="skill-item">${skill.name}${skill.level ? ` (${skill.level})` : ''}</li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        ${certifications && certifications.length > 0 ? `
          <div class="section">
            <h2>Certifications</h2>
            ${certifications.map(cert => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${cert.name}</span>
                  <span class="entry-date">${cert.date || ''}</span>
                </div>
                ${cert.issuer ? `<div class="entry-subtitle">${cert.issuer}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${languages && languages.length > 0 ? `
          <div class="section">
            <h2>Languages</h2>
            <ul class="skills-list">
              ${languages.map(lang => `
                <li class="skill-item">${lang.language} (${lang.proficiency})</li>
              `).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    </body>
    </html>
  `;
};

/**
 * Generate Student Template HTML
 */
const generateStudentTemplate = (resume) => {
  const { personalInfo, summary, education, experience, skills, projects, certifications, interests } = resume;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${personalInfo.fullName} - Resume</title>
      <style>
        ${getBaseStyles()}
        
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 25px;
          margin: -20px -20px 20px -20px;
          text-align: center;
        }
        
        .header h1 {
          color: white;
        }
        
        .header .contact-info {
          color: rgba(255,255,255,0.9);
        }
        
        h2 {
          color: #667eea;
          border-bottom-color: #667eea;
        }
        
        .project-tech {
          font-size: 10px;
          color: #667eea;
          margin-top: 3px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${personalInfo.fullName}</h1>
          <div class="contact-info">
            ${personalInfo.email ? `<span>📧 ${personalInfo.email}</span>` : ''}
            ${personalInfo.phone ? `<span>📱 ${personalInfo.phone}</span>` : ''}
            ${personalInfo.city ? `<span>📍 ${personalInfo.city}</span>` : ''}
          </div>
          <div class="contact-info">
            ${personalInfo.github ? `<span>GitHub: ${personalInfo.github}</span>` : ''}
            ${personalInfo.linkedIn ? `<span>LinkedIn: ${personalInfo.linkedIn}</span>` : ''}
            ${personalInfo.website ? `<span>Portfolio: ${personalInfo.website}</span>` : ''}
          </div>
        </div>

        ${summary ? `
          <div class="section">
            <h2>Objective</h2>
            <p class="summary">${summary}</p>
          </div>
        ` : ''}

        ${education && education.length > 0 ? `
          <div class="section">
            <h2>Education</h2>
            ${education.map(edu => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${edu.institution}</span>
                  <span class="entry-date">${edu.startDate} - ${edu.endDate || 'Present'}</span>
                </div>
                <div class="entry-subtitle">${edu.degree}${edu.field ? ` in ${edu.field}` : ''}</div>
                ${edu.grade ? `<p class="entry-description">GPA/Grade: ${edu.grade}</p>` : ''}
                ${edu.description ? `<p class="entry-description">${edu.description}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${projects && projects.length > 0 ? `
          <div class="section">
            <h2>Projects</h2>
            ${projects.map(proj => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${proj.name}</span>
                  <span class="entry-date">${proj.startDate || ''}${proj.endDate ? ` - ${proj.endDate}` : ''}</span>
                </div>
                ${proj.description ? `<p class="entry-description">${proj.description}</p>` : ''}
                ${proj.technologies && proj.technologies.length > 0 ? `
                  <p class="project-tech">Technologies: ${proj.technologies.join(', ')}</p>
                ` : ''}
                ${proj.link ? `<p class="project-tech">Link: ${proj.link}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${skills && skills.length > 0 ? `
          <div class="section">
            <h2>Technical Skills</h2>
            <ul class="skills-list">
              ${skills.map(skill => `
                <li class="skill-item">${skill.name}</li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        ${experience && experience.length > 0 ? `
          <div class="section">
            <h2>Experience</h2>
            ${experience.map(exp => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${exp.position}</span>
                  <span class="entry-date">${exp.startDate} - ${exp.current ? 'Present' : exp.endDate || 'Present'}</span>
                </div>
                <div class="entry-subtitle">${exp.company}</div>
                ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${certifications && certifications.length > 0 ? `
          <div class="section">
            <h2>Certifications & Courses</h2>
            ${certifications.map(cert => `
              <div class="entry">
                <span class="entry-title">${cert.name}</span>
                ${cert.issuer ? ` - ${cert.issuer}` : ''}
                ${cert.date ? ` (${cert.date})` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${interests && interests.length > 0 ? `
          <div class="section">
            <h2>Interests</h2>
            <p>${interests.join(' • ')}</p>
          </div>
        ` : ''}
      </div>
    </body>
    </html>
  `;
};

/**
 * Generate Worker Template HTML
 */
const generateWorkerTemplate = (resume) => {
  const { personalInfo, summary, education, experience, skills, certifications, references } = resume;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${personalInfo.fullName} - Resume</title>
      <style>
        ${getBaseStyles()}
        
        .header {
          background: #1a1a2e;
          color: white;
          padding: 25px;
          margin: -20px -20px 20px -20px;
        }
        
        .header h1 {
          color: white;
          font-size: 32px;
        }
        
        .header .contact-info {
          color: rgba(255,255,255,0.85);
        }
        
        h2 {
          color: #1a1a2e;
          border-bottom-color: #1a1a2e;
        }
        
        .skill-item {
          background: #1a1a2e;
          color: white;
        }
        
        .highlight-box {
          background: #f8f9fa;
          padding: 15px;
          border-left: 4px solid #1a1a2e;
          margin-bottom: 15px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${personalInfo.fullName}</h1>
          <div class="contact-info">
            ${personalInfo.phone ? `<span>📱 ${personalInfo.phone}</span>` : ''}
            ${personalInfo.email ? `<span>📧 ${personalInfo.email}</span>` : ''}
          </div>
          <div class="contact-info">
            ${personalInfo.address ? `<span>📍 ${personalInfo.address}</span>` : ''}
            ${personalInfo.city ? `<span>${personalInfo.city}${personalInfo.country ? `, ${personalInfo.country}` : ''}</span>` : ''}
          </div>
        </div>

        ${summary ? `
          <div class="highlight-box">
            <p class="summary" style="margin: 0;">${summary}</p>
          </div>
        ` : ''}

        ${skills && skills.length > 0 ? `
          <div class="section">
            <h2>Key Skills</h2>
            <ul class="skills-list">
              ${skills.map(skill => `
                <li class="skill-item">${skill.name}</li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        ${experience && experience.length > 0 ? `
          <div class="section">
            <h2>Work History</h2>
            ${experience.map(exp => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${exp.position}</span>
                  <span class="entry-date">${exp.startDate} - ${exp.current ? 'Present' : exp.endDate || 'Present'}</span>
                </div>
                <div class="entry-subtitle">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
                ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
                ${exp.highlights && exp.highlights.length > 0 ? `
                  <ul>
                    ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
                  </ul>
                ` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${education && education.length > 0 ? `
          <div class="section">
            <h2>Education & Training</h2>
            ${education.map(edu => `
              <div class="entry">
                <div class="entry-header">
                  <span class="entry-title">${edu.degree}</span>
                  <span class="entry-date">${edu.endDate || edu.startDate}</span>
                </div>
                <div class="entry-subtitle">${edu.institution}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${certifications && certifications.length > 0 ? `
          <div class="section">
            <h2>Licenses & Certifications</h2>
            ${certifications.map(cert => `
              <div class="entry">
                <span class="entry-title">${cert.name}</span>
                ${cert.issuer ? ` - ${cert.issuer}` : ''}
                ${cert.date ? ` (${cert.date})` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${references && references.length > 0 ? `
          <div class="section">
            <h2>References</h2>
            ${references.map(ref => `
              <div class="entry">
                <span class="entry-title">${ref.name}</span>
                ${ref.position ? ` - ${ref.position}` : ''}
                ${ref.company ? ` at ${ref.company}` : ''}
                <br>
                ${ref.phone ? `<span style="font-size: 11px;">Phone: ${ref.phone}</span>` : ''}
                ${ref.email ? `<span style="font-size: 11px; margin-left: 10px;">Email: ${ref.email}</span>` : ''}
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="section">
            <h2>References</h2>
            <p>Available upon request</p>
          </div>
        `}
      </div>
    </body>
    </html>
  `;
};

module.exports = {
  generatePDF
};
