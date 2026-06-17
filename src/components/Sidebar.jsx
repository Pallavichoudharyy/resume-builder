import React from 'react';
import { useResume } from '../context/ResumeContext';

const sections = [
  { id: 'personal',       label: 'Personal Info',    icon: '👤' },
  { id: 'summary',        label: 'Summary',           icon: '📝' },
  { id: 'education',      label: 'Education',         icon: '🎓' },
  { id: 'experience',     label: 'Experience',        icon: '💼' },
  { id: 'skills',         label: 'Skills',            icon: '⚡' },
  { id: 'projects',       label: 'Projects',          icon: '🚀' },
  { id: 'certifications', label: 'Certifications',    icon: '🏆' },
];

export default function Sidebar() {
  const { activeSection, setActiveSection, resumeData } = useResume();

  const getCount = (id) => {
    const arr = resumeData[id];
    return Array.isArray(arr) ? arr.length : null;
  };

  return (
    <nav className="sidebar" style={{
      background: 'var(--bg-primary)',
      borderRight: '1px solid var(--border)',
      padding: '20px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      overflowY: 'auto',
    }}>
      <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', paddingLeft: '12px' }}>
        Sections
      </div>
      {sections.map(({ id, label, icon }) => {
        const isActive = activeSection === id;
        const count = getCount(id);
        return (
          <button
            key={id}
            id={`nav-${id}`}
            onClick={() => setActiveSection(id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 12px',
              borderRadius: '10px',
              border: 'none',
              background: isActive ? 'var(--accent-glow)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              fontFamily: 'inherit',
              fontSize: '0.85rem',
              fontWeight: isActive ? 700 : 500,
              cursor: 'pointer',
              transition: 'var(--transition)',
              textAlign: 'left',
              width: '100%',
              position: 'relative',
              borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent',
            }}
            onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg-card)'; }}
            onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
          >
            <span style={{ fontSize: '1rem' }}>{icon}</span>
            <span style={{ flex: 1 }}>{label}</span>
            {count !== null && count > 0 && (
              <span className="badge">{count}</span>
            )}
          </button>
        );
      })}

      {/* Progress */}
      <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
          Completion
        </div>
        <CompletionBar resumeData={resumeData} />
      </div>
    </nav>
  );
}

function CompletionBar({ resumeData }) {
  const checks = [
    resumeData.personal?.fullName,
    resumeData.personal?.email,
    resumeData.summary,
    resumeData.education?.length > 0,
    resumeData.experience?.length > 0,
    resumeData.skills?.length > 0,
    resumeData.projects?.length > 0,
    resumeData.certifications?.length > 0,
  ];
  const filled = checks.filter(Boolean).length;
  const pct = Math.round((filled / checks.length) * 100);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{filled}/{checks.length} filled</span>
        <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: '5px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
          borderRadius: '99px',
          transition: 'width 0.5s ease',
        }} />
      </div>
    </div>
  );
}
