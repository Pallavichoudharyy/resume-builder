import React, { createContext, useContext, useState, useEffect } from 'react';

const defaultData = {
  personal: {
    fullName: 'Pallavi Kumari',
    email: 'pallavianil92@gmail.com',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    photo: null,
  },
  summary: '',
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
};

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem('resumeBuilderData');
      return saved ? JSON.parse(saved) : defaultData;
    } catch {
      return defaultData;
    }
  });

  const [activeSection, setActiveSection] = useState('personal');
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('resumeTheme') || 'dark';
  });

  useEffect(() => {
    try {
      localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
    } catch {}
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem('resumeTheme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Apply theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  const updatePersonal = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const updateSummary = (value) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };

  // Generic add/update/remove for array sections
  const addEntry = (section, entry) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { id: Date.now(), ...entry }],
    }));
  };

  const updateEntry = (section, id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeEntry = (section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id),
    }));
  };

  const addSkill = (skill) => {
    if (!skill.trim()) return;
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, { id: Date.now(), name: skill.trim() }],
    }));
  };

  const removeSkill = (id) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id),
    }));
  };

  const clearAll = () => {
    if (window.confirm('Clear all resume data? This cannot be undone.')) {
      setResumeData(defaultData);
    }
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        activeSection,
        setActiveSection,
        activeTemplate,
        setActiveTemplate,
        theme,
        toggleTheme,
        updatePersonal,
        updateSummary,
        addEntry,
        updateEntry,
        removeEntry,
        addSkill,
        removeSkill,
        clearAll,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
