/**
 * Smart Complaint Management System - Backend Server
 * 
 * This is the main entry point for the backend application.
 * It sets up the Express server, connects to MongoDB,
 * configures middleware, and defines API routes.
 * 
 * @author Smart Complaint Management Team
 * @version 1.0.0
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Initialize Express application
const app = express();

/**
 * Middleware Configuration
 * - cors: Enables Cross-Origin Resource Sharing for frontend-backend communication
 * - express.json(): Parses incoming JSON request bodies
 * - express.urlencoded(): Parses URL-encoded request bodies
 */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * MongoDB Database Connection
 * Connects to MongoDB using the connection string from environment variables.
 * Falls back to localhost connection if MONGODB_URI is not provided.
 */
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-complaint-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB Connected Successfully'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

/**
 * API Routes
 * Mount route handlers for different API endpoints
 * - /api/auth: Authentication routes (login, register)
 * - /api/complaints: Complaint management routes (CRUD operations, AI analysis)
 */
app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));

/**
 * Health Check Endpoint
 * Provides a simple endpoint to verify server status
 * Used for monitoring and deployment health checks
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

/**
 * Global Error Handler
 * Catches all errors and sends appropriate error responses
 * Must be registered after all other middleware and routes
 */
app.use(errorHandler);

/**
 * Start Server
 * Listens on the specified port (default: 5000)
 * Port can be configured via PORT environment variable
 */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API Endpoint: http://localhost:${PORT}/api`);
});
