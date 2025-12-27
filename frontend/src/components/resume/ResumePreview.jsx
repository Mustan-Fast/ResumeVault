/**
 * Resume Preview Component
 * 
 * Displays a live preview of the resume using the selected template.
 * Updates in real-time as the user edits the form.
 */

import StudentTemplate from '../templates/StudentTemplate';
import ProfessionalTemplate from '../templates/ProfessionalTemplate';
import WorkerTemplate from '../templates/WorkerTemplate';

/**
 * Map of available templates
 */
const templates = {
  student: StudentTemplate,
  professional: ProfessionalTemplate,
  worker: WorkerTemplate
};

/**
 * ResumePreview Component
 * 
 * @param {Object} props - Component props
 * @param {Object} props.data - Resume data to display
 * @param {string} props.template - Template name to use
 */
const ResumePreview = ({ data, template = 'professional' }) => {
  // Get the appropriate template component
  const TemplateComponent = templates[template] || templates.professional;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Preview Header */}
      <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-700">Live Preview</h3>
          <span className="text-xs text-gray-500 capitalize">
            {template} Template
          </span>
        </div>
      </div>

      {/* Preview Content */}
      <div 
        className="p-4 overflow-auto bg-gray-50"
        style={{ height: 'calc(100vh - 200px)', minHeight: '600px' }}
      >
        <div 
          className="bg-white shadow-lg mx-auto"
          style={{ 
            width: '210mm', 
            minHeight: '297mm',
            padding: '15mm',
            transform: 'scale(0.65)',
            transformOrigin: 'top center'
          }}
        >
          <TemplateComponent data={data} />
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
