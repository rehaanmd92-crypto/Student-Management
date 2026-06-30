import { jsPDF } from 'jspdf';
import { calculateGrade } from './gradeCalculator';

export function exportToCSV(students) {
  if (!students.length) return;
  const headers = ['Roll Number', 'Name', 'Email', 'Marks', 'Grade', 'Clubs'];
  const rows = students.map(s => {
    const grade = calculateGrade(s.marks).letter;
    const clubs = s.clubs ? s.clubs.map(c => c.name).join(';') : '';
    return [
      `"${s.rollNumber}"`,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.email}"`,
      s.marks,
      `"${grade}"`,
      `"${clubs}"`
    ];
  });

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `cadet_records_${new Date().toISOString().slice(0, 10)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToPDF(students) {
  if (!students.length) return;

  const doc = new jsPDF();
  const coral = [200, 90, 67];
  const dark  = [45, 62, 64];
  const cream = [253, 249, 236];

  // Header
  doc.setFillColor(...coral);
  doc.rect(0, 0, 210, 38, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('GRADEGALAXY — STUDENT REGISTRY', 14, 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Total Cadets: ${students.length} | Generated: ${new Date().toLocaleString()}`, 14, 24);
  doc.text('GradeGalaxy Academic Records Division', 14, 31);

  // Column headers
  doc.setFillColor(...cream);
  doc.rect(10, 44, 190, 8, 'F');
  doc.setTextColor(...coral);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('Roll No', 12, 50);
  doc.text('Name', 38, 50);
  doc.text('Email', 88, 50);
  doc.text('Marks', 155, 50);
  doc.text('Grade', 173, 50);
  doc.text('Clubs', 186, 50);

  // Rows
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...dark);
  let y = 62;

  students.forEach((s, i) => {
    if (i % 2 === 1) {
      doc.setFillColor(250, 248, 240);
      doc.rect(10, y - 5, 190, 7, 'F');
    }
    doc.setDrawColor(200, 190, 170);
    doc.setLineWidth(0.1);
    doc.line(10, y + 2, 200, y + 2);

    const { letter } = calculateGrade(s.marks);
    const clubs = s.clubs ? s.clubs.map(c => c.name).join(', ') : '—';

    doc.text(String(s.rollNumber).substring(0, 10), 12, y);
    doc.text(String(s.name).substring(0, 22), 38, y);
    doc.text(String(s.email).substring(0, 28), 88, y);
    doc.text(String(s.marks), 155, y);
    doc.text(String(letter), 173, y);
    doc.text(clubs.substring(0, 12), 186, y);

    y += 8;
    if (y > 280 && i < students.length - 1) {
      doc.addPage();
      doc.setFillColor(...coral);
      doc.rect(0, 0, 210, 18, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('GRAND LINE ACADEMY — CADET REGISTRY (CONT.)', 14, 12);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...dark);
      y = 30;
    }
  });

  doc.save(`GradeGalaxy_Registry_${new Date().toISOString().slice(0, 10)}.pdf`);
}
