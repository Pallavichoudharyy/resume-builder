import React from 'react';
import { useResume } from '../context/ResumeContext';

export default function Header() {
  const { theme, toggleTheme, clearAll } = useResume();

  return (
    <header className="app-header" style={{
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      padding: '0 20px',
      height: '68px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(12px)',
    }}>

      {/* ── Brand ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <div style={{
          width: 38,
          height: 38,
          borderRadius: '10px',
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.1rem',
          boxShadow: '0 0 16px var(--accent-glow)',
          flexShrink: 0,
        }}>
          📄
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
            ResumeForge
          </div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            Free Resume Builder
          </div>
        </div>
      </div>

      {/* ── Creator Credit (hidden on mobile) ── */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1px',
        flex: 1,
        minWidth: 0,
      }} className="creator-credit no-print">
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          Crafted for
        </span>
        <span style={{
          fontSize: '0.95rem',
          fontWeight: 700,
          color: 'var(--accent)',
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
        }}>
          ✨ Pallavi Kumari
        </span>
        <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          pallavianil92@example.com
        </span>
      </div>

      {/* ── Right Controls ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }} className="no-print">

        {/* Digital Heroes Button — mandatory */}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-heroes"
          id="digital-heroes-btn"
          aria-label="Visit Digital Heroes website"
        >
          🚀 Built for Digital Heroes
        </a>

        {/* Theme Toggle */}
        <button
          id="theme-toggle-btn"
          onClick={toggleTheme}
          className="btn btn-secondary"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          style={{ padding: '8px 12px', fontSize: '1rem' }}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Clear Data */}
        <button
          id="clear-all-btn"
          onClick={clearAll}
          className="btn btn-secondary"
          aria-label="Clear all resume data"
          title="Clear all resume data"
          style={{ padding: '8px 12px', fontSize: '0.78rem' }}
        >
          🗑
        </button>
      </div>
    </header>
  );
}
