export function calculateGrade(marks) {
  const m = Number(marks);
  if (isNaN(m)) return { letter: 'N/A', color: '#e2e8f0', labelClass: 'grade-unknown' };
  if (m >= 90) return { letter: 'A+', color: '#4ade80', labelClass: 'grade-aplus' };
  if (m >= 80) return { letter: 'A',  color: '#86efac', labelClass: 'grade-a' };
  if (m >= 70) return { letter: 'B',  color: '#fde047', labelClass: 'grade-b' };
  if (m >= 60) return { letter: 'C',  color: '#fb923c', labelClass: 'grade-c' };
  if (m >= 35) return { letter: 'Pass', color: '#a3e635', labelClass: 'grade-pass' };
  return { letter: 'Fail', color: '#f87171', labelClass: 'grade-fail' };
}
