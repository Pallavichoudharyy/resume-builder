import React from 'react';

export default function FormField({ label, id, error, children }) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="form-label">{label}</label>
      )}
      {children}
      {error && (
        <span className="form-error">⚠ {error}</span>
      )}
    </div>
  );
}
