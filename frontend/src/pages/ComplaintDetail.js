import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ComplaintDetail = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [updating, setUpdating] = useState(false);
  const navigate = useNavigate();
  const { user, token } = useAuth();

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/complaints/${id}`);
      setComplaint(response.data);
      setNewStatus(response.data.status);
      setLoading(false);
    } catch (err) {
      setError('Failed to load complaint details');
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!token) {
      setError('You must be logged in to update complaint status');
      return;
    }

    setUpdating(true);
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/complaints/${id}`,
        { status: newStatus },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      setComplaint({ ...complaint, status: newStatus });
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!token) {
      setError('You must be logged in to delete complaints');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this complaint?')) {
      return;
    }

    try {
      await axios.delete(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/complaints/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      navigate('/complaints');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete complaint');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': '#ffc107',
      'In Progress': '#17a2b8',
      'Resolved': '#28a745',
      'Rejected': '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'High': '#dc3545',
      'Medium': '#ffc107',
      'Low': '#28a745'
    };
    return colors[priority] || '#6c757d';
  };

  if (loading) {
    return <div style={styles.loading}>Loading complaint details...</div>;
  }

  if (error && !complaint) {
    return <div style={styles.error}>{error}</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>{complaint.title}</h1>
          <div style={styles.badges}>
            <span style={{
              ...styles.badge,
              backgroundColor: getStatusColor(complaint.status)
            }}>
              {complaint.status}
            </span>
            <span style={{
              ...styles.badge,
              backgroundColor: getPriorityColor(complaint.priority)
            }}>
              Priority: {complaint.priority}
            </span>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Complaint Details</h3>
          <div style={styles.detailRow}>
            <strong>Submitted by:</strong> {complaint.name} ({complaint.email})
          </div>
          <div style={styles.detailRow}>
            <strong>Category:</strong> {complaint.category}
          </div>
          <div style={styles.detailRow}>
            <strong>Location:</strong> {complaint.location}
          </div>
          <div style={styles.detailRow}>
            <strong>Submitted on:</strong> {new Date(complaint.createdAt).toLocaleString()}
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Description</h3>
          <p style={styles.description}>{complaint.description}</p>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>AI Analysis</h3>
          <div style={styles.aiBox}>
            <div style={styles.aiItem}>
              <strong>Recommended Department:</strong> {complaint.department}
            </div>
            <div style={styles.aiItem}>
              <strong>Summary:</strong> {complaint.summary}
            </div>
            <div style={styles.aiItem}>
              <strong>Auto-Generated Response:</strong>
            </div>
            <p style={styles.aiResponse}>{complaint.aiResponse}</p>
          </div>
        </div>

        {user && (
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Update Status</h3>
            {error && <div style={styles.error}>{error}</div>}
            <div style={styles.statusUpdate}>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                style={styles.select}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
              <button
                onClick={handleStatusUpdate}
                disabled={updating}
                style={styles.updateButton}
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
              <button
                onClick={handleDelete}
                style={styles.deleteButton}
              >
                Delete Complaint
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px'
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '15px',
    borderRadius: '5px',
    marginBottom: '20px'
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #eee'
  },
  title: {
    margin: 0,
    color: '#333',
    fontSize: '28px',
    flex: 1
  },
  badges: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  badge: {
    padding: '8px 16px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  section: {
    marginBottom: '30px'
  },
  sectionTitle: {
    color: '#333',
    marginBottom: '15px',
    fontSize: '20px'
  },
  detailRow: {
    marginBottom: '10px',
    fontSize: '16px',
    color: '#555'
  },
  description: {
    lineHeight: '1.8',
    color: '#333',
    fontSize: '16px'
  },
  aiBox: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    border: '2px solid #17a2b8'
  },
  aiItem: {
    marginBottom: '10px',
    fontSize: '16px',
    color: '#333'
  },
  aiResponse: {
    marginTop: '10px',
    padding: '15px',
    backgroundColor: 'white',
    borderRadius: '5px',
    fontStyle: 'italic',
    color: '#555',
    lineHeight: '1.6'
  },
  statusUpdate: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  select: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    minWidth: '150px'
  },
  updateButton: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  deleteButton: {
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};

export default ComplaintDetail;
