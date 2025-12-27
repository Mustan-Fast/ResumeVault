/**
 * Reusable TextArea Component
 * 
 * A flexible textarea component with label and error state.
 */

import { forwardRef } from 'react';
import { FiAlertCircle } from 'react-icons/fi';

/**
 * TextArea Component
 * 
 * @param {Object} props - Component props
 * @param {string} props.label - TextArea label
 * @param {string} props.error - Error message
 * @param {string} props.helperText - Helper text
 * @param {boolean} props.required - Mark as required
 * @param {number} props.rows - Number of rows
 * @param {string} props.className - Additional CSS classes
 */
const TextArea = forwardRef(({
  label,
  error,
  helperText,
  required = false,
  rows = 4,
  className = '',
  ...rest
}, ref) => {
  const baseStyles = 'w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white resize-none';
  const normalStyles = 'border-gray-300 focus:ring-primary-500';
  const errorStyles = 'border-red-500 focus:ring-red-500';
  
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <textarea
          ref={ref}
          rows={rows}
          className={`${baseStyles} ${error ? errorStyles : normalStyles} ${className}`}
          {...rest}
        />
        
        {error && (
          <div className="absolute top-3 right-3 pointer-events-none">
            <FiAlertCircle className="h-5 w-5 text-red-500" />
          </div>
        )}
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
});

TextArea.displayName = 'TextArea';

export default TextArea;
