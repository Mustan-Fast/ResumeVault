/**
 * Authentication Middleware
 * 
 * JWT verification middleware to protect routes.
 * Validates tokens and attaches user data to request object.
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { asyncHandler } = require('./errorMiddleware');

/**
 * Protect routes - Verify JWT token
 * This middleware checks for a valid JWT in the Authorization header
 * and attaches the user object to the request
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token from header (format: "Bearer <token>")
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from database (exclude password)
      const user = await User.findById(decoded.id).select('-password');

      if (!user) {
        res.status(401);
        throw new Error('User not found. Token is invalid.');
      }

      // Attach user to request object
      req.user = user;
      
      next();
    } catch (error) {
      console.error('Auth Error:', error.message);
      res.status(401);
      throw new Error('Not authorized. Token verification failed.');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized. No token provided.');
  }
});

/**
 * Optional Authentication
 * Similar to protect, but doesn't fail if no token is provided
 * Useful for routes that have different behavior for logged-in users
 */
const optionalAuth = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      
      if (user) {
        req.user = user;
      }
    } catch (error) {
      // Token invalid or expired, but we don't throw error
      console.log('Optional auth - invalid token');
    }
  }

  next();
});

module.exports = {
  protect,
  optionalAuth
};
