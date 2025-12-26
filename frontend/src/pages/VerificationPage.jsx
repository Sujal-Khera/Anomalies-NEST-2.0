import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/VerificationPage.css';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001/api';

function VerificationPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [consentChecked, setConsentChecked] = useState(false);

  useEffect(() => {
    fetchCaseData();
  }, [token]);

  const fetchCaseData = async () => {
    try {
      const response = await fetch(`${API_BASE}/cases/${token}`);
      const data = await response.json();
      
      if (data.success) {
        setCaseData(data.case);
      } else {
        setError('Invalid or expired link');
      }
    } catch (err) {
      setError('Failed to load case data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBeginFollowup = () => {
    if (!consentChecked) {
      alert('Please consent to proceed');
      return;
    }
    
    // Store consent timestamp
    localStorage.setItem(`consent_${token}`, new Date().toISOString());
    navigate(`/questionnaire/${token}`);
  };

  if (loading) {
    return (
      <div className="verification-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading verification...</p>
        </div>
      </div>
    );
  }

  if (error || !caseData) {
    return (
      <div className="verification-container">
        <div className="error-card">
          <div className="error-icon">⚠️</div>
          <h2>Link Invalid or Expired</h2>
          <p>{error || 'This follow-up link may have expired or been used already.'}</p>
          <p className="help-text">
            Need assistance? Call our safety desk:<br />
            <strong>+91-XXXXXXXXXX</strong>
          </p>
        </div>
      </div>
    );
  }

  const questionCount = caseData.missing_fields.length;

  return (
    <div className="verification-container">
      <div className="verification-card">
        {/* Header */}
        <header className="brand-header">
          <div className="logo-placeholder">PharmaCo</div>
          <h1>Patient Safety Team</h1>
        </header>

        {/* Case Reference */}
        <div className="case-reference">
          <div className="case-id">REF#{caseData.case_id}</div>
          <div className="case-subtitle">
            Follow-up for reaction to {caseData.known_fields.drug_name}
          </div>
        </div>

        {/* Purpose Statement */}
        <section className="purpose-section">
          <h2>Why are we contacting you?</h2>
          <p className="purpose-text">
            We are following up on a previously reported adverse reaction. 
            Your responses help us ensure the safe use of medications for everyone. 
            This secure form will take <strong>less than 5 minutes</strong>.
          </p>

          {/* Known Information */}
          <div className="info-box known-info">
            <h3>What we already know:</h3>
            <ul>
              {caseData.known_fields.age && <li>Patient age: {caseData.known_fields.age}</li>}
              {caseData.known_fields.drug_name && <li>Drug: {caseData.known_fields.drug_name}</li>}
              {caseData.known_fields.hospitalization_flag !== null && (
                <li>Hospitalization: {caseData.known_fields.hospitalization_flag ? 'Yes' : 'No'}</li>
              )}
              {caseData.known_fields.initial_report_date && (
                <li>Initial report: {new Date(caseData.known_fields.initial_report_date).toLocaleDateString()}</li>
              )}
            </ul>
          </div>

          {/* Missing Information */}
          <div className="info-box missing-info">
            <h3>What we need from you ({questionCount} question{questionCount !== 1 ? 's' : ''}):</h3>
            <ul>
              {caseData.missing_fields.map((field, idx) => (
                <li key={idx}>{field.replace(/_/g, ' ')}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Trust Elements */}
        <section className="trust-section">
          <div className="trust-badge">
            <div className="badge-icon">✓</div>
            <div className="badge-content">
              <strong>Secure & Verified</strong>
              <p>This link is unique to your case and expires in 72 hours.</p>
            </div>
          </div>

          <div className="verification-contact">
            <strong>Need to verify this request?</strong>
            <p>
              Call our safety desk: <strong>+91-XXXXXXXXXX</strong><br />
              <span className="hours">Mon-Fri 9AM-6PM IST</span>
            </p>
          </div>
        </section>

        {/* Consent */}
        <section className="consent-section">
          <label className="consent-label">
            <input 
              type="checkbox" 
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
            />
            <span>
              I consent to provide this information to PharmaCo for safety assessment 
              and understand that it will be used in compliance with privacy policies. 
              <a href="#" className="privacy-link">Read full privacy policy</a>
            </span>
          </label>
        </section>

        {/* CTA Buttons */}
        <section className="action-section">
          <button 
            className="btn-primary"
            onClick={handleBeginFollowup}
            disabled={!consentChecked}
          >
            Begin Follow-up ({questionCount} question{questionCount !== 1 ? 's' : ''})
          </button>
          <button className="btn-secondary" onClick={() => window.close()}>
            Not now (Save link)
          </button>
        </section>

        {/* Footer */}
        <footer className="page-footer">
          <p>Your data is encrypted and handled per GDPR/HIPAA standards</p>
          <p>© 2025 PharmaCo | <a href="#">Privacy</a> | <a href="#">Contact</a></p>
        </footer>
      </div>
    </div>
  );
}

export default VerificationPage;
