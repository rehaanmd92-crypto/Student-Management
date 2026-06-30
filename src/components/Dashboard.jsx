import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="clock-badge">
      <Clock size={12} strokeWidth={3} />
      {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
  );
}

const STAT_CARDS = [
  { key: 'total',   label: 'Total Students', emoji: '🎒', bg: '#fde047' },
  { key: 'avg',     label: 'Class Average',  emoji: '📊', bg: '#86efac' },
  { key: 'passed',  label: 'Passed',         emoji: '✅', bg: '#6ee7f7' },
  { key: 'failed',  label: 'Failed',         emoji: '❌', bg: '#fca5a5' },
  { key: 'top',     label: 'Top Score',      emoji: '🏆', bg: '#c4b5fd' },
];

export function Dashboard({ students = [], setActiveTab }) {
  const total  = students.length;
  const marks  = students.map(s => Number(s.marks));
  const avg    = total ? Math.round(marks.reduce((a, b) => a + b, 0) / total) : 0;
  const passed = students.filter(s => Number(s.marks) >= 35).length;
  const failed = total - passed;
  const top    = total ? Math.max(...marks) : 0;

  const statValues = { total, avg, passed, failed, top };

  // Recent activity — last 4 students
  const recent = [...students].reverse().slice(0, 4);

  return (
    <div className="space-y-5">
      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px' }}>
        {STAT_CARDS.map(sc => (
          <div key={sc.key} className="cartoon-card" style={{ background: sc.bg, color: '#000', padding: '18px' }}>
            <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{sc.emoji}</div>
            <div style={{
              fontSize: total > 0 ? '2rem' : '1.6rem',
              fontWeight: 900,
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums'
            }}>
              {statValues[sc.key]}
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', marginTop: '4px', opacity: 0.75 }}>
              {sc.label}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="cartoon-card" style={{ padding: '18px' }}>
        <span style={{ fontWeight: 900 }}>🚀 Quick Actions</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button className="btn-comic btn-comic-primary" onClick={() => setActiveTab('register')}>
            ＋ Add Student
          </button>
          <button className="btn-comic btn-comic-secondary" onClick={() => setActiveTab('analytics')}>
            📈 View Analytics
          </button>
          <button className="btn-comic btn-comic-teal" onClick={() => setActiveTab('registry')}>
            👥 View Registry
          </button>
          <button className="btn-comic btn-comic-purple" onClick={() => setActiveTab('special')}>
            ✨ Special Feature
          </button>
        </div>
      </div>

      {/* Recent Enrollments */}
      <div className="cartoon-card" style={{ padding: '18px' }}>
        <h3 style={{ fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>
          🕐 Recent Enrollments
        </h3>
        {recent.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.88rem' }}>No students yet — add one!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recent.map(s => {
              const m = Number(s.marks);
              const grade = m >= 90 ? 'A+' : m >= 80 ? 'A' : m >= 70 ? 'B' : m >= 60 ? 'C' : m >= 35 ? 'Pass' : 'Fail';
              const gColor = m >= 70 ? '#86efac' : m >= 35 ? '#fde047' : '#fca5a5';
              return (
                <div key={s.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 12px',
                  background: 'var(--bg-canvas)',
                  borderRadius: '8px',
                  border: '2px solid var(--border-color)',
                  fontWeight: 700,
                  fontSize: '0.86rem'
                }}>
                  <div>
                    <span style={{ fontWeight: 900 }}>{s.name}</span>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '8px', fontSize: '0.78rem' }}>{s.rollNumber}</span>
                  </div>
                  <span style={{
                    background: gColor, color: '#000',
                    border: '2px solid var(--border-color)',
                    borderRadius: '6px', padding: '2px 9px',
                    fontSize: '0.78rem', fontWeight: 900
                  }}>
                    {s.marks} • {grade}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
