import React from 'react';
import { useResume } from '../../context/ResumeContext';
import FormField from '../ui/FormField';

const blank = () => ({ name: '', technologies: '', description: '' });

export default function Projects() {
  const { resumeData, addEntry, updateEntry, removeEntry } = useResume();
  const entries = resumeData.projects;

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">🚀</span>
        Projects
      </h2>

      {entries.map((proj, idx) => (
        <div key={proj.id} className="entry-card">
          <div className="entry-card-header">
            <span>Project #{idx + 1}</span>
            <button
              id={`remove-proj-${proj.id}`}
              className="btn btn-danger"
              onClick={() => removeEntry('projects', proj.id)}
            >✕ Remove</button>
          </div>

          <FormField label="Project Name *" id={`pname-${proj.id}`}>
            <input
              id={`pname-${proj.id}`}
              className="form-input"
              value={proj.name}
              onChange={e => updateEntry('projects', proj.id, 'name', e.target.value)}
              placeholder="Resume Builder App"
            />
          </FormField>

          <FormField label="Technologies Used" id={`ptech-${proj.id}`}>
            <input
              id={`ptech-${proj.id}`}
              className="form-input"
              value={proj.technologies}
              onChange={e => updateEntry('projects', proj.id, 'technologies', e.target.value)}
              placeholder="React, Node.js, MongoDB, Tailwind CSS"
            />
          </FormField>

          <FormField label="Description" id={`pdesc-${proj.id}`}>
            <textarea
              id={`pdesc-${proj.id}`}
              className="form-textarea"
              style={{ minHeight: '80px' }}
              value={proj.description}
              onChange={e => updateEntry('projects', proj.id, 'description', e.target.value)}
              placeholder="Brief description of what the project does and your role..."
            />
          </FormField>
        </div>
      ))}

      <button
        id="add-project-btn"
        className="btn btn-ghost"
        onClick={() => addEntry('projects', blank())}
      >
        + Add Project
      </button>
    </div>
  );
}
