# NEST 2.0 - Pharmacovigilance Follow-up System

**MVP Hackathon Prototype**

A secure, branded follow-up system for collecting adverse event data from patients and healthcare professionals with conditional questionnaires and real-time validation.

## 🎯 Problem Statement

Patients and healthcare professionals frequently ignore or incompletely respond to follow-up requests for adverse-event reports because messages are untrusted and questionnaires are burdensome, resulting in incomplete safety data and regulatory risk.

## ✨ Key Features (MVP)

- ✅ **Secure branded follow-up links** with verification landing page
- ✅ **Conditional/dynamic questionnaires** that only ask missing fields
- ✅ **Real-time validation** (date checks, required fields)
- ✅ **Save & Resume** capability with auto-save
- ✅ **Role-specific flows** (Patient vs. HCP)
- ✅ **Trust elements** (branding, case reference, verification phone number)
- ✅ **Submission receipts** with confirmation ID

## 📁 Project Structure

```
nest2/
├── wireframes.html          # Complete wireframes for all 3 pages
├── backend/                 # Express.js backend
│   ├── server.js           # Main server with endpoints
│   └── package.json
└── frontend/               # React frontend
    ├── src/
    │   ├── App.jsx         # Main app with routing
    │   ├── pages/
    │   │   ├── VerificationPage.jsx      # Landing/verification
    │   │   ├── QuestionnairePage.jsx     # Dynamic questionnaire
    │   │   └── ConfirmationPage.jsx      # Success page
    │   ├── components/
    │   │   ├── ConditionalQuestion.jsx   # Question renderer
    │   │   └── ProgressBar.jsx          # Progress indicator
    │   └── styles/          # All CSS files
    └── package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Modern web browser

### 1. Start Backend

```bash
cd backend
npm install
npm start
```

Backend runs on: **http://localhost:3001**

Endpoints:
- `GET /api/health` - Health check
- `GET /api/cases` - All 8 synthetic cases
- `GET /api/cases/:token` - Specific case by token
- `POST /api/submit` - Submit follow-up

### 2. Start Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

### 3. Test the Flow

**Example URLs to test:**

Patient Case (High Severity):
```
http://localhost:3000/verify/abc123xyz
```

HCP Case (Medium Severity):
```
http://localhost:3000/verify/def456uvw
```

All available tokens:
- `abc123xyz` (case_001 - Patient, High)
- `def456uvw` (case_002 - HCP, Medium)
- `ghi789rst` (case_003 - Patient, Low)
- `jkl012opq` (case_004 - Patient, High)
- `mno345lmn` (case_005 - HCP, Medium)
- `pqr678ijk` (case_006 - Patient, High)
- `stu901ghi` (case_007 - Patient, Low)
- `vwx234def` (case_008 - HCP, High)

## 📊 Synthetic Dataset

8 cases with varying:
- Reporter types (patient/HCP)
- Severity levels (low/medium/high)
- Missing fields (2-3 per case)
- Languages (English/Hindi)
- Contact channels (email/SMS)

## 🎨 Wireframes

Open `wireframes.html` in any browser to view complete wireframes for:
1. **Invitation Message** (SMS/Email)
2. **Verification Landing Page** (with trust elements)
3. **Conditional Questionnaire** (1-2 screens)
   - Patient version with explanations
   - HCP version with prefilled confirmations
   - Submission confirmation

## 🏗️ Architecture

### Data Flow

```
User clicks link
    ↓
Frontend fetches /api/cases/:token
    ↓
Verification page displays case context
    ↓
User consents
    ↓
Questionnaire renders only missing_fields
    ↓
Each answer validated real-time
    ↓
Auto-save to localStorage every 5 seconds
    ↓
Submit → POST /api/submit
    ↓
Confirmation page with receipt
```

### Conditional Logic

The questionnaire only asks questions for fields in the `missing_fields` array:

```javascript
// Example case data
{
  "case_id": "case_001",
  "missing_fields": ["outcome_details", "onset_date"],
  // ... other fields
}
```

The `ConditionalQuestion` component renders appropriate input types:
- **Date picker** for dates (with future date validation)
- **Radio buttons** for outcomes
- **Text inputs** for doses
- **Textareas** for free text
- **Selects** for dropdowns

## 🔒 Security & Trust Features

- Unique single-use tokens (expires 72 hours)
- HTTPS encryption (in production)
- Consent capture with timestamp
- Case reference for verification
- Phone number for human verification
- Audit trail (submission metadata)

## 📱 Responsive Design

- Mobile-first approach
- Touch-friendly buttons
- Readable fonts (16px minimum)
- Stacked layouts on mobile
- Full-width buttons on small screens

## 🎯 Success Metrics (Demo Targets)

1. **Follow-up completion rate**: 60% (baseline: 30%)
2. **Average time-to-complete**: <5 minutes
3. **Field completeness**: ≥90% required fields filled

## 🔧 Technical Stack

**Backend:**
- Node.js + Express.js
- In-memory data store (demo)
- CORS enabled
- JSON API

**Frontend:**
- React 18
- React Router v6
- CSS3 with animations
- localStorage for auto-save

## 📝 Future Enhancements (Out of MVP Scope)

- Multi-language support (currently just structure)
- Rule-based prioritization engine
- Safety team dashboard
- Email/SMS delivery integration
- PDF receipt generation
- Full GDPR/HIPAA compliance
- Production database (PostgreSQL)
- User authentication (SSO)

## 👥 Team Roles

- **Frontend Developer**: Verification page, questionnaire, routing
- **Backend Developer**: API endpoints, data validation
- **UX Designer**: Wireframes, trust elements, copy
- **Product Manager**: Requirements, flow design, demo scenarios

## 📄 License

MIT License - Hackathon Prototype

## 🤝 Contributing

This is a hackathon MVP. For production deployment:
1. Replace in-memory storage with database
2. Add proper authentication
3. Implement email/SMS delivery
4. Add comprehensive error handling
5. Security audit
6. GDPR/HIPAA compliance review

## 📧 Contact

Safety Desk: +91-XXXXXXXXXX (placeholder)

---

**Built for the Pharmacovigilance Hackathon 2025**

Reducing burden, increasing trust, improving safety data quality.
