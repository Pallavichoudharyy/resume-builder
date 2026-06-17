import React from 'react';
import { useResume } from '../../context/ResumeContext';
import FormField from '../ui/FormField';

const blank = () => ({ degree: '', institution: '', year: '', cgpa: '' });

export default function Education() {
  const { resumeData, addEntry, updateEntry, removeEntry } = useResume();
  const entries = resumeData.education;

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">🎓</span>
        Education
      </h2>

      {entries.map((edu, idx) => (
        <div key={edu.id} className="entry-card">
          <div className="entry-card-header">
            <span>Education #{idx + 1}</span>
            <button
              id={`remove-edu-${edu.id}`}
              className="btn btn-danger"
              onClick={() => removeEntry('education', edu.id)}
            >✕ Remove</button>
          </div>

          <div className="form-row">
            <FormField label="Degree / Qualification *" id={`degree-${edu.id}`}>
              <input
                id={`degree-${edu.id}`}
                className="form-input"
                value={edu.degree}
                onChange={e => updateEntry('education', edu.id, 'degree', e.target.value)}
                placeholder="B.Tech in Computer Science"
              />
            </FormField>
            <FormField label="Institution *" id={`inst-${edu.id}`}>
              <input
                id={`inst-${edu.id}`}
                className="form-input"
                value={edu.institution}
                onChange={e => updateEntry('education', edu.id, 'institution', e.target.value)}
                placeholder="MIT, IIT, etc."
              />
            </FormField>
          </div>

          <div className="form-row">
            <FormField label="Year of Graduation" id={`year-${edu.id}`}>
              <input
                id={`year-${edu.id}`}
                className="form-input"
                value={edu.year}
                onChange={e => updateEntry('education', edu.id, 'year', e.target.value)}
                placeholder="2024"
              />
            </FormField>
            <FormField label="Percentage / CGPA" id={`cgpa-${edu.id}`}>
              <input
                id={`cgpa-${edu.id}`}
                className="form-input"
                value={edu.cgpa}
                onChange={e => updateEntry('education', edu.id, 'cgpa', e.target.value)}
                placeholder="9.2 CGPA / 92%"
              />
            </FormField>
          </div>
        </div>
      ))}

      <button
        id="add-education-btn"
        className="btn btn-ghost"
        onClick={() => addEntry('education', blank())}
      >
        + Add Education
      </button>
    </div>
  );
}
