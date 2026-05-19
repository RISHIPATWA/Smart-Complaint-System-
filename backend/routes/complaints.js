/**
 * Complaint Routes
 * Defines routes for complaint CRUD operations and AI analysis.
 * @module routes/complaints
 */

const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
  analyzeComplaint
} = require('../controllers/complaintController');
const auth = require('../middleware/auth');
const { body } = require('express-validator');

// Create complaint (optional auth)
router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('location').trim().notEmpty().withMessage('Location is required')
], createComplaint);

// Get all complaints with filters
router.get('/', getAllComplaints);

// Search complaints by location
router.get('/search', getAllComplaints);

// AI analysis endpoint
router.post('/ai/analyze', analyzeComplaint);

// Get single complaint by ID
router.get('/:id', getComplaintById);

// Update complaint status (requires auth)
router.put('/:id', auth, [
  body('status').isIn(['Pending', 'In Progress', 'Resolved', 'Rejected']).withMessage('Invalid status')
], updateComplaintStatus);

// Delete complaint (requires auth)
router.delete('/:id', auth, deleteComplaint);

module.exports = router;
