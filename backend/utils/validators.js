/**
 * Input Validators
 * 
 * Validation utilities for request data.
 * Uses express-validator for robust validation.
 */

const { body, validationResult } = require('express-validator');

/**
 * Handle validation results
 * Middleware to check for validation errors and send response
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  
  next();
};

/**
 * User Registration Validation Rules
 */
const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/\d/)
    .withMessage('Password must contain at least one number'),
  
  handleValidationErrors
];

/**
 * User Login Validation Rules
 */
const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  handleValidationErrors
];

/**
 * Resume Creation/Update Validation Rules
 */
const resumeValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Resume title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  
  body('template')
    .optional()
    .isIn(['student', 'professional', 'worker'])
    .withMessage('Template must be student, professional, or worker'),
  
  body('personalInfo.fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required'),
  
  body('personalInfo.email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),
  
  body('summary')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Summary cannot exceed 1000 characters'),
  
  handleValidationErrors
];

/**
 * Validate MongoDB ObjectId
 */
const isValidObjectId = (id) => {
  const ObjectId = require('mongoose').Types.ObjectId;
  return ObjectId.isValid(id) && new ObjectId(id).toString() === id;
};

/**
 * Sanitize string input
 */
const sanitizeString = (str) => {
  if (typeof str !== 'string') return str;
  return str.trim().replace(/<[^>]*>/g, '');
};

module.exports = {
  registerValidation,
  loginValidation,
  resumeValidation,
  handleValidationErrors,
  isValidObjectId,
  sanitizeString
};
