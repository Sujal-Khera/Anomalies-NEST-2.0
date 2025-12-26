# NEST 2.0 - Deployment & Testing Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Clone and Setup

```bash
# Navigate to project directory
cd nest2

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

You should see:
```
╔═══════════════════════════════════════════════╗
║   NEST 2.0 Backend Server                    ║
║   Pharmacovigilance Follow-up System         ║
╚═══════════════════════════════════════════════╝

✓ Server running on http://localhost:3001
✓ Synthetic dataset: 8 cases loaded
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Browser will open automatically at `http://localhost:3000`

### Step 3: Test the Flow

Open in browser:
```
http://localhost:3000/verify/abc123xyz
```

This loads **case_001** (Patient, High Severity)

## 🧪 Testing Scenarios

### Scenario 1: Patient High-Severity Case

**URL:** `http://localhost:3000/verify/abc123xyz`

**Expected Flow:**
1. ✅ Landing page shows case REF#case_001
2. ✅ Known fields: Age 67, Drug X, Hospitalization Yes
3. ✅ Missing fields: Outcome details, Onset date (2 questions)
4. ✅ Click "Begin Follow-up" after consent
5. ✅ Question 1: "When did you first notice the reaction?" (Date picker)
6. ✅ Question 2: "What was the outcome?" (Radio buttons)
7. ✅ Submit → Confirmation page with receipt

**Validation to Test:**
- Try selecting future date → Should show error
- Leave question blank → Alert on next click
- Refresh mid-flow → Progress restored from localStorage

### Scenario 2: HCP Medium-Severity Case

**URL:** `http://localhost:3000/verify/def456uvw`

**Expected Flow:**
1. ✅ Landing page shows case REF#case_002
2. ✅ Reporter type: HCP
3. ✅ Missing fields: Dose, Concomitant medications (2 questions)
4. ✅ Question 1: Dose with amount + unit dropdown
5. ✅ Question 2: Concomitant medications (textarea, optional)

**HCP-Specific Features:**
- More concise tooltips
- Technical language appropriate for clinicians
- Faster flow (<60 seconds target)

### Scenario 3: Save & Resume

1. Start any case flow
2. Answer first question
3. Click "Save & Exit"
4. Close browser tab
5. Return to same URL
6. ✅ Progress should be restored
7. ✅ Answer carries over

## 📊 API Testing

### Test Backend Directly

**Health Check:**
```bash
curl http://localhost:3001/api/health
```

**Get All Cases:**
```bash
curl http://localhost:3001/api/cases
```

**Get Specific Case:**
```bash
curl http://localhost:3001/api/cases/abc123xyz
```

**Submit Follow-up:**
```bash
curl -X POST http://localhost:3001/api/submit \
  -H "Content-Type: application/json" \
  -d '{
    "case_id": "case_001",
    "token": "abc123xyz",
    "responses": {
      "onset_date": "2024-11-20",
      "outcome_details": "recovered"
    },
    "metadata": {
      "consent_timestamp": "2025-01-15T10:30:00Z"
    }
  }'
```

**View Submissions:**
```bash
curl http://localhost:3001/api/submissions
```

## 🎨 Wireframe Review

Open `wireframes.html` in any browser to review:
- Invitation message templates (SMS & Email)
- Verification landing page design
- Conditional questionnaire screens
- Confirmation page
- Technical architecture diagram

## 🔍 Key Features to Demonstrate

### 1. Trust Elements
- ✅ Branded header with company logo
- ✅ Case reference number (REF#)
- ✅ "What we know vs. need" transparency
- ✅ Security badge and encryption notice
- ✅ Phone number for verification
- ✅ Consent checkbox required

### 2. Conditional Logic
- ✅ Questions only for missing fields
- ✅ Different question types per field
- ✅ Role-specific tooltips (Patient vs. HCP)
- ✅ Dynamic question count in progress bar

### 3. Real-time Validation
- ✅ Date cannot be in future
- ✅ Required field checking
- ✅ Dose amount must be positive
- ✅ Visual feedback on validation errors

### 4. User Experience
- ✅ Progress bar (Question X of Y)
- ✅ Auto-save every 5 seconds
- ✅ Save & Exit button
- ✅ Previous/Next navigation
- ✅ Smooth animations
- ✅ Mobile responsive

### 5. Submission Flow
- ✅ POST to backend on submit
- ✅ Confirmation ID generated
- ✅ Timestamp recorded
- ✅ Receipt display
- ✅ Clear "What happens next" messaging

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 3001 is in use
lsof -i :3001

# Kill existing process if needed
kill -9 <PID>

# Or use different port
PORT=3002 npm start
```

### Frontend won't start
```bash
# Check if port 3000 is in use
lsof -i :3000

# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### CORS errors
- Ensure backend is running on port 3001
- Check `package.json` has `"proxy": "http://localhost:3001"`
- Restart both servers

### LocalStorage not working
- Check browser privacy settings
- Try incognito/private mode
- Clear browser cache

### Missing dependencies
```bash
# Backend
cd backend
npm install express cors

# Frontend
cd frontend
npm install react react-dom react-router-dom react-scripts
```

## 📱 Mobile Testing

### Using Chrome DevTools
1. Open http://localhost:3000/verify/abc123xyz
2. Press F12 for DevTools
3. Click "Toggle Device Toolbar" (Ctrl+Shift+M)
4. Select iPhone or Android device
5. Test full flow

### Using Real Device
1. Find your computer's local IP:
   ```bash
   # Mac/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. On mobile browser, navigate to:
   ```
   http://YOUR_IP:3000/verify/abc123xyz
   ```

## 🎯 Demo Presentation Checklist

Before the demo:
- [ ] Backend server running
- [ ] Frontend server running
- [ ] Browser tabs prepared with test cases
- [ ] Wireframes.html open for reference
- [ ] Cleared localStorage (fresh start)
- [ ] Tested all 3 scenarios
- [ ] Screenshot of confirmation page ready
- [ ] API endpoint demo ready (Postman/curl)

During the demo:
1. Show wireframes first (1 min)
2. Walk through patient case (2 min)
3. Demonstrate HCP case (1 min)
4. Show backend API (30 sec)
5. Explain technical architecture (1 min)
6. Q&A (2 min)

## 📈 Performance Metrics

**Expected Performance:**
- Page load: <2 seconds
- API response: <100ms
- Form submission: <500ms
- Auto-save: 5 second intervals
- Animation smoothness: 60fps

**To measure:**
```javascript
// In browser console
performance.getEntriesByType('navigation')[0].loadEventEnd - 
performance.getEntriesByType('navigation')[0].fetchStart
```

## 🔐 Security Notes (Production)

Current demo limitations:
- ❌ No HTTPS (use in production)
- ❌ No rate limiting
- ❌ No input sanitization
- ❌ No CSRF protection
- ❌ Tokens don't actually expire
- ❌ No database encryption

Production requirements:
- ✅ HTTPS everywhere
- ✅ Rate limiting (express-rate-limit)
- ✅ Input validation (joi/yup)
- ✅ CSRF tokens
- ✅ Token expiration logic
- ✅ Database encryption at rest
- ✅ Audit logging
- ✅ GDPR compliance

## 📝 Judging Criteria Alignment

**1. Problem Understanding (20%):**
- ✅ Clear problem statement
- ✅ Persona-driven design
- ✅ Pain point mapping

**2. Solution Quality (30%):**
- ✅ Conditional questionnaire
- ✅ Trust elements
- ✅ Role-specific flows
- ✅ Real-time validation

**3. Technical Implementation (25%):**
- ✅ Clean code structure
- ✅ RESTful API
- ✅ Responsive design
- ✅ Error handling

**4. User Experience (15%):**
- ✅ Intuitive flow
- ✅ Progress indicators
- ✅ Clear feedback
- ✅ Mobile friendly

**5. Presentation (10%):**
- ✅ Wireframes
- ✅ Live demo
- ✅ Code walkthrough
- ✅ Metrics discussion

## 🎉 Success Criteria

By end of demo, judges should see:
1. ✅ Verification page loads with case data
2. ✅ Only 2 questions asked (not all fields)
3. ✅ Validation working (date check)
4. ✅ Submission successful with confirmation
5. ✅ Backend logs showing submission
6. ✅ Mobile responsive design
7. ✅ Professional, trustworthy appearance

---

**Ready to demo? Run through Scenario 1 end-to-end first!**
