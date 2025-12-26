import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VerificationPage from './pages/VerificationPage';
import QuestionnairePage from './pages/QuestionnairePage';
import ConfirmationPage from './pages/ConfirmationPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/verify/:token" element={<VerificationPage />} />
          <Route path="/questionnaire/:token" element={<QuestionnairePage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/" element={
            <div style={{ padding: '40px', textAlign: 'center' }}>
              <h1>NEST 2.0 - Pharmacovigilance Follow-up System</h1>
              <p>Please use a valid verification link to access the follow-up form.</p>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
