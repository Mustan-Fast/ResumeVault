/**
 * Resume Model
 * 
 * Mongoose schema for Resume collection.
 * Stores all resume data with support for multiple templates.
 */

const mongoose = require('mongoose');

// ======================
// SUB-SCHEMAS
// ======================

// Education entry schema
const educationSchema = new mongoose.Schema({
  institution: {
    type: String,
    required: true,
    trim: true
  },
  degree: {
    type: String,
    required: true,
    trim: true
  },
  field: {
    type: String,
    trim: true
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String // Can be 'Present' for current education
  },
  grade: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    trim: true
  }
}, { _id: false });

// Work experience entry schema
const experienceSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true,
    trim: true
  },
  position: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String // Can be 'Present' for current job
  },
  current: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    trim: true
  },
  highlights: [{
    type: String,
    trim: true
  }]
}, { _id: false });

// Skill entry schema
const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  }
}, { _id: false });

// Project entry schema
const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  technologies: [{
    type: String,
    trim: true
  }],
  link: {
    type: String,
    trim: true
  },
  startDate: {
    type: String
  },
  endDate: {
    type: String
  }
}, { _id: false });

// Certification entry schema
const certificationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  issuer: {
    type: String,
    trim: true
  },
  date: {
    type: String
  },
  link: {
    type: String,
    trim: true
  }
}, { _id: false });

// ======================
// MAIN RESUME SCHEMA
// ======================

const resumeSchema = new mongoose.Schema({
  // Reference to the user who owns this resume
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },

  // Resume title for identification
  title: {
    type: String,
    required: [true, 'Please provide a title for your resume'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },

  // Template type
  template: {
    type: String,
    enum: ['student', 'professional', 'worker'],
    default: 'professional',
    required: true
  },

  // Personal Information
  personalInfo: {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true
    },
    address: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      trim: true
    },
    country: {
      type: String,
      trim: true
    },
    postalCode: {
      type: String,
      trim: true
    },
    linkedIn: {
      type: String,
      trim: true
    },
    website: {
      type: String,
      trim: true
    },
    github: {
      type: String,
      trim: true
    }
  },

  // Professional Summary / Objective
  summary: {
    type: String,
    trim: true,
    maxlength: [1000, 'Summary cannot exceed 1000 characters']
  },

  // Education History
  education: [educationSchema],

  // Work Experience
  experience: [experienceSchema],

  // Skills
  skills: [skillSchema],

  // Projects (especially for students)
  projects: [projectSchema],

  // Certifications
  certifications: [certificationSchema],

  // Languages
  languages: [{
    language: {
      type: String,
      trim: true
    },
    proficiency: {
      type: String,
      enum: ['Basic', 'Conversational', 'Professional', 'Fluent', 'Native'],
      default: 'Professional'
    }
  }],

  // Interests / Hobbies
  interests: [{
    type: String,
    trim: true
  }],

  // References
  references: [{
    name: {
      type: String,
      trim: true
    },
    position: {
      type: String,
      trim: true
    },
    company: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    }
  }],

  // Metadata
  isPublic: {
    type: Boolean,
    default: false
  },

  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// ======================
// INDEXES
// ======================

// Compound index for efficient user resume queries
resumeSchema.index({ userId: 1, createdAt: -1 });

// ======================
// MIDDLEWARE
// ======================

// Update lastModified on save
resumeSchema.pre('save', function(next) {
  this.lastModified = new Date();
  next();
});

// ======================
// INSTANCE METHODS
// ======================

/**
 * Return a clean resume object for API responses
 */
resumeSchema.methods.toJSON = function() {
  const resume = this.toObject();
  delete resume.__v;
  return resume;
};

// Create and export the model
const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;
