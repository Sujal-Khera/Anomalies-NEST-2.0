import React from 'react';
import '../styles/ProgressBar.css';

function ProgressBar({ current, total, caseId }) {
  const percentage = (current / total) * 100;

  return (
    <div className="progress-bar-container">
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="progress-text">
        Question {current} of {total} • Case {caseId}
      </div>
    </div>
  );
}

export default ProgressBar;
