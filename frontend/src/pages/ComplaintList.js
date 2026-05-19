import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    location: ''
  });

  useEffect(() => {
    fetchComplaints();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [complaints, filters]);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/complaints`);
      setComplaints(response.data.complaints);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...complaints];
    
    if (filters.category) {
      filtered = filtered.filter(c => c.category === filters.category);
    }
    if (filters.status) {
      filtered = filtered.filter(c => c.status === filters.status);
    }
    if (filters.location) {
      filtered = filtered.filter(c => 
        c.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    setFilteredComplaints(filtered);
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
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
    return <div style={styles.loading}>Loading complaints...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>All Complaints</h1>
      
      <div style={styles.filters}>
        <h3 style={styles.filterTitle}>Filter Complaints</h3>
        <div style={styles.filterGroup}>
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            style={styles.select}
          >
            <option value="">All Categories</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Electricity">Electricity</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Roads">Roads</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
          
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            style={styles.select}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
          
          <input
            type="text"
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
            placeholder="Search by location..."
            style={styles.searchInput}
          />
        </div>
      </div>

      <div style={styles.complaintCount}>
        Showing {filteredComplaints.length} of {complaints.length} complaints
      </div>

      <div style={styles.complaintList}>
        {filteredComplaints.map(complaint => (
          <div key={complaint._id} style={styles.complaintCard}>
            <div style={styles.complaintHeader}>
              <h3 style={styles.complaintTitle}>{complaint.title}</h3>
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
                  {complaint.priority}
                </span>
              </div>
            </div>
            
            <p style={styles.complaintDescription}>
              {complaint.description.substring(0, 150)}...
            </p>
            
            <div style={styles.complaintDetails}>
              <span><strong>Category:</strong> {complaint.category}</span>
              <span><strong>Location:</strong> {complaint.location}</span>
              <span><strong>Department:</strong> {complaint.department}</span>
            </div>
            
            <div style={styles.complaintMeta}>
              <span>By: {complaint.name}</span>
              <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
            </div>
            
            <Link to={`/complaint/${complaint._id}`} style={styles.viewButton}>
              View Details
            </Link>
          </div>
        ))}
      </div>

      {filteredComplaints.length === 0 && (
        <div style={styles.noResults}>No complaints found matching your filters.</div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333'
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px'
  },
  filters: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  filterTitle: {
    marginBottom: '15px',
    color: '#333'
  },
  filterGroup: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap'
  },
  select: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    minWidth: '150px'
  },
  searchInput: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    minWidth: '200px',
    flex: 1
  },
  complaintCount: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#666',
    fontSize: '16px'
  },
  complaintList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '20px'
  },
  complaintCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s'
  },
  complaintHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '15px'
  },
  complaintTitle: {
    margin: 0,
    color: '#333',
    fontSize: '18px',
    flex: 1
  },
  badges: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  badge: {
    padding: '5px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  complaintDescription: {
    color: '#666',
    marginBottom: '15px',
    lineHeight: '1.6'
  },
  complaintDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    marginBottom: '15px',
    fontSize: '14px',
    color: '#555'
  },
  complaintMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#999',
    marginBottom: '15px'
  },
  viewButton: {
    display: 'block',
    textAlign: 'center',
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold'
  },
  noResults: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666'
  }
};

export default ComplaintList;
