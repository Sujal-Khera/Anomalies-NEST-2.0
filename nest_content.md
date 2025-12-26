**Final one-sentence problem statement (agreed)**

Patients and healthcare professionals frequently ignore or incompletely
respond to follow-up requests for adverse-event reports because messages
are untrusted and questionnaires are burdensome, resulting in incomplete
safety data and regulatory risk.

**Top 5 pain points (ranked) with root-cause summaries**

1.  **Lack of recipient trust (messages look like spam) --- root cause**

    -   Follow-up messages lack verifiable sender identity and
        contextual proof (case reference, branded contact, clear
        purpose). Many systems send generic links with no single-use
        verification or clear contact path; recipients treat them as
        potential scams.

2.  **High time burden for clinicians and patients --- root cause**

    -   Questionnaires are long, repetitive, and not tailored to the
        recipient's role or what is already known. Manual follow-ups
        ignore role-specific constraints (clinician time vs patient
        time) and do not support ultra-short responses.

3.  **One-size-fits-all questionnaires that ask unnecessary questions
    --- root cause**

    -   Follow-up workflows are designed for regulatory completeness
        rather than recipient convenience; they fail to dynamically
        adapt to which fields are missing and which are irrelevant for a
        given reporter.

4.  **No automated prioritization --- root cause**

    -   All follow-ups are treated equally; there is no triage to focus
        human effort on high-risk cases. This wastes safety-team
        bandwidth on low-impact or already-resolved items.

5.  **Language and cultural barriers reduce comprehension --- root
    cause**

    -   Communications and question phrasing are not localized; medical
        terms and formal phrasing confuse many recipients. There is no
        simple, region-aware phrasing or support for alternate
        languages.

**Personas (finalized) --- needs, constraints, trust drivers**

1.  **Patient**

    -   Needs: extremely simple, short requests; reassurance of
        legitimacy; explanation why their answers matter.

    -   Constraints: low health literacy, limited time, concern about
        privacy and scams.

    -   Trust drivers: company branding, case ID, minimal personal info
        shown, consent statement, clear contact/helpline.

2.  **Healthcare Professional (HCP: doctor, nurse, pharmacist)**

    -   Needs: one-line summary plus 1--2 quick actions; ability to
        accept prefilled values or confirm by single click.

    -   Constraints: high workload, interrupted environment,
        legal/regulatory concerns.

    -   Trust drivers: institutional sender, concise prefilled context,
        explicit CV/phone contact for verification.

3.  **Pharmacovigilance Safety Team Member**

    -   Needs: structured, validated data; audit trails; triaging to
        find urgent/high-risk events.

    -   Constraints: limited analysts, backlog of cases, compliance
        obligations.

    -   Trust drivers: data validation, prioritization, audit logs,
        export-friendly formats.

4.  **Regulator (stakeholder)**

    -   Needs: accuracy, traceability, timely reporting; demonstration
        of compliance.

    -   Constraints: legal and procedural thresholds.

    -   Trust drivers: auditable logs, clear evidence of consent,
        minimal missing critical fields.

**MoSCoW scope for hackathon (final, with owners)**

**Must (deliver for demo --- day 1--3)**

-   Secure branded follow-up link + verification landing page. *(Owner:
    Frontend + Product)*

-   Conditional/dynamic questionnaire that only asks missing fields and
    supports save/resume. *(Owner: Frontend + UX)*

-   Real-time basic validation (numeric/date checks, simple logic).
    *(Owner: Frontend + Backend)*

-   Rule-based prioritization engine (High/Medium/Low) and a computed
    risk score. *(Owner: Backend / AI dev)*

-   Minimal Safety Team dashboard listing cases, status, priority, and
    missing fields. *(Owner: Backend + Frontend)*

**Should (if timeline allows)**

-   Multilingual toggle and content in +1 language (English + one local
    language). *(Owner: UX + Frontend)*

-   Audit metadata capture (consent timestamp, IP placeholder, event
    logs). *(Owner: Backend)*

**Could (stretch goals)**

-   Mock AI autofill suggestion for specific fields (demo-only).
    *(Owner: AI dev)*

-   Short chatbot helper (text) to clarify questions. *(Owner:
    Frontend/AI)*

**Won't (out of scope for hackathon)**

-   Full GDPR/HIPAA certification or integration with live regulatory
    submission systems.

-   Full production authentication and SSO for corporate users.

**Prioritized feature list with owners and reason (top 10)**

1.  Secure branded link + landing verification --- Frontend / Product
    --- builds trust first.

2.  Conditional questionnaire engine --- Frontend + UX --- reduces
    burden & increases completion.

3.  Real-time validation rules --- Frontend + Backend --- improves data
    quality.

4.  Rule-based prioritization/risk scoring --- Backend (AI dev) ---
    directs human effort.

5.  Safety dashboard (list + filters) --- Frontend + Backend --- shows
    value to safety team.

6.  Save/resume session --- Frontend + Backend --- reduces abandonment.

7.  Simple templated email/SMS with case ID and hotline --- Product +
    Frontend --- trust driver.

8.  Multilingual text resource file + toggle --- UX + Frontend ---
    global readiness proof.

9.  Audit log (consent timestamp / submission timestamp) --- Backend ---
    compliance proof point.

10. Mock synthetic dataset + API endpoint --- Backend / Data Engineer
    --- enables demo testing.

Owners are role suggestions for a typical 5-person hackathon team;
reassign based on your actual team.

**Success metrics (3 primary) --- baseline assumptions and demo
targets**

1.  **Follow-up completion rate (demo)**

    -   Baseline (assumed): 30% (typical incomplete follow-ups in many
        organizations).

    -   Demo target: 60% completion on synthetic recipients (measure:
        percent that finish questionnaire within demo flow).

    -   How to measure in demo: provide 20 synthetic recipients; run the
        demo flow and track completions.

2.  **Average time-to-complete**

    -   Baseline (assumed): unknown; for long forms typically \>10
        minutes.

    -   Demo target: mean time \< 5 minutes.

    -   How to measure: instrument timestamps on landing and submission
        for synthetic testers.

3.  **Completeness of required fields**

    -   Baseline (assumed): 70% of required fields present after first
        follow-up.

    -   Demo target: \>= 90% required fields correctly filled (validated
        by real-time checks).

    -   How to measure: evaluate submitted mock records for completeness
        and validation pass rate.

Secondary metric (for judges): **Priority triage accuracy (rule-based)**
--- expected \>90% alignment with supplied ground-truth risk labels in
the synthetic set.

**Assumptions (explicit)**

1.  No access to real PHI; all data used in demo is synthetic or
    anonymized.

2.  Baseline response rate is unknown --- using 30% as modeling baseline
    for demo communication. Document this assumption in the pitch.

3.  Consent obtained at landing page is acceptable for the demo context;
    legal/production consent flows will be addressed later.

4.  Timeboxed 48--72 hours development window; simplest implementations
    preferred.

5.  Judges will value: clarity of problem, measurable impact, and
    demonstration of trust & prioritization.

**Top risks and mitigations**

1.  **Risk:** No domain expert to validate medical logic.

    -   Mitigation: use problem statement quotes, basic medical logic
        rules, and clearly label assumptions; emphasize human-in-loop
        for production.

2.  **Risk:** Backend work takes more time than planned.

    -   Mitigation: use mock APIs / static JSON endpoints and
        progressively replace with simple server routes.

3.  **Risk:** UI/UX polish insufficient for demo.

    -   Mitigation: focus on a small number of screens (landing → 2--3
        question screens → submit) with clear flows and copy.

4.  **Risk:** Judges ask about compliance details we don't fully
    implement.

    -   Mitigation: prepare a single slide listing compliance controls
        (consent, audit logs, encryption in transit, role-based access)
        and clearly mark them as "conceptual for demo".

5.  **Risk:** Language translation errors reduce clarity.

    -   Mitigation: include only one additional language translated by a
        reliable native speaker on the team or a short, carefully edited
        set of strings.

**Sample synthetic dataset (schema and 8 example rows to use in demo)**

**Schema (fields):**

-   case_id (string)

-   reporter_type (patient / hcp)

-   known_fields: {age, sex, drug_name, dose, initial_report_date,
    hospitalization_flag} --- may be partially filled

-   missing_fields: list of required follow-up fields (free text for
    demo)

-   severity_label (low/medium/high) --- ground-truth for demo triage

-   contact_channel (email / sms)

-   language_preference (en / hi)

-   trust_score_hint (boolean: has prior company interaction)

**8 example rows (abbreviated):**

1.  case_001 --- patient --- age: 67, drug: X, hospitalization_flag: yes
    --- missing: outcome details, onset_date --- severity: high ---
    email --- en --- prior_interaction: false

2.  case_002 --- hcp --- age: 34, drug: Y --- missing: dose,
    concomitant_medications --- severity: medium --- sms --- en ---
    prior: true

3.  case_003 --- patient --- age: 25, drug: Z --- missing:
    allergy_history, severity details --- low --- email --- hi ---
    prior: false

4.  case_004 --- patient --- age: 38, drug: X --- missing:
    pregnancy_status --- high --- sms --- hi --- prior: false

5.  case_005 --- hcp --- age: 54, drug: Y, hospitalization: no ---
    missing: lab_results --- medium --- email --- en --- prior: true

6.  case_006 --- patient --- age: 16, drug: W --- missing: weight,
    dosage_form --- high --- sms --- en --- prior: false

7.  case_007 --- patient --- age: 45, drug: X --- missing:
    concomitant_medications --- low --- email --- hi --- prior: false

8.  case_008 --- hcp --- age: 72, drug: Z, hospitalization yes ---
    missing: exact admission/discharge dates --- high --- sms --- en ---
    prior: true

Use this small dataset to demonstrate prioritization and completion
improvements in your dashboard and demo scenarios.

**User journeys (concise, step-by-step) --- two priority journeys**

**Patient journey (short)**

1.  Receive SMS: "PharmaCo Safety --- follow-up needed about case
    REF#case_001. Click secure link." (single-use link, expires 72
    hours)

2.  Click → verification landing: branded header, case reference
    (partial), brief purpose statement, consent checkbox, "Call safety
    desk" phone number.

3.  Begin questionnaire: only two questions shown (onset date, outcome).
    Tooltips explain terms in plain language. Option to leave and
    resume.

4.  Real-time validation: onset date cannot be future; outcome must be
    one of simple options.

5.  Submit → quick thank-you and optional download of submission receipt
    (audit token). System flags submission as completed; safety
    dashboard updates.

**HCP journey (ultra-short)**

1.  Receive email with subject: "Urgent: Follow-up needed for
    REF#case_002 --- 2 quick confirmations." Includes one-line summary
    of known info.

2.  Click secure link → verification → shows prefilled values with a
    "Confirm" checkbox next to each and one optional field to fill
    (dose).

3.  HCP confirms in \<60 seconds by clicking confirm + optional short
    free-text note. Submit. Safety dashboard updates; case marked as
    medium priority.

**Example verification & invitation message copy (templates to use in
demo)**

**SMS / Email subject (short):**\
PharmaCo Safety --- Follow-up required for REF#case_001

**Landing header copy (short):**\
PharmaCo Patient Safety --- Follow-up for REF#case_001\
We are following up about a previously reported reaction to
\[drug_name\]. This secure form will take less than 5 minutes. Your
responses help ensure safe use for others. For verification, call our
safety desk at +91-XXXXXXXXXX.

**Consent snippet:**\
I consent to provide this information to PharmaCo for safety assessment
and understand that it will be used in compliance with privacy policies.
\[checkbox\] I consent.
