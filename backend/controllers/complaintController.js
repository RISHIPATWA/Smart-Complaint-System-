/**
 * Complaint Controller
 * Handles all complaint-related operations including CRUD and AI analysis.
 * @module controllers/complaintController
 */

const Complaint = require('../models/Complaint');

/**
 * AI Analysis Function
 * Analyzes complaint text to determine priority, department, and generate response.
 */
const analyzeComplaint = (complaint) => {
  const { title, description, category } = complaint;
  const text = `${title} ${description}`.toLowerCase();
  
  // Detect priority based on keywords
  let priority = 'Medium';
  if (text.includes('urgent') || text.includes('emergency') || text.includes('critical') || 
      text.includes('fire') || text.includes('accident') || text.includes('danger')) {
    priority = 'High';
  } else if (text.includes('minor') || text.includes('small') || text.includes('slight')) {
    priority = 'Low';
  }

  // Map category to department
  let department = 'General Administration';
  const categoryDeptMap = {
    'Water Supply': 'Water Department',
    'Electricity': 'Electricity Department',
    'Sanitation': 'Sanitation Department',
    'Roads': 'Public Works Department',
    'Healthcare': 'Health Department',
    'Education': 'Education Department'
  };
  department = categoryDeptMap[category] || department;

  // Generate summary and auto-response
  const summary = `Complaint regarding ${category} in ${complaint.location}. ${title.substring(0, 50)}...`;
  const response = `Thank you for your complaint regarding ${title}. This has been forwarded to the ${department}. Your complaint ID is ${complaint._id || 'pending'}. We will update you on the status within 24-48 hours.`;

  return {
    priority,
    department,
    summary,
    aiResponse: response
  };
};

/**
 * Create new complaint with AI analysis
 * @route POST /api/complaints
 */
exports.createComplaint = async (req, res, next) => {
  try {
    const complaintData = req.body;
    
    // Add AI analysis
    const aiAnalysis = analyzeComplaint(complaintData);
    complaintData.priority = aiAnalysis.priority;
    complaintData.department = aiAnalysis.department;
    complaintData.summary = aiAnalysis.summary;
    complaintData.aiResponse = aiAnalysis.aiResponse;
    
    // Add user ID if authenticated
    if (req.user) {
      complaintData.userId = req.user.userId;
    }

    const complaint = await Complaint.create(complaintData);

    res.status(201).json({
      message: 'Complaint created successfully',
      complaint
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all complaints with optional filters
 * @route GET /api/complaints
 */
exports.getAllComplaints = async (req, res, next) => {
  try {
    const { category, status, location } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (location) filter.location = new RegExp(location, 'i');

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    res.json({
      count: complaints.length,
      complaints
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single complaint by ID
 * @route GET /api/complaints/:id
 */
exports.getComplaintById = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json(complaint);
  } catch (error) {
    next(error);
  }
};

/**
 * Update complaint status (requires auth)
 * @route PUT /api/complaints/:id
 */
exports.updateComplaintStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json({
      message: 'Complaint status updated successfully',
      complaint
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete complaint (requires auth)
 * @route DELETE /api/complaints/:id
 */
exports.deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * AI analysis endpoint
 * @route POST /api/complaints/ai/analyze
 */
exports.analyzeComplaint = async (req, res, next) => {
  try {
    const { title, description, category, location } = req.body;
    
    const analysis = analyzeComplaint({
      title,
      description,
      category,
      location,
      _id: 'PENDING'
    });

    res.json({
      message: 'AI Analysis completed',
      analysis
    });
  } catch (error) {
    next(error);
  }
};
