/**
 * Global Error Handler Middleware
 * 
 * Catches and handles all errors in the application.
 * Provides consistent error responses with appropriate status codes.
 * Handles specific error types (validation, cast, duplicate) with custom messages.
 * 
 * @module middleware/errorHandler
 */

const errorHandler = (err, req, res, next) => {
  // Log error stack trace for debugging
  console.error(err.stack);

  // Handle Mongoose Validation Errors (missing required fields, invalid values)
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation Error',
      errors: Object.values(err.errors).map(e => e.message)
    });
  }

  // Handle Mongoose Cast Errors (invalid ObjectId format)
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID format' });
  }

  // Handle MongoDB Duplicate Key Errors (unique constraint violation)
  if (err.code === 11000) {
    return res.status(400).json({ message: 'Duplicate field value entered' });
  }

  // Handle all other errors with custom status code or default to 500
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal Server Error'
  });
};

/** Export the error handler middleware for use in Express app */
module.exports = errorHandler;
