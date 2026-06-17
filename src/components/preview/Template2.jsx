import React from 'react';

export default function Template2({ data }) {
  const { personal, summary, education, experience, skills, projects, certifications } = data;

  return (
    <div className="resume-sheet tpl-classic">
      {/* ── Header ── */}
      <header className="tc-header">
        {personal.photo && (
          <img src={personal.photo} alt={personal.fullName} className="tc-photo" />
        )}
        <h1 className="tc-name">{personal.fullName || 'Your Name'}</h1>
        <div className="tc-contact-row">
          {personal.email && (
            <span className="tc-contact-item">✉ {personal.email}</span>
          )}
          {personal.phone && (
            <span className="tc-contact-item">📱 {personal.phone}</span>
          )}
          {personal.address && (
            <span className="tc-contact-item">📍 {personal.address}</span>
          )}
          {personal.linkedin && (
            <span className="tc-contact-item">🔗 {personal.linkedin.replace(/^https?:\/\//, '')}</span>
          )}
          {personal.github && (
            <span className="tc-contact-item">💻 {personal.github.replace(/^https?:\/\//, '')}</span>
          )}
        </div>
      </header>

      {/* ── Summary ── */}
      {summary && (
        <section className="tc-section">
          <div className="tc-section-title">Professional Summary</div>
          <p className="tc-summary">{summary}</p>
        </section>
      )}

      {/* ── Experience ── */}
      {experience.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-title">Work Experience</div>
          {experience.map(exp => (
            <div key={exp.id} className="tc-entry">
              <div className="tc-entry-row">
                <span className="tc-entry-title">{exp.jobTitle}</span>
                {exp.duration && <span className="tc-entry-date">{exp.duration}</span>}
              </div>
              {exp.company && <div className="tc-entry-sub">{exp.company}</div>}
              {exp.description && (
                <div className="tc-entry-desc" style={{ whiteSpace: 'pre-line' }}>
                  {exp.description}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ── Education ── */}
      {education.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-title">Education</div>
          {education.map(edu => (
            <div key={edu.id} className="tc-entry">
              <div className="tc-entry-row">
                <span className="tc-entry-title">{edu.degree}</span>
                <span className="tc-entry-date">
                  {edu.year}{edu.year && edu.cgpa ? ' · ' : ''}{edu.cgpa}
                </span>
              </div>
              {edu.institution && <div className="tc-entry-sub">{edu.institution}</div>}
            </div>
          ))}
        </section>
      )}

      {/* ── Skills ── */}
      {skills.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-title">Skills</div>
          <div className="tc-skills-list">
            {skills.map(skill => (
              <span key={skill.id} className="tc-skill">{skill.name}</span>
            ))}
          </div>
        </section>
      )}

      {/* ── Projects ── */}
      {projects.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-title">Projects</div>
          {projects.map(proj => (
            <div key={proj.id} className="tc-entry">
              <div className="tc-entry-title">{proj.name}</div>
              {proj.technologies && (
                <div className="tc-entry-tags">
                  {proj.technologies.split(',').map((t, i) => (
                    <span key={i} className="tc-tag">{t.trim()}</span>
                  ))}
                </div>
              )}
              {proj.description && (
                <div className="tc-entry-desc">{proj.description}</div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ── Certifications ── */}
      {certifications.length > 0 && (
        <section className="tc-section">
          <div className="tc-section-title">Certifications</div>
          {certifications.map(cert => (
            <div key={cert.id} className="tc-cert-item">{cert.name}</div>
          ))}
        </section>
      )}
    </div>
  );
}
