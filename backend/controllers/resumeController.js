/**
 * Resume Controller
 * 
 * Handles all resume CRUD operations.
 * All routes require authentication.
 */

const Resume = require('../models/Resume');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { isValidObjectId } = require('../utils/validators');
const pdfService = require('../services/pdfService');

/**
 * @desc    Get all resumes for logged in user
 * @route   GET /api/resumes
 * @access  Private
 */
const getResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ userId: req.user.id })
    .sort({ updatedAt: -1 })
    .select('title template personalInfo.fullName createdAt updatedAt');

  res.status(200).json({
    success: true,
    count: resumes.length,
    data: resumes
  });
});

/**
 * @desc    Get single resume by ID
 * @route   GET /api/resumes/:id
 * @access  Private
 */
const getResume = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid resume ID');
  }

  const resume = await Resume.findOne({
    _id: id,
    userId: req.user.id
  });

  if (!resume) {
    res.status(404);
    throw new Error('Resume not found');
  }

  res.status(200).json({
    success: true,
    data: resume
  });
});

/**
 * @desc    Create a new resume
 * @route   POST /api/resumes
 * @access  Private
 */
const createResume = asyncHandler(async (req, res) => {
  // Add user ID to request body
  req.body.userId = req.user.id;

  // Set default personal info email if not provided
  if (!req.body.personalInfo?.email) {
    req.body.personalInfo = {
      ...req.body.personalInfo,
      email: req.user.email
    };
  }

  const resume = await Resume.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Resume created successfully',
    data: resume
  });
});

/**
 * @desc    Update an existing resume
 * @route   PUT /api/resumes/:id
 * @access  Private
 */
const updateResume = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid resume ID');
  }

  // Find resume and verify ownership
  let resume = await Resume.findOne({
    _id: id,
    userId: req.user.id
  });

  if (!resume) {
    res.status(404);
    throw new Error('Resume not found');
  }

  // Prevent changing userId
  delete req.body.userId;

  // Update resume
  resume = await Resume.findByIdAndUpdate(
    id,
    { ...req.body, lastModified: new Date() },
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    message: 'Resume updated successfully',
    data: resume
  });
});

/**
 * @desc    Delete a resume
 * @route   DELETE /api/resumes/:id
 * @access  Private
 */
const deleteResume = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid resume ID');
  }

  // Find resume and verify ownership
  const resume = await Resume.findOne({
    _id: id,
    userId: req.user.id
  });

  if (!resume) {
    res.status(404);
    throw new Error('Resume not found');
  }

  // Delete resume
  await Resume.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: 'Resume deleted successfully',
    data: { id }
  });
});

/**
 * @desc    Generate PDF for a resume
 * @route   POST /api/resumes/:id/pdf
 * @access  Private
 */
const generatePDF = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid resume ID');
  }

  // Find resume and verify ownership
  const resume = await Resume.findOne({
    _id: id,
    userId: req.user.id
  });

  if (!resume) {
    res.status(404);
    throw new Error('Resume not found');
  }

  try {
    // Generate PDF using puppeteer service
    const pdfBuffer = await pdfService.generatePDF(resume);

    // Set response headers for PDF download
    const filename = `${resume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
    
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': pdfBuffer.length
    });

    // Send PDF buffer
    res.send(pdfBuffer);
  } catch (error) {
    console.error('PDF Generation Error:', error);
    res.status(500);
    throw new Error('Failed to generate PDF. Please try again.');
  }
});

/**
 * @desc    Duplicate a resume
 * @route   POST /api/resumes/:id/duplicate
 * @access  Private
 */
const duplicateResume = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid resume ID');
  }

  // Find original resume
  const originalResume = await Resume.findOne({
    _id: id,
    userId: req.user.id
  });

  if (!originalResume) {
    res.status(404);
    throw new Error('Resume not found');
  }

  // Create duplicate with modified title
  const resumeData = originalResume.toObject();
  delete resumeData._id;
  delete resumeData.createdAt;
  delete resumeData.updatedAt;
  resumeData.title = `${resumeData.title} (Copy)`;

  const newResume = await Resume.create(resumeData);

  res.status(201).json({
    success: true,
    message: 'Resume duplicated successfully',
    data: newResume
  });
});

module.exports = {
  getResumes,
  getResume,
  createResume,
  updateResume,
  deleteResume,
  generatePDF,
  duplicateResume
};
