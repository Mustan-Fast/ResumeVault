/**
 * Reusable Input Component
 * 
 * A flexible input component with label, error state, and various types.
 */

import { forwardRef } from 'react';
import { FiAlertCircle } from 'react-icons/fi';

/**
 * Input Component
 * 
 * @param {Object} props - Component props
 * @param {string} props.label - Input label
 * @param {string} props.type - Input type (text, email, password, etc.)
 * @param {string} props.error - Error message
 * @param {string} props.helperText - Helper text below input
 * @param {boolean} props.required - Mark as required
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.icon - Icon to display
 * @param {Object} props.rest - Other HTML input attributes
 */
const Input = forwardRef(({
  label,
  type = 'text',
  error,
  helperText,
  required = false,
  className = '',
  icon = null,
  ...rest
}, ref) => {
  const baseStyles = 'w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-white';
  const normalStyles = 'border-gray-300 focus:ring-primary-500';
  const errorStyles = 'border-red-500 focus:ring-red-500';
  const iconPadding = icon ? 'pl-10' : '';
  
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            {icon}
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          className={`${baseStyles} ${error ? errorStyles : normalStyles} ${iconPadding} ${className}`}
          {...rest}
        />
        
        {error && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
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

Input.displayName = 'Input';

export default Input;
