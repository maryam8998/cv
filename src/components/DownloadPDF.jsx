import html2pdf from 'html2pdf.js';

export function downloadCV() {
  const element = document.getElementById('resume-content');
  const opt = {
    margin: 8,
    filename: 'Maryam-Sajid-Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, allowTaint: true },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
  };

  html2pdf().set(opt).from(element).save();
}