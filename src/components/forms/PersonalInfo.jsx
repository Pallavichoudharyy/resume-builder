import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import FormField from '../ui/FormField';
import { validatePersonal } from '../../utils/validation';

export default function PersonalInfo() {
  const { resumeData, updatePersonal } = useResume();
  const { personal } = resumeData;
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    updatePersonal(field, value);
    if (errors[field]) {
      setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
    }
  };

  const handleBlur = () => {
    setErrors(validatePersonal(personal));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Photo must be under 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => updatePersonal('photo', ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="form-section">
      <h2 className="form-section-title">
        <span className="icon">👤</span>
        Personal Information
      </h2>

      {/* Photo Upload */}
      <div className="photo-upload">
        <label htmlFor="photo-input" style={{ cursor: 'pointer' }}>
          {personal.photo ? (
            <img src={personal.photo} alt="Profile" className="photo-preview" />
          ) : (
            <div className="photo-placeholder" title="Click to upload photo">📷</div>
          )}
        </label>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: '4px' }}>Profile Photo</div>
          <div className="text-muted" style={{ marginBottom: '8px' }}>JPG or PNG, max 2MB</div>
          <label htmlFor="photo-input" className="btn btn-secondary" style={{ fontSize: '0.78rem', padding: '6px 14px', cursor: 'pointer' }}>
            {personal.photo ? '✏ Change' : '+ Upload'}
          </label>
          {personal.photo && (
            <button
              className="btn btn-danger"
              style={{ marginLeft: '8px' }}
              onClick={() => updatePersonal('photo', null)}
            >Remove</button>
          )}
        </div>
        <input id="photo-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhoto} />
      </div>

      <div className="form-row">
        <FormField label="Full Name *" id="fullName" error={errors.fullName}>
          <input
            id="fullName"
            className={`form-input${errors.fullName ? ' error' : ''}`}
            value={personal.fullName}
            onChange={e => handleChange('fullName', e.target.value)}
            onBlur={handleBlur}
            placeholder="e.g. Pallavi Kumari"
          />
        </FormField>
        <FormField label="Email *" id="email" error={errors.email}>
          <input
            id="email"
            type="email"
            className={`form-input${errors.email ? ' error' : ''}`}
            value={personal.email}
            onChange={e => handleChange('email', e.target.value)}
            onBlur={handleBlur}
            placeholder="your-email@example.com"
          />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Phone" id="phone" error={errors.phone}>
          <input
            id="phone"
            className={`form-input${errors.phone ? ' error' : ''}`}
            value={personal.phone}
            onChange={e => handleChange('phone', e.target.value)}
            onBlur={handleBlur}
            placeholder="+91 9876543210"
          />
        </FormField>
        <FormField label="Address" id="address">
          <input
            id="address"
            className="form-input"
            value={personal.address}
            onChange={e => handleChange('address', e.target.value)}
            placeholder="City, State, Country"
          />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="LinkedIn URL" id="linkedin">
          <input
            id="linkedin"
            className="form-input"
            value={personal.linkedin}
            onChange={e => handleChange('linkedin', e.target.value)}
            placeholder="linkedin.com/in/yourprofile"
          />
        </FormField>
        <FormField label="GitHub URL" id="github">
          <input
            id="github"
            className="form-input"
            value={personal.github}
            onChange={e => handleChange('github', e.target.value)}
            placeholder="github.com/yourusername"
          />
        </FormField>
      </div>
    </div>
  );
}
