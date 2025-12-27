/**
 * Resume Builder Backend - Main Server Entry Point
 * 
 * This is the main Express server configuration file.
 * It sets up middleware, routes, and starts the server.
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// ======================
// MIDDLEWARE SETUP
// ======================

// Enable CORS for frontend access
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON request bodies
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ======================
// API ROUTES
// ======================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Resume Builder API is running',
    timestamp: new Date().toISOString()
  });
});

// Authentication routes
app.use('/api/auth', require('./routes/authRoutes'));

// Resume routes (protected)
app.use('/api/resumes', require('./routes/resumeRoutes'));

// ======================
// ERROR HANDLING
// ======================

// Handle 404 - Route not found
app.use(notFound);

// Global error handler
app.use(errorHandler);

// ======================
// START SERVER
// ======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════════╗
  ║     Resume Builder API Server Started          ║
  ╠════════════════════════════════════════════════╣
  ║  Mode: ${process.env.NODE_ENV || 'development'}                            ║
  ║  Port: ${PORT}                                    ║
  ║  URL:  http://localhost:${PORT}                   ║
  ╚════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  process.exit(1);
});
