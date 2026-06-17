import React from 'react';

export default function Template3({ data }) {
  const { personal, summary, education, experience, skills, projects, certifications } = data;

  return (
    <div className="resume-sheet tpl-corporate">
      <header className="corp-header">
        <h1>{personal.fullName || 'Your Name'}</h1>

        <div className="corp-contact">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.github && <span>{personal.github}</span>}
        </div>
      </header>

      {summary && (
        <section>
          <h2>Professional Summary</h2>
          <p>{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section>
          <h2>Experience</h2>
          {experience.map(exp => (
            <div key={exp.id}>
              <h3>{exp.jobTitle}</h3>
              <strong>{exp.company}</strong>
              <div>{exp.duration}</div>
              <p>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section>
          <h2>Education</h2>
          {education.map(edu => (
            <div key={edu.id}>
              <h3>{edu.degree}</h3>
              <div>{edu.institution}</div>
              <div>{edu.year} | {edu.cgpa}</div>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2>Skills</h2>
          <div className="corp-skills">
            {skills.map(skill => (
              <span key={skill.id}>{skill.name}</span>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section>
          <h2>Projects</h2>
          {projects.map(project => (
            <div key={project.id}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </section>
      )}

      {certifications.length > 0 && (
        <section>
          <h2>Certifications</h2>
          {certifications.map(cert => (
            <div key={cert.id}>{cert.name}</div>
          ))}
        </section>
      )}
    </div>
  );
}