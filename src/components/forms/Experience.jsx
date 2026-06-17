import React from 'react';
import { useResume } from '../../context/ResumeContext';
import FormField from '../ui/FormField';

const blank = () => ({ jobTitle: '', company: '', duration: '', description: '' });

export default function Experience() {
  const { resumeData, addEntry, updateEntry, removeEntry } = useResume();
  const entries = resumeData.experience;

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">💼</span>
        Work Experience
      </h2>

      {entries.map((exp, idx) => (
        <div key={exp.id} className="entry-card">
          <div className="entry-card-header">
            <span>Experience #{idx + 1}</span>
            <button
              id={`remove-exp-${exp.id}`}
              className="btn btn-danger"
              onClick={() => removeEntry('experience', exp.id)}
            >✕ Remove</button>
          </div>

          <div className="form-row">
            <FormField label="Job Title *" id={`title-${exp.id}`}>
              <input
                id={`title-${exp.id}`}
                className="form-input"
                value={exp.jobTitle}
                onChange={e => updateEntry('experience', exp.id, 'jobTitle', e.target.value)}
                placeholder="Software Engineer"
              />
            </FormField>
            <FormField label="Company *" id={`company-${exp.id}`}>
              <input
                id={`company-${exp.id}`}
                className="form-input"
                value={exp.company}
                onChange={e => updateEntry('experience', exp.id, 'company', e.target.value)}
                placeholder="Google, Infosys, etc."
              />
            </FormField>
          </div>

          <FormField label="Duration" id={`duration-${exp.id}`}>
            <input
              id={`duration-${exp.id}`}
              className="form-input"
              value={exp.duration}
              onChange={e => updateEntry('experience', exp.id, 'duration', e.target.value)}
              placeholder="Jan 2022 – Present"
            />
          </FormField>

          <FormField label="Description / Responsibilities" id={`desc-${exp.id}`}>
            <textarea
              id={`desc-${exp.id}`}
              className="form-textarea"
              style={{ minHeight: '90px' }}
              value={exp.description}
              onChange={e => updateEntry('experience', exp.id, 'description', e.target.value)}
              placeholder="• Led a team of 5 engineers...&#10;• Improved performance by 40%..."
            />
          </FormField>
        </div>
      ))}

      <button
        id="add-experience-btn"
        className="btn btn-ghost"
        onClick={() => addEntry('experience', blank())}
      >
        + Add Experience
      </button>
    </div>
  );
}
