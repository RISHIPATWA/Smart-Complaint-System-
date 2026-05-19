/**
 * Complaint Model
 * 
 * Defines the schema for storing complaint data in MongoDB.
 * Includes user information, complaint details, AI analysis results,
 * and status tracking.
 * 
 * @module models/Complaint
 */

const mongoose = require('mongoose');

/**
 * Complaint Schema Definition
 * Contains all fields required for a complaint including:
 * - User information (name, email)
 * - Complaint details (title, description, category, location)
 * - Status tracking (status, priority)
 * - AI analysis results (department, summary, aiResponse)
 */
const complaintSchema = new mongoose.Schema({
  /** Name of the person submitting the complaint */
  name: {
    type: String,
    required: true,
    trim: true
  },
  /** Email address of the complainant (stored in lowercase) */
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  /** Title/subject of the complaint */
  title: {
    type: String,
    required: true,
    trim: true
  },
  /** Detailed description of the complaint */
  description: {
    type: String,
    required: true
  },
  /** Category of the complaint (restricted to predefined values) */
  category: {
    type: String,
    required: true,
    enum: ['Water Supply', 'Electricity', 'Sanitation', 'Roads', 'Healthcare', 'Education', 'Other']
  },
  /** Location where the issue occurred */
  location: {
    type: String,
    required: true,
    trim: true
  },
  /** Current status of the complaint (default: Pending) */
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
    default: 'Pending'
  },
  /** Priority level determined by AI analysis (default: Medium) */
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  /** Recommended department to handle the complaint (AI-generated) */
  department: {
    type: String,
    default: ''
  },
  /** AI-generated summary of the complaint */
  summary: {
    type: String,
    default: ''
  },
  /** Auto-generated response for the user (AI-generated) */
  aiResponse: {
    type: String,
    default: ''
  },
  /** Reference to the user who submitted the complaint (optional) */
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
}, {
  timestamps: true
});

/**
 * Database Indexes
 * Creates indexes on frequently queried fields to improve search performance
 * - location: For location-based searches
 * - category: For category filtering
 * - status: For status-based filtering
 */
complaintSchema.index({ location: 1 });
complaintSchema.index({ category: 1 });
complaintSchema.index({ status: 1 });

/** Export the Complaint model for use in other modules */
module.exports = mongoose.model('Complaint', complaintSchema);
