/**
 * Complaint Form Component
 * Form to submit new complaints with AI analysis.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    description: '',
    category: 'Water Supply',
    location: ''
  });
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Auto-fill user data if logged in
  React.useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name,
        email: user.email
      }));
    }
  }, [user]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // AI analysis function
  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('https://smart-complaint-system-backend-g1n2.onrender.com/api/complaints/ai/analyze', {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        location: formData.location
      });
      setAiAnalysis(response.data.analysis);
    } catch (err) {
      setError('AI analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Submit complaint
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await axios.post('https://smart-complaint-system-backend-g1n2.onrender.com/api/complaints', formData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setSuccess('Complaint submitted successfully!');
      setTimeout(() => navigate('/complaints'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <h2 style={styles.title}>File a New Complaint</h2>
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Complaint Title:</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              style={styles.textarea}
              rows="5"
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Category:</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="Water Supply">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Roads">Roads</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Location:</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.buttonGroup}>
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading}
              style={styles.analyzeButton}
            >
              {loading ? 'Analyzing...' : 'AI Analyze'}
            </button>
            <button
              type="submit"
              disabled={loading}
              style={styles.submitButton}
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </button>
          </div>
        </form>

        {aiAnalysis && (
          <div style={styles.aiResult}>
            <h3 style={styles.aiTitle}>AI Analysis Result</h3>
            <div style={styles.aiItem}>
              <strong>Priority:</strong> <span style={getPriorityStyle(aiAnalysis.priority)}>{aiAnalysis.priority}</span>
            </div>
            <div style={styles.aiItem}>
              <strong>Department:</strong> {aiAnalysis.department}
            </div>
            <div style={styles.aiItem}>
              <strong>Summary:</strong> {aiAnalysis.summary}
            </div>
            <div style={styles.aiItem}>
              <strong>Auto-Response:</strong> {aiAnalysis.aiResponse}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const getPriorityStyle = (priority) => {
  const colors = {
    'High': '#dc3545',
    'Medium': '#ffc107',
    'Low': '#28a745'
  };
  return { color: colors[priority] || '#333', fontWeight: 'bold' };
};

const styles = {
  container: {
    padding: '40px 20px'
  },
  form: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#333'
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px'
  },
  textarea: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    resize: 'vertical'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  analyzeButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  submitButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  success: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  aiResult: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '2px solid #17a2b8'
  },
  aiTitle: {
    color: '#17a2b8',
    marginBottom: '15px'
  },
  aiItem: {
    marginBottom: '10px',
    lineHeight: '1.6'
  }
};

export default ComplaintForm;
