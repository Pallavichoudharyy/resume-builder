import React, { useRef, useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { downloadPDF } from '../../utils/pdfExport';
import Template1 from './Template1';
import Template2 from './Template2';
import Template3 from './Template3';
import Template4 from './Template4';

export default function ResumePreview() {
  const { resumeData, activeTemplate, setActiveTemplate } = useResume();
  const printRef = useRef(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  const handleDownloadPDF = async () => {
    setPdfLoading(true);
    const name = resumeData.personal?.fullName || 'resume';
    const filename = `${name.replace(/\s+/g, '_')}_resume.pdf`;
    await downloadPDF(printRef, filename);
    setPdfLoading(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="preview-panel">
      {/* ── Controls ── */}
      <div className="preview-actions no-print">
        {/* Template Switcher */}
        <div className="template-switcher" style={{ flex: 1, marginBottom: 0 }}>
          <button
            id="template-modern-btn"
            className={`template-btn${activeTemplate === 'modern' ? ' active' : ''}`}
            onClick={() => setActiveTemplate('modern')}
          >
            🎨 Modern
          </button>
          <button
            id="template-classic-btn"
            className={`template-btn${activeTemplate === 'classic' ? ' active' : ''}`}
            onClick={() => setActiveTemplate('classic')}
          >
            📄 Classic
          </button>
          <div style={{ position: 'relative' }}>
  <button
    className="template-btn"
    onClick={() => setShowTemplates(!showTemplates)}
  >
    ✨ More Templates ▾
  </button>

  {showTemplates && (
    <div
      style={{
        position: 'absolute',
        top: '40px',
        left: 0,
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '8px',
        minWidth: '180px',
        zIndex: 1000,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}
    >
      <button
        className="template-btn"
        style={{ width: '100%', marginBottom: '6px' }}
        onClick={() => {
          setActiveTemplate('corporate');
          setShowTemplates(false);
        }}
      >
        💼 Corporate
      </button>

      <button
        className="template-btn"
        style={{ width: '100%' }}
        onClick={() => {
          setActiveTemplate('minimal');
          setShowTemplates(false);
        }}
      >
        ⚡ Minimal
      </button>
    </div>
  )}
</div>
        </div>

        {/* Action Buttons */}
        <button
          id="download-pdf-btn"
          className="btn btn-primary"
          onClick={handleDownloadPDF}
          disabled={pdfLoading}
          title="Download as PDF"
          style={{ minWidth: '150px' }}
        >
          {pdfLoading ? (
            <>
              <span className="spinner" /> Generating…
            </>
          ) : (
            <>⬇ Download PDF</>
          )}
        </button>
        <button
          id="print-resume-btn"
          className="btn btn-secondary"
          onClick={handlePrint}
          title="Print Resume"
        >
          🖨 Print
        </button>
      </div>

      {/* ── Scale Wrapper — visual only, ref is INSIDE on the raw resume ── */}
      <div className="resume-scale-wrapper">
        <div ref={printRef} id="resume-print-target">
          {activeTemplate === 'modern' && <Template1 data={resumeData} />}

{activeTemplate === 'classic' && <Template2 data={resumeData} />}

{activeTemplate === 'corporate' && <Template3 data={resumeData} />}

{activeTemplate === 'minimal' && <Template4 data={resumeData} />}
        </div>
      </div>
    </div>
  );
}
