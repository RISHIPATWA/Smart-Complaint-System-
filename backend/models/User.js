/**
 * User Model
 * 
 * Defines the schema for storing user authentication data in MongoDB.
 * Includes user credentials and role-based access control.
 * 
 * @module models/User
 */

const mongoose = require('mongoose');

/**
 * User Schema Definition
 * Contains user authentication and profile information:
 * - Personal information (name, email)
 * - Authentication credentials (password - hashed)
 * - Role-based access control (user/admin)
 */
const userSchema = new mongoose.Schema({
  /** Full name of the user */
  name: {
    type: String,
    required: true,
    trim: true
  },
  /** Email address (unique identifier, stored in lowercase) */
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  /** Hashed password (minimum 6 characters before hashing) */
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  /** User role for access control (default: user) */
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true
});

/** Export the User model for use in other modules */
module.exports = mongoose.model('User', userSchema);
