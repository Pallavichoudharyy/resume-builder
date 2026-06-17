import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function downloadPDF(elementRef, filename = 'resume.pdf') {
  const element = elementRef.current;
  if (!element) {
    alert('Resume preview not found. Please try again.');
    return;
  }

  try {
    // Capture at 2× for crisp quality
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      // Capture the element at its natural layout size, ignoring parent transforms
      width: element.scrollWidth,
      height: element.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const A4_WIDTH_MM  = pdf.internal.pageSize.getWidth();   // 210mm
    const A4_HEIGHT_MM = pdf.internal.pageSize.getHeight();  // 297mm

    // Calculate image dimensions in mm to fill page width
    const imgWidthMM  = A4_WIDTH_MM;
    const imgHeightMM = (canvas.height / canvas.width) * imgWidthMM;

    let remainingHeight = imgHeightMM;
    let yOffset = 0; // how far into the image we've rendered (in mm)

    // First page
    pdf.addImage(imgData, 'PNG', 0, -yOffset, imgWidthMM, imgHeightMM);
    remainingHeight -= A4_HEIGHT_MM;

    // Subsequent pages if resume is taller than one A4 page
    while (remainingHeight > 0) {
      yOffset += A4_HEIGHT_MM;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, -yOffset, imgWidthMM, imgHeightMM);
      remainingHeight -= A4_HEIGHT_MM;
    }

    pdf.save(filename);
  } catch (err) {
    console.error('PDF generation failed:', err);
    alert('PDF download failed. Please use the "🖨 Print" button and choose "Save as PDF" instead.');
  }
}
