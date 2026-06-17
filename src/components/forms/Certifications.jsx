import React from 'react';
import { useResume } from '../../context/ResumeContext';
import FormField from '../ui/FormField';

const blank = () => ({ name: '' });

export default function Certifications() {
  const { resumeData, addEntry, updateEntry, removeEntry } = useResume();
  const entries = resumeData.certifications;

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">🏆</span>
        Certifications
      </h2>

      {entries.map((cert, idx) => (
        <div key={cert.id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div style={{ flex: 1 }}>
            <input
              id={`cert-${cert.id}`}
              className="form-input"
              value={cert.name}
              onChange={e => updateEntry('certifications', cert.id, 'name', e.target.value)}
              placeholder={`e.g. AWS Certified Developer, Google Analytics, #${idx + 1}`}
            />
          </div>
          <button
            id={`remove-cert-${cert.id}`}
            className="btn btn-danger"
            style={{ marginTop: '0', flexShrink: 0 }}
            onClick={() => removeEntry('certifications', cert.id)}
          >✕</button>
        </div>
      ))}

      {entries.length === 0 && (
        <div className="text-muted" style={{ marginBottom: '12px', textAlign: 'center', padding: '12px' }}>
          No certifications added. Click below to add one.
        </div>
      )}

      <button
        id="add-cert-btn"
        className="btn btn-ghost"
        onClick={() => addEntry('certifications', blank())}
      >
        + Add Certification
      </button>
    </div>
  );
}
