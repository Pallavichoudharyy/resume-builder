import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';

export default function Skills() {
  const { resumeData, addSkill, removeSkill } = useResume();
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    if (resumeData.skills.some(s => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setInput('');
      return;
    }
    addSkill(trimmed);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">⚡</span>
        Skills
      </h2>

      <div className="skills-container">
        {resumeData.skills.map(skill => (
          <span key={skill.id} className="skill-tag">
            {skill.name}
            <button
              id={`remove-skill-${skill.id}`}
              onClick={() => removeSkill(skill.id)}
              aria-label={`Remove ${skill.name}`}
              title="Remove"
            >×</button>
          </span>
        ))}
        {resumeData.skills.length === 0 && (
          <span className="text-muted">No skills added yet. Add some below ↓</span>
        )}
      </div>

      <div className="skill-input-row">
        <input
          id="skill-input"
          className="form-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a skill and press Enter (e.g. React, Python)"
        />
        <button
          id="add-skill-btn"
          className="btn btn-primary"
          onClick={handleAdd}
          disabled={!input.trim()}
        >Add</button>
      </div>

      <div className="text-muted" style={{ marginTop: '8px' }}>
        💡 Press <kbd style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: '4px', padding: '1px 6px', fontSize: '0.75rem' }}>Enter</kbd> or <kbd style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: '4px', padding: '1px 6px', fontSize: '0.75rem' }}>,</kbd> to quickly add a skill
      </div>

      {/* Quick-add suggestions */}
      <div style={{ marginTop: '16px' }}>
        <div className="text-muted" style={{ marginBottom: '8px' }}>Quick add:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {['JavaScript', 'React', 'Node.js', 'Python', 'Java', 'SQL', 'Git', 'TypeScript', 'CSS', 'AWS'].map(s => (
            <button
              key={s}
              className="btn btn-secondary"
              style={{ fontSize: '0.75rem', padding: '4px 10px' }}
              onClick={() => { addSkill(s); }}
              disabled={resumeData.skills.some(sk => sk.name === s)}
            >{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
