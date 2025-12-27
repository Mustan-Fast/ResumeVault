/**
 * Resume Routes
 * 
 * Defines routes for resume CRUD operations.
 * All routes require authentication.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { resumeValidation } = require('../utils/validators');
const {
  getResumes,
  getResume,
  createResume,
  updateResume,
  deleteResume,
  generatePDF,
  duplicateResume
} = require('../controllers/resumeController');

// Apply authentication middleware to all routes
router.use(protect);

// ======================
// RESUME ROUTES
// ======================

/**
 * @route   GET /api/resumes
 * @desc    Get all resumes for logged in user
 * @access  Private
 */
router.get('/', getResumes);

/**
 * @route   POST /api/resumes
 * @desc    Create a new resume
 * @access  Private
 */
router.post('/', resumeValidation, createResume);

/**
 * @route   GET /api/resumes/:id
 * @desc    Get single resume by ID
 * @access  Private
 */
router.get('/:id', getResume);

/**
 * @route   PUT /api/resumes/:id
 * @desc    Update a resume
 * @access  Private
 */
router.put('/:id', resumeValidation, updateResume);

/**
 * @route   DELETE /api/resumes/:id
 * @desc    Delete a resume
 * @access  Private
 */
router.delete('/:id', deleteResume);

/**
 * @route   POST /api/resumes/:id/pdf
 * @desc    Generate PDF for a resume
 * @access  Private
 */
router.post('/:id/pdf', generatePDF);

/**
 * @route   POST /api/resumes/:id/duplicate
 * @desc    Duplicate a resume
 * @access  Private
 */
router.post('/:id/duplicate', duplicateResume);

module.exports = router;
