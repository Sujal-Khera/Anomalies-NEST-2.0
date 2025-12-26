// NEST 2.0 Backend - Simple Express Server
// Provides /api/cases endpoint with 8 synthetic rows and /api/submit endpoint

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Synthetic dataset - 8 cases from the requirements doc
const cases = [
  {
    case_id: "case_001",
    token: "abc123xyz",
    reporter_type: "patient",
    known_fields: {
      age: 67,
      sex: "F",
      drug_name: "Drug X",
      dose: null,
      initial_report_date: "2024-11-15",
      hospitalization_flag: true
    },
    missing_fields: ["outcome_details", "onset_date"],
    severity_label: "high",
    contact_channel: "email",
    language_preference: "en",
    trust_score_hint: false,
    status: "pending"
  },
  {
    case_id: "case_002",
    token: "def456uvw",
    reporter_type: "hcp",
    known_fields: {
      age: 34,
      sex: "M",
      drug_name: "Drug Y",
      dose: null,
      initial_report_date: "2024-12-01",
      hospitalization_flag: null
    },
    missing_fields: ["dose", "concomitant_medications"],
    severity_label: "medium",
    contact_channel: "sms",
    language_preference: "en",
    trust_score_hint: true,
    status: "pending"
  },
  {
    case_id: "case_003",
    token: "ghi789rst",
    reporter_type: "patient",
    known_fields: {
      age: 25,
      sex: "F",
      drug_name: "Drug Z",
      dose: "50mg",
      initial_report_date: "2024-12-10",
      hospitalization_flag: false
    },
    missing_fields: ["allergy_history", "severity_details"],
    severity_label: "low",
    contact_channel: "email",
    language_preference: "hi",
    trust_score_hint: false,
    status: "pending"
  },
  {
    case_id: "case_004",
    token: "jkl012opq",
    reporter_type: "patient",
    known_fields: {
      age: 38,
      sex: "F",
      drug_name: "Drug X",
      dose: "100mg",
      initial_report_date: "2024-11-28",
      hospitalization_flag: null
    },
    missing_fields: ["pregnancy_status"],
    severity_label: "high",
    contact_channel: "sms",
    language_preference: "hi",
    trust_score_hint: false,
    status: "pending"
  },
  {
    case_id: "case_005",
    token: "mno345lmn",
    reporter_type: "hcp",
    known_fields: {
      age: 54,
      sex: "M",
      drug_name: "Drug Y",
      dose: "75mg",
      initial_report_date: "2024-12-05",
      hospitalization_flag: false
    },
    missing_fields: ["lab_results"],
    severity_label: "medium",
    contact_channel: "email",
    language_preference: "en",
    trust_score_hint: true,
    status: "pending"
  },
  {
    case_id: "case_006",
    token: "pqr678ijk",
    reporter_type: "patient",
    known_fields: {
      age: 16,
      sex: "M",
      drug_name: "Drug W",
      dose: null,
      initial_report_date: "2024-12-08",
      hospitalization_flag: null
    },
    missing_fields: ["weight", "dosage_form"],
    severity_label: "high",
    contact_channel: "sms",
    language_preference: "en",
    trust_score_hint: false,
    status: "pending"
  },
  {
    case_id: "case_007",
    token: "stu901ghi",
    reporter_type: "patient",
    known_fields: {
      age: 45,
      sex: "M",
      drug_name: "Drug X",
      dose: "200mg",
      initial_report_date: "2024-12-12",
      hospitalization_flag: false
    },
    missing_fields: ["concomitant_medications"],
    severity_label: "low",
    contact_channel: "email",
    language_preference: "hi",
    trust_score_hint: false,
    status: "pending"
  },
  {
    case_id: "case_008",
    token: "vwx234def",
    reporter_type: "hcp",
    known_fields: {
      age: 72,
      sex: "F",
      drug_name: "Drug Z",
      dose: "25mg",
      initial_report_date: "2024-11-20",
      hospitalization_flag: true
    },
    missing_fields: ["exact_admission_date", "exact_discharge_date"],
    severity_label: "high",
    contact_channel: "sms",
    language_preference: "en",
    trust_score_hint: true,
    status: "pending"
  }
];

// In-memory submissions store (for demo purposes)
let submissions = [];

// ROUTES

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'NEST 2.0 Backend Running' });
});

// GET all cases
app.get('/api/cases', (req, res) => {
  res.json({
    success: true,
    count: cases.length,
    cases: cases
  });
});

// GET specific case by token
app.get('/api/cases/:token', (req, res) => {
  const { token } = req.params;
  const caseData = cases.find(c => c.token === token);
  
  if (!caseData) {
    return res.status(404).json({
      success: false,
      message: 'Case not found or link expired'
    });
  }
  
  res.json({
    success: true,
    case: caseData
  });
});

// POST submit follow-up
app.post('/api/submit', (req, res) => {
  const { case_id, token, responses, metadata } = req.body;
  
  // Basic validation
  if (!case_id || !token || !responses) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: case_id, token, responses'
    });
  }
  
  // Verify case exists
  const caseData = cases.find(c => c.case_id === case_id && c.token === token);
  if (!caseData) {
    return res.status(404).json({
      success: false,
      message: 'Invalid case_id or token'
    });
  }
  
  // Create submission record
  const timestamp = new Date().toISOString();
  const confirmation_id = `CONF-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
  
  const submission = {
    confirmation_id,
    case_id,
    token,
    responses,
    metadata: {
      ...metadata,
      submitted_at: timestamp,
      ip_address: req.ip || 'unknown'
    },
    timestamp
  };
  
  submissions.push(submission);
  
  // Update case status
  caseData.status = 'submitted';
  caseData.submitted_at = timestamp;
  
  console.log(`✓ Submission received: ${confirmation_id} for ${case_id}`);
  
  res.json({
    success: true,
    message: 'Follow-up submitted successfully',
    confirmation_id,
    timestamp,
    case_id
  });
});

// GET submissions (for dashboard/testing)
app.get('/api/submissions', (req, res) => {
  res.json({
    success: true,
    count: submissions.length,
    submissions: submissions
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║   NEST 2.0 Backend Server                    ║
║   Pharmacovigilance Follow-up System         ║
╚═══════════════════════════════════════════════╝

✓ Server running on http://localhost:${PORT}
✓ Synthetic dataset: ${cases.length} cases loaded
✓ Endpoints available:
  - GET  /api/health
  - GET  /api/cases
  - GET  /api/cases/:token
  - POST /api/submit
  - GET  /api/submissions

Ready for frontend integration!
  `);
});

module.exports = app;
