/**
 * Home Page Component
 * Landing page with hero section and feature highlights.
 */

import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.home}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Smart Complaint Management System</h1>
        <p style={styles.subtitle}>
          Register and track your complaints with AI-powered analysis and automated responses
        </p>
        <div style={styles.buttonGroup}>
          <Link to="/complaint/new" style={styles.primaryButton}>File a Complaint</Link>
          <Link to="/complaints" style={styles.secondaryButton}>View Complaints</Link>
        </div>
      </div>
      <div style={styles.features}>
        <div style={styles.feature}>
          <h3>📝 Easy Registration</h3>
          <p>Submit complaints quickly with our intuitive form</p>
        </div>
        <div style={styles.feature}>
          <h3>🤖 AI Analysis</h3>
          <p>Automatic priority detection and department recommendation</p>
        </div>
        <div style={styles.feature}>
          <h3>📊 Real-time Tracking</h3>
          <p>Track your complaint status in real-time</p>
        </div>
        <div style={styles.feature}>
          <h3>🔒 Secure Authentication</h3>
          <p>Your data is protected with JWT authentication</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  home: {
    padding: '40px 20px'
  },
  hero: {
    textAlign: 'center',
    marginBottom: '60px'
  },
  title: {
    fontSize: '48px',
    marginBottom: '20px',
    color: '#333'
  },
  subtitle: {
    fontSize: '20px',
    color: '#666',
    marginBottom: '30px'
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px'
  },
  primaryButton: {
    padding: '15px 30px',
    backgroundColor: '#007bff',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  secondaryButton: {
    padding: '15px 30px',
    backgroundColor: '#28a745',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  feature: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center'
  }
};

export default Home;
