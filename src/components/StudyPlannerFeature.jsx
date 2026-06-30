import React, { useState } from 'react';
import { Sparkles, Calendar, BookOpen, Printer } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

/* --- Study topic banks per performance tier --- */
const SUBJECT_BANKS = {
  critical: [
    { subject: 'Mathematics',     topics: ['Algebra Basics', 'Number Systems', 'Simple Equations'] },
    { subject: 'English',         topics: ['Grammar Fundamentals', 'Comprehension', 'Vocabulary'] },
    { subject: 'Science',         topics: ['Basic Laws of Motion', 'Atomic Structure', 'Chemical Reactions'] },
    { subject: 'Social Studies',  topics: ['Map Reading', 'History Timeline', 'Civic Rights'] },
    { subject: 'Computer Science',topics: ['Binary Numbers', 'Basic Algorithms', 'Data Types'] },
  ],
  moderate: [
    { subject: 'Mathematics',     topics: ['Quadratic Equations', 'Statistics', 'Trigonometry'] },
    { subject: 'Physics',         topics: ['Work & Energy', 'Optics', 'Electricity'] },
    { subject: 'Chemistry',       topics: ['Periodic Table', 'Acids & Bases', 'Oxidation'] },
    { subject: 'Biology',         topics: ['Cell Division', 'Genetics Intro', 'Ecology'] },
    { subject: 'Computer Science',topics: ['OOP Concepts', 'Sorting Algorithms', 'Recursion'] },
  ],
  good: [
    { subject: 'Mathematics',     topics: ['Calculus', 'Complex Numbers', 'Probability'] },
    { subject: 'Physics',         topics: ['Electromagnetic Waves', 'Thermodynamics', 'Modern Physics'] },
    { subject: 'CS Advanced',     topics: ['Data Structures', 'Graph Algorithms', 'System Design'] },
    { subject: 'Research Skills', topics: ['Paper Writing', 'Citation Methods', 'Literature Review'] },
  ],
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const EMOJIS_BY_DAY = ['🌅', '📖', '✏️', '🧠', '💡', '🔥', '🌟'];

const DAY_COLORS = [
  { bg: '#fde047', border: '#1e293b' },
  { bg: '#86efac', border: '#1e293b' },
  { bg: '#6ee7f7', border: '#1e293b' },
  { bg: '#c4b5fd', border: '#1e293b' },
  { bg: '#fb923c', border: '#1e293b' },
  { bg: '#f472b6', border: '#1e293b' },
  { bg: '#a3e635', border: '#1e293b' },
];

function generatePlan(student) {
  const m = Number(student.marks);
  let tier = m >= 75 ? 'good' : m >= 50 ? 'moderate' : 'critical';
  const bank = SUBJECT_BANKS[tier];

  /* Fisher-Yates shuffle (seeded by student id so stable per student) */
  const seed = [...student.id].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const seededRand = (i) => ((seed * (i + 7) * 31) % 100) / 100;

  const shuffled = [...bank].sort((a, b) => seededRand(bank.indexOf(a)) - seededRand(bank.indexOf(b)));

  return DAYS.map((day, i) => {
    const item = shuffled[i % shuffled.length];
    const topic = item.topics[i % item.topics.length];
    const duration = tier === 'critical' ? '3 hrs' : tier === 'moderate' ? '2.5 hrs' : '2 hrs';
    const isRevision = i === 6;
    return {
      day,
      emoji: EMOJIS_BY_DAY[i],
      subject: isRevision ? '📝 Full Revision' : item.subject,
      topic: isRevision ? 'Revise all topics from this week' : topic,
      duration: isRevision ? '4 hrs' : duration,
      color: DAY_COLORS[i],
    };
  });
}

function PrintablePlan({ student, plan }) {
  const { letter } = calculateGrade(student.marks);
  return (
    <div id="study-plan-print">
      <div style={{ textAlign: 'center', marginBottom: '18px' }}>
        <h3 style={{ fontWeight: 900, fontSize: '1.2rem' }}>📅 7-Day Study Plan</h3>
        <p style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {student.name} · {student.rollNumber} · Current Score: {student.marks} ({letter})
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
        {plan.map(day => (
          <div key={day.day} style={{
            background: day.color.bg,
            border: `2.5px solid ${day.color.border}`,
            borderRadius: '12px',
            padding: '12px',
            boxShadow: '3px 3px 0px #1e293b'
          }}>
            <div style={{ fontWeight: 900, fontSize: '0.8rem', marginBottom: '4px' }}>
              {day.emoji} {day.day}
            </div>
            <div style={{ fontWeight: 900, fontSize: '0.86rem', marginBottom: '2px' }}>{day.subject}</div>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, opacity: 0.75 }}>{day.topic}</div>
            <div style={{ marginTop: '6px', fontWeight: 900, fontSize: '0.72rem', display: 'inline-block', background: '#fff', border: '1.5px solid #1e293b', borderRadius: '4px', padding: '1px 6px' }}>
              ⏰ {day.duration}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudyPlannerFeature({ students = [] }) {
  const [selected, setSelected] = useState('');
  const [plan, setPlan]         = useState(null);
  const [planStudent, setPlanStudent] = useState(null);

  const generate = () => {
    const s = students.find(st => st.id === selected);
    if (!s) return;
    setPlanStudent(s);
    setPlan(generatePlan(s));
  };

  const handlePrint = () => window.print();

  return (
    <div className="space-y-5">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          background: '#c4b5fd', border: '2.5px solid var(--border-color)',
          borderRadius: '14px', padding: '8px 12px',
          boxShadow: '3px 3px 0px var(--border-color)',
          fontSize: '1.4rem'
        }}>✨</div>
        <div>
          <h2 style={{ fontWeight: 900, fontSize: '1.4rem' }}>AI Study Planner</h2>
          <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            Auto-generates a personalised 7-day study schedule based on each student's marks
          </p>
        </div>
      </div>

      {/* How it works banner */}
      <div style={{
        background: '#fde047', border: '2.5px solid var(--border-color)',
        borderRadius: '12px', padding: '14px 16px',
        boxShadow: '3px 3px 0px var(--border-color)'
      }}>
        <p style={{ fontWeight: 800, fontSize: '0.86rem', color: '#000' }}>
          🧠 <strong>How it works:</strong> The planner reads the student's score, classifies them as Critical / Moderate / Good performer, then builds a smart 7-day timetable with the right subjects, topics, and study durations. Sunday is always a full revision day!
        </p>
      </div>

      {/* Generator */}
      <div className="cartoon-card" style={{ padding: '20px' }}>
        <div style={{ fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={16} /> Generate Plan
        </div>

        {students.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.88rem' }}>
            No students enrolled yet. Add students first!
          </p>
        ) : (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flexGrow: 1, minWidth: '220px' }}>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px', color: 'var(--text-secondary)' }}>
                Select Student
              </label>
              <select
                className="cartoon-select"
                value={selected}
                onChange={e => { setSelected(e.target.value); setPlan(null); }}
              >
                <option value="">— Choose a student —</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.rollNumber}) — {s.marks}/100
                  </option>
                ))}
              </select>
            </div>
            <button
              className="btn-comic btn-comic-primary"
              onClick={generate}
              disabled={!selected}
              style={{ opacity: selected ? 1 : 0.5 }}
            >
              <Calendar size={15} /> Generate Schedule
            </button>
          </div>
        )}
      </div>

      {/* Plan output */}
      {plan && planStudent && (
        <div className="cartoon-card" style={{ padding: '20px' }}>
          {/* Performance tier badge */}
          {(() => {
            const m = Number(planStudent.marks);
            const tier = m >= 75 ? { label: 'Good Performer 🌟', bg: '#86efac' }
                       : m >= 50 ? { label: 'Moderate — Keep Going 💪', bg: '#fde047' }
                       : { label: 'Critical — Focus Mode 🔴', bg: '#fca5a5' };
            return (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase' }}>
                  <BookOpen size={15} style={{ display: 'inline', marginRight: '5px' }} />
                  {planStudent.name}'s Plan
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{
                    background: tier.bg, color: '#000',
                    border: '2px solid var(--border-color)',
                    borderRadius: '8px', padding: '3px 10px',
                    fontWeight: 900, fontSize: '0.78rem'
                  }}>
                    {tier.label}
                  </span>
                  <button className="btn-comic" onClick={handlePrint} style={{ padding: '6px 12px', fontSize: '0.78rem', background: 'var(--bg-canvas)' }}>
                    <Printer size={13} /> Print Plan
                  </button>
                </div>
              </div>
            );
          })()}

          <PrintablePlan student={planStudent} plan={plan} />
        </div>
      )}

      {/* Info cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
        {[
          { emoji: '🔴', title: 'Critical (< 50)', desc: '3 hrs/day, foundational topics to rebuild strong basics', bg: '#fca5a5' },
          { emoji: '🟡', title: 'Moderate (50–74)', desc: '2.5 hrs/day, mid-level topics to push past the average', bg: '#fde047' },
          { emoji: '🟢', title: 'Good (75+)', desc: '2 hrs/day, advanced topics and research skills to excel', bg: '#86efac' },
        ].map(c => (
          <div key={c.title} className="cartoon-card" style={{ background: c.bg, padding: '14px' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{c.emoji}</div>
            <div style={{ fontWeight: 900, fontSize: '0.84rem', color: '#000' }}>{c.title}</div>
            <div style={{ fontWeight: 700, fontSize: '0.76rem', color: '#000', opacity: 0.75, marginTop: '4px' }}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudyPlannerFeature;
