import React from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/ConfirmationPage.css';

function ConfirmationPage() {
  const location = useLocation();
  const { confirmation_id, case_id, timestamp } = location.state || {};

  if (!confirmation_id) {
    return (
      <div className="confirmation-container">
        <div className="confirmation-card">
          <p>No confirmation data available.</p>
        </div>
      </div>
    );
  }

  const formattedTime = new Date(timestamp).toLocaleString('en-US', {
    dateStyle: 'long',
    timeStyle: 'short'
  });

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>
        
        <h1>Thank You!</h1>
        <p className="success-message">
          Your follow-up has been submitted successfully.
        </p>

        <div className="details-box">
          <h3>Submission Details</h3>
          <div className="detail-row">
            <span className="label">Case Reference:</span>
            <span className="value">{case_id}</span>
          </div>
          <div className="detail-row">
            <span className="label">Submitted:</span>
            <span className="value">{formattedTime}</span>
          </div>
          <div className="detail-row">
            <span className="label">Confirmation ID:</span>
            <span className="value">{confirmation_id}</span>
          </div>
        </div>

        <div className="next-steps-box">
          <h3>What happens next?</h3>
          <p>
            Our safety team will review your information. If we need any clarification, 
            we will contact you within 2-3 business days.
          </p>
        </div>

        <button className="btn-secondary download-btn">
          Download Receipt (PDF)
        </button>

        <div className="contact-footer">
          Questions? Contact our safety desk: <strong>+91-XXXXXXXXXX</strong>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationPage;
