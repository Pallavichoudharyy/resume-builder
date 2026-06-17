import React from 'react';

export default function Template1({ data }) {
  const { personal, summary, education, experience, skills, projects, certifications } = data;

  return (
    <div className="resume-sheet tpl-modern">
      {/* ── SIDEBAR ── */}
      <aside className="t-sidebar">
        {/* Photo */}
        <div className="t-photo-wrap">
          {personal.photo
            ? <img src={personal.photo} alt={personal.fullName} className="t-photo" />
            : <div className="t-photo-placeholder">👤</div>
          }
        </div>

        {/* Name */}
        <div className="t-name">
          <h1>{personal.fullName || 'Your Name'}</h1>
          {experience[0]?.jobTitle && (
            <div className="t-role">{experience[0].jobTitle}</div>
          )}
        </div>

        {/* Contact */}
        <div>
          <div className="t-section-label">Contact</div>
          {personal.email && (
            <div className="t-contact-item">
              <span className="t-contact-icon">✉</span>
              <span>{personal.email}</span>
            </div>
          )}
          {personal.phone && (
            <div className="t-contact-item">
              <span className="t-contact-icon">📱</span>
              <span>{personal.phone}</span>
            </div>
          )}
          {personal.address && (
            <div className="t-contact-item">
              <span className="t-contact-icon">📍</span>
              <span>{personal.address}</span>
            </div>
          )}
          {personal.linkedin && (
            <div className="t-contact-item">
              <span className="t-contact-icon">🔗</span>
              <span>{personal.linkedin.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
          {personal.github && (
            <div className="t-contact-item">
              <span className="t-contact-icon">💻</span>
              <span>{personal.github.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <div className="t-section-label">Skills</div>
            {skills.map(skill => (
              <div key={skill.id} className="t-skill-item">
                <div className="t-skill-name">{skill.name}</div>
                <div className="t-skill-bar">
                  <div className="t-skill-bar-fill" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <div className="t-section-label">Certifications</div>
            {certifications.map(cert => (
              <div key={cert.id} className="t-cert-item">
                <div className="t-cert-bullet" />
                <span>{cert.name}</span>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* ── MAIN ── */}
      <main className="t-main">
        {/* Summary */}
        {summary && (
          <section>
            <div className="t-section-title">Professional Summary</div>
            <p className="t-summary-text">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <div className="t-section-title">Work Experience</div>
            {experience.map(exp => (
              <div key={exp.id} className="t-entry">
                <div className="t-entry-header">
                  <div>
                    <div className="t-entry-title">{exp.jobTitle}</div>
                    <div className="t-entry-sub">{exp.company}</div>
                  </div>
                  {exp.duration && (
                    <div className="t-entry-date">{exp.duration}</div>
                  )}
                </div>
                {exp.description && (
                  <div className="t-entry-desc" style={{ whiteSpace: 'pre-line' }}>
                    {exp.description}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <div className="t-section-title">Education</div>
            {education.map(edu => (
              <div key={edu.id} className="t-entry">
                <div className="t-entry-header">
                  <div>
                    <div className="t-entry-title">{edu.degree}</div>
                    <div className="t-entry-sub">{edu.institution}</div>
                  </div>
                  {(edu.year || edu.cgpa) && (
                    <div className="t-entry-date">
                      {edu.year}{edu.year && edu.cgpa ? ' · ' : ''}{edu.cgpa}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <div className="t-section-title">Projects</div>
            {projects.map(proj => (
              <div key={proj.id} className="t-entry">
                <div className="t-entry-title">{proj.name}</div>
                {proj.technologies && (
                  <div className="t-entry-tags">
                    {proj.technologies.split(',').map((t, i) => (
                      <span key={i} className="t-tag">{t.trim()}</span>
                    ))}
                  </div>
                )}
                {proj.description && (
                  <div className="t-entry-desc">{proj.description}</div>
                )}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
