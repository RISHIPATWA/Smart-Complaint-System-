/**
 * Authentication Middleware
 * 
 * Verifies JWT tokens from the Authorization header.
 * Protects routes by ensuring only authenticated users can access them.
 * 
 * @module middleware/auth
 */

const jwt = require('jsonwebtoken');

/**
 * Authentication Middleware Function
 * Extracts and validates JWT token from the Authorization header.
 * If valid, attaches decoded user information to the request object.
 * If invalid or missing, returns 401 Unauthorized error.
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const auth = (req, res, next) => {
  try {
    // Extract token from Authorization header (format: "Bearer <token>")
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    // Check if token exists
    if (!token) {
      return res.status(401).json({ message: 'No authentication token, access denied' });
    }

    // Verify token using JWT secret from environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Attach decoded user information to request object for use in route handlers
    req.user = decoded;
    
    // Proceed to next middleware or route handler
    next();
  } catch (error) {
    // Token verification failed
    res.status(401).json({ message: 'Token is not valid' });
  }
};

/** Export the authentication middleware for use in route protection */
module.exports = auth;
