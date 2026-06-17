import React from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ResumePreview from './components/preview/ResumePreview';
import PersonalInfo from './components/forms/PersonalInfo';
import Summary from './components/forms/Summary';
import Education from './components/forms/Education';
import Experience from './components/forms/Experience';
import Skills from './components/forms/Skills';
import Projects from './components/forms/Projects';
import Certifications from './components/forms/Certifications';
import './styles/index.css';
import './styles/templates.css';

function FormRenderer() {
  const { activeSection } = useResume();
  switch (activeSection) {
    case 'personal':       return <PersonalInfo />;
    case 'summary':        return <Summary />;
    case 'education':      return <Education />;
    case 'experience':     return <Experience />;
    case 'skills':         return <Skills />;
    case 'projects':       return <Projects />;
    case 'certifications': return <Certifications />;
    default:               return <PersonalInfo />;
  }
}

function AppInner() {
  return (
    <div className="app-layout">
      <Header />
      <div className="main-content">
        <Sidebar />
        <div className="editor-panel">
          <FormRenderer />
        </div>
        <ResumePreview />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <AppInner />
    </ResumeProvider>
  );
}
