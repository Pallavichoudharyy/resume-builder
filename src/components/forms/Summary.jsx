import React from 'react';
import { useResume } from '../../context/ResumeContext';
import FormField from '../ui/FormField';

export default function Summary() {
  const { resumeData, updateSummary } = useResume();
  const text = resumeData.summary;
  const max = 600;

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">📝</span>
        Professional Summary
      </h2>

      <FormField label="Summary" id="summary">
        <textarea
          id="summary"
          className="form-textarea"
          style={{ minHeight: '140px' }}
          value={text}
          onChange={e => {
            if (e.target.value.length <= max) updateSummary(e.target.value);
          }}
          placeholder="Write a compelling 2–3 sentence summary highlighting your skills, experience, and career goals..."
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
          <span className="text-muted">{text.length}/{max}</span>
        </div>
      </FormField>

      <div style={{
        background: 'var(--accent-glow)',
        border: '1px solid var(--accent)',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px',
        fontSize: '0.78rem',
        color: 'var(--accent)',
        marginTop: '8px',
      }}>
        💡 <strong>Tip:</strong> A strong summary mentions your years of experience, top skills, and what value you bring. Keep it under 4 sentences.
      </div>
    </div>
  );
}
