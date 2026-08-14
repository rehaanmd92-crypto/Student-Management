import { jsPDF } from 'jspdf';
import { calculateGrade } from './gradeCalculator';

export function exportToCSV(students) {
  if (!students.length) return;
  const headers = ['Roll Number','Name','Email','Marks','Grade'];
  const rows = students.map(s => {
    const grade = calculateGrade(s.marks).letter;
    return [`"${s.rollNumber}"`,`"${s.name.replace(/"/g,'""')}"`,`"${s.email}"`,s.marks,`"${grade}"`];
  });
  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type:'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `GradeGalaxy_${new Date().toISOString().slice(0,10)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToPDF(students) {
  if (!students.length) return;
  const doc = new jsPDF();
  const primary = [99,102,241];
  const dark = [15,23,42];

  // Header
  doc.setFillColor(...primary);
  doc.rect(0, 0, 210, 36, 'F');
  doc.setTextColor(255,255,255);
  doc.setFont('helvetica','bold');
  doc.setFontSize(16);
  doc.text('GRADEGALAXY — STUDENT REGISTRY', 14, 16);
  doc.setFont('helvetica','normal');
  doc.setFontSize(8);
  doc.text(`Total Students: ${students.length} | Generated: ${new Date().toLocaleString()}`, 14, 23);
  doc.text('Every student is a star', 14, 29);

  // Columns
  doc.setFillColor(241,245,249);
  doc.rect(10, 42, 190, 8, 'F');
  doc.setTextColor(...primary);
  doc.setFont('helvetica','bold');
  doc.setFontSize(7);
  doc.text('ROLL NO', 12, 47);
  doc.text('NAME', 42, 47);
  doc.text('EMAIL', 92, 47);
  doc.text('MARKS', 155, 47);
  doc.text('GRADE', 175, 47);

  doc.setFont('helvetica','normal');
  doc.setTextColor(...dark);
  let y = 58;

  students.forEach((s, i) => {
    if (i % 2 === 1) {
      doc.setFillColor(248,250,252);
      doc.rect(10, y-5, 190, 7, 'F');
    }
    doc.setDrawColor(226,232,240);
    doc.setLineWidth(0.1);
    doc.line(10, y+2, 200, y+2);

    const { letter } = calculateGrade(s.marks);
    doc.text(String(s.rollNumber).substring(0,12), 12, y);
    doc.text(String(s.name).substring(0,24), 42, y);
    doc.text(String(s.email).substring(0,30), 92, y);
    doc.text(String(s.marks), 155, y);
    doc.text(String(letter), 175, y);

    y += 8;
    if (y > 280 && i < students.length - 1) {
      doc.addPage();
      doc.setFillColor(...primary);
      doc.rect(0, 0, 210, 16, 'F');
      doc.setTextColor(255,255,255);
      doc.setFont('helvetica','bold');
      doc.setFontSize(9);
      doc.text('GRADEGALAXY — STUDENT REGISTRY (CONT.)', 14, 11);
      doc.setFont('helvetica','normal');
      doc.setTextColor(...dark);
      y = 28;
    }
  });

  doc.save(`GradeGalaxy_Registry_${new Date().toISOString().slice(0,10)}.pdf`);
}
