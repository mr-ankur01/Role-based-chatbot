import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="auth-container">
        <div className="card" style={{ textAlign: 'center', borderColor: 'var(--danger-color)', borderWidth: '1px', borderStyle: 'solid' }}>
          <h1 style={{ color: 'var(--danger-color)', fontSize: '3rem', marginBottom: '1rem' }}>403</h1>
          <h2 style={{ marginBottom: '1rem' }}>Unauthorized Access</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>You do not have permission to view this page.</p>
          <Link to="/" className="btn">Go Home</Link>
        </div>
    </div>
  );
};

export default Unauthorized;
