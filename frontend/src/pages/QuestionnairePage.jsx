import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ConditionalQuestion from '../components/ConditionalQuestion';
import ProgressBar from '../components/ProgressBar';
import '../styles/QuestionnairePage.css';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001/api';

function QuestionnairePage() {
  const { token } = useParams();
  const navigate = useNavigate();
  
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCaseData();
    loadSavedProgress();
  }, [token]);

  useEffect(() => {
    // Auto-save progress every 5 seconds
    const saveInterval = setInterval(() => {
      saveProgress();
    }, 5000);
    
    return () => clearInterval(saveInterval);
  }, [responses]);

  const fetchCaseData = async () => {
    try {
      const response = await fetch(`${API_BASE}/cases/${token}`);
      const data = await response.json();
      
      if (data.success) {
        setCaseData(data.case);
      } else {
        alert('Invalid case');
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to load case');
    } finally {
      setLoading(false);
    }
  };

  const loadSavedProgress = () => {
    const saved = localStorage.getItem(`progress_${token}`);
    if (saved) {
      const { responses: savedResponses, questionIndex } = JSON.parse(saved);
      setResponses(savedResponses);
      setCurrentQuestionIndex(questionIndex);
    }
  };

  const saveProgress = () => {
    if (Object.keys(responses).length > 0) {
      localStorage.setItem(`progress_${token}`, JSON.stringify({
        responses,
        questionIndex: currentQuestionIndex,
        timestamp: new Date().toISOString()
      }));
    }
  };

  const handleAnswerChange = (fieldName, value) => {
    setResponses(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleNext = () => {
    const currentField = caseData.missing_fields[currentQuestionIndex];
    
    // Basic validation
    if (!responses[currentField] || responses[currentField].trim() === '') {
      alert('Please answer this question before proceeding');
      return;
    }
    
    if (currentQuestionIndex < caseData.missing_fields.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    
    try {
      const response = await fetch(`${API_BASE}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          case_id: caseData.case_id,
          token: token,
          responses: responses,
          metadata: {
            consent_timestamp: localStorage.getItem(`consent_${token}`),
            completion_time: new Date().toISOString(),
            reporter_type: caseData.reporter_type
          }
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Clear saved progress
        localStorage.removeItem(`progress_${token}`);
        
        // Navigate to confirmation with data
        navigate('/confirmation', { 
          state: { 
            confirmation_id: data.confirmation_id,
            case_id: data.case_id,
            timestamp: data.timestamp
          } 
        });
      } else {
        alert('Submission failed: ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveAndExit = () => {
    saveProgress();
    alert('Progress saved! You can return to this link anytime within 72 hours.');
    window.close();
  };

  if (loading) {
    return (
      <div className="questionnaire-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading questionnaire...</p>
        </div>
      </div>
    );
  }

  if (!caseData) {
    return null;
  }

  const currentField = caseData.missing_fields[currentQuestionIndex];
  const totalQuestions = caseData.missing_fields.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="questionnaire-container">
      <div className="questionnaire-card">
        {/* Progress Bar */}
        <ProgressBar 
          current={currentQuestionIndex + 1}
          total={totalQuestions}
          caseId={caseData.case_id}
        />

        {/* Question */}
        <div className="question-section">
          <ConditionalQuestion
            fieldName={currentField}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={totalQuestions}
            value={responses[currentField] || ''}
            onChange={(value) => handleAnswerChange(currentField, value)}
            reporterType={caseData.reporter_type}
          />
        </div>

        {/* Navigation */}
        <div className="navigation-section">
          {currentQuestionIndex > 0 && (
            <button 
              className="btn-secondary"
              onClick={handlePrevious}
            >
              ← Previous Question
            </button>
          )}
          
          <button 
            className={isLastQuestion ? "btn-submit" : "btn-primary"}
            onClick={handleNext}
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : (isLastQuestion ? 'Submit Follow-up ✓' : 'Next Question →')}
          </button>
          
          <button 
            className="btn-text"
            onClick={handleSaveAndExit}
          >
            Save & Exit
          </button>
        </div>

        {/* Auto-save Indicator */}
        <div className="auto-save-notice">
          <span className="save-icon">💾</span>
          Your progress is automatically saved. You can return anytime using your link.
        </div>
      </div>
    </div>
  );
}

export default QuestionnairePage;
