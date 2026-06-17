import React from 'react';

export default function Template4({ data }) {
  const { personal, summary, education, experience, skills, projects, certifications } = data;

  return (
    <div className="resume-sheet tpl-minimal">
      <div className="min-header">
        <h1>{personal.fullName}</h1>

        <div>
          {personal.email}
          {personal.phone && ` • ${personal.phone}`}
        </div>
      </div>

      {summary && (
        <section>
          <h2>About Me</h2>
          <p>{summary}</p>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2>Skills</h2>
          <p>{skills.map(skill => skill.name).join(' • ')}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section>
          <h2>Experience</h2>
          {experience.map(exp => (
            <div key={exp.id}>
              <strong>{exp.jobTitle}</strong>
              <div>{exp.company}</div>
              <small>{exp.duration}</small>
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
              <strong>{edu.degree}</strong>
              <div>{edu.institution}</div>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section>
          <h2>Projects</h2>
          {projects.map(project => (
            <div key={project.id}>
              <strong>{project.name}</strong>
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