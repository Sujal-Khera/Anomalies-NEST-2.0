import React from 'react';
import '../styles/ConditionalQuestion.css';

// Question configurations for different fields
const QUESTION_CONFIG = {
  onset_date: {
    label: 'When did you first notice the reaction?',
    type: 'date',
    placeholder: 'Select date',
    tooltip: 'The timing helps us understand if the reaction is related to the medication.',
    validation: (value) => {
      const selectedDate = new Date(value);
      const today = new Date();
      if (selectedDate > today) {
        return 'Date cannot be in the future';
      }
      return null;
    }
  },
  outcome_details: {
    label: 'What was the outcome?',
    type: 'radio',
    tooltip: 'Understanding how the reaction resolved helps us assess severity.',
    options: [
      { value: 'recovered', label: 'Recovered completely', sublabel: 'No lasting effects' },
      { value: 'recovering', label: 'Recovering', sublabel: 'Getting better but not fully recovered' },
      { value: 'not_recovered', label: 'Not recovered', sublabel: 'Symptoms ongoing' },
      { value: 'recovered_with_effects', label: 'Recovered with lasting effects', sublabel: 'Some permanent changes' },
      { value: 'unknown', label: 'Unknown', sublabel: '' }
    ],
    hasAdditionalText: true,
    additionalLabel: 'Additional details (optional):'
  },
  dose: {
    label: 'Dose administered:',
    type: 'dose',
    tooltip: 'The dose information helps assess the relationship between the medication and reaction.',
    validation: (value) => {
      if (!value.amount || value.amount <= 0) {
        return 'Please enter a valid dose amount';
      }
      return null;
    }
  },
  concomitant_medications: {
    label: 'Concomitant medications:',
    type: 'textarea',
    placeholder: 'List any other medications the patient was taking...',
    tooltip: 'Other medications can help explain interactions or alternative causes.',
    required: false
  },
  allergy_history: {
    label: 'Known allergies or allergy history:',
    type: 'textarea',
    placeholder: 'Describe any known allergies...',
    tooltip: 'Allergy history helps us identify potential hypersensitivity reactions.'
  },
  severity_details: {
    label: 'Severity details:',
    type: 'textarea',
    placeholder: 'Describe the severity of the reaction...',
    tooltip: 'Detailed severity information helps prioritize safety actions.'
  },
  pregnancy_status: {
    label: 'Was the patient pregnant at the time?',
    type: 'radio',
    tooltip: 'Pregnancy status is critical for assessing risk and required reporting.',
    options: [
      { value: 'yes', label: 'Yes', sublabel: '' },
      { value: 'no', label: 'No', sublabel: '' },
      { value: 'unknown', label: 'Unknown', sublabel: '' }
    ]
  },
  lab_results: {
    label: 'Relevant lab results:',
    type: 'textarea',
    placeholder: 'Enter any relevant lab test results...',
    tooltip: 'Lab results provide objective data about the reaction.',
    required: false
  },
  weight: {
    label: 'Patient weight:',
    type: 'number',
    placeholder: 'Enter weight',
    unit: 'kg',
    tooltip: 'Weight is important for dose calculations and risk assessment.'
  },
  dosage_form: {
    label: 'Dosage form:',
    type: 'select',
    tooltip: 'The form of medication can affect how reactions occur.',
    options: [
      { value: 'tablet', label: 'Tablet' },
      { value: 'capsule', label: 'Capsule' },
      { value: 'liquid', label: 'Liquid/Syrup' },
      { value: 'injection', label: 'Injection' },
      { value: 'topical', label: 'Topical/Cream' },
      { value: 'inhaler', label: 'Inhaler' },
      { value: 'other', label: 'Other' }
    ]
  },
  exact_admission_date: {
    label: 'Exact hospital admission date:',
    type: 'date',
    placeholder: 'Select admission date',
    tooltip: 'Precise dates help establish the timeline of events.'
  },
  exact_discharge_date: {
    label: 'Exact hospital discharge date:',
    type: 'date',
    placeholder: 'Select discharge date',
    tooltip: 'Discharge date helps us understand duration and outcome.'
  }
};

function ConditionalQuestion({ fieldName, questionNumber, totalQuestions, value, onChange, reporterType }) {
  const config = QUESTION_CONFIG[fieldName] || {
    label: fieldName.replace(/_/g, ' '),
    type: 'text',
    tooltip: 'Please provide this information to complete the follow-up.'
  };

  const [additionalText, setAdditionalText] = React.useState('');
  const [doseData, setDoseData] = React.useState({
    amount: '',
    unit: 'mg'
  });

  const handleDoseChange = (field, val) => {
    const newDoseData = { ...doseData, [field]: val };
    setDoseData(newDoseData);
    onChange(`${newDoseData.amount} ${newDoseData.unit}`);
  };

  const renderInput = () => {
    switch (config.type) {
      case 'date':
        return (
          <div className="input-wrapper">
            <input
              type="date"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="input-field"
              max={new Date().toISOString().split('T')[0]}
            />
            <div className="field-hint">Select the date when symptoms began</div>
          </div>
        );

      case 'radio':
        return (
          <div className="radio-group">
            {config.options.map((option, idx) => (
              <label key={idx} className="radio-option">
                <input
                  type="radio"
                  name={fieldName}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => onChange(e.target.value)}
                />
                <div className="radio-content">
                  <strong>{option.label}</strong>
                  {option.sublabel && <span className="sublabel">{option.sublabel}</span>}
                </div>
              </label>
            ))}
            
            {config.hasAdditionalText && (
              <div className="additional-text">
                <label>{config.additionalLabel}</label>
                <textarea
                  value={additionalText}
                  onChange={(e) => setAdditionalText(e.target.value)}
                  className="input-field"
                  placeholder="Please provide any additional information about the outcome..."
                  rows="4"
                />
              </div>
            )}
          </div>
        );

      case 'dose':
        return (
          <div className="dose-input">
            <input
              type="number"
              value={doseData.amount}
              onChange={(e) => handleDoseChange('amount', e.target.value)}
              className="input-field"
              placeholder="Amount"
              min="0"
              step="0.1"
            />
            <select
              value={doseData.unit}
              onChange={(e) => handleDoseChange('unit', e.target.value)}
              className="input-field unit-select"
            >
              <option value="mg">mg</option>
              <option value="g">g</option>
              <option value="mL">mL</option>
              <option value="tablets">tablets</option>
              <option value="mcg">mcg</option>
            </select>
          </div>
        );

      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="input-field"
            placeholder={config.placeholder}
            rows="5"
          />
        );

      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="input-field"
          >
            <option value="">-- Select --</option>
            {config.options.map((option, idx) => (
              <option key={idx} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'number':
        return (
          <div className="number-input">
            <input
              type="number"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="input-field"
              placeholder={config.placeholder}
              min="0"
            />
            {config.unit && <span className="unit-label">{config.unit}</span>}
          </div>
        );

      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="input-field"
            placeholder={config.placeholder}
          />
        );
    }
  };

  return (
    <div className="conditional-question">
      <div className="question-header">
        <h2>
          {questionNumber}. {config.label}
          {config.required !== false && <span className="required">*</span>}
        </h2>
      </div>

      {config.tooltip && (
        <div className="tooltip-box">
          <span className="tooltip-icon">💡</span>
          <strong>Why we ask:</strong> {config.tooltip}
        </div>
      )}

      <div className="question-body">
        {renderInput()}
      </div>
    </div>
  );
}

export default ConditionalQuestion;
