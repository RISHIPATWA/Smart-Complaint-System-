/**
 * Authentication Controller
 * 
 * Handles user authentication operations including registration and login.
 * Uses bcrypt for password hashing and JWT for token generation.
 * 
 * @module controllers/authController
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Generate JWT Token
 * Creates a JSON Web Token for the given user ID.
 * Token expires in 7 days.
 * 
 * @param {String} userId - The MongoDB ObjectId of the user
 * @returns {String} JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '7d'
  });
};

/**
 * Register New User
 * Creates a new user account with hashed password.
 * Validates that email is not already registered.
 * Returns JWT token upon successful registration.
 * 
 * @route POST /api/auth/register
 * @access Public
 */
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password using bcrypt (10 salt rounds)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user in database
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'user' // Default to 'user' role if not specified
    });

    // Generate JWT token for the new user
    const token = generateToken(user._id);

    // Return success response with token and user info (excluding password)
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    // Pass error to global error handler
    next(error);
  }
};

/**
 * Login User
 * Authenticates user with email and password.
 * Verifies credentials and returns JWT token.
 * 
 * @route POST /api/auth/login
 * @access Public
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Compare provided password with hashed password in database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token for authenticated user
    const token = generateToken(user._id);

    // Return success response with token and user info
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    // Pass error to global error handler
    next(error);
  }
};
