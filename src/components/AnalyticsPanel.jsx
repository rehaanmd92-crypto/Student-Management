import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart2, Percent } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

const GRADE_COLORS = {
  'A+': '#86efac', 'A': '#6ee7f7', 'B': '#c4b5fd',
  'C': '#fde047', 'Pass': '#fed7aa', 'Fail': '#fca5a5'
};

export function AnalyticsPanel({ students = [] }) {
  if (!students.length) return (
    <div className="cartoon-card" style={{ textAlign: 'center', padding: '48px' }}>
      <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📈</div>
      <p style={{ fontWeight: 800, color: 'var(--text-muted)', fontSize: '1rem' }}>Enroll students to see analytics</p>
    </div>
  );

  const total   = students.length;
  const marks   = students.map(s => Number(s.marks));
  const avg     = Math.round(marks.reduce((a, b) => a + b, 0) / total);
  const passed  = students.filter(s => Number(s.marks) >= 35).length;
  const passRate= Math.round((passed / total) * 100);

  // Grade distribution
  const gradeCount = { 'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'Pass': 0, 'Fail': 0 };
  students.forEach(s => { const { letter } = calculateGrade(s.marks); gradeCount[letter]++; });
  const maxCount = Math.max(...Object.values(gradeCount), 1);

  // Top 5 students
  const top5 = [...students].sort((a, b) => b.marks - a.marks).slice(0, 5);

  // Line chart — all students sorted by roll
  const sorted = [...students].sort((a, b) => a.rollNumber.localeCompare(b.rollNumber));
  const W = 440, H = 130, px = 30, py = 16;
  const pts = sorted.map((s, i) => ({
    x: px + (i * (W - px * 2)) / Math.max(sorted.length - 1, 1),
    y: H - py - (Number(s.marks) / 100) * (H - py * 2),
    marks: s.marks,
    name: s.name.split(' ')[0]
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Donut
  const r = 34, sw = 10, circ = 2 * Math.PI * r;
  const failDash = circ - ((total - passed) / total) * circ;

  return (
    <div className="space-y-5">
      <h2 style={{ fontWeight: 900, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
        📊 Score Analytics
      </h2>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
        {[
          { label: 'Class Average', value: avg,       bg: '#c4b5fd', icon: <TrendingUp size={16} /> },
          { label: 'Pass Rate',     value: `${passRate}%`, bg: '#86efac', icon: <Percent size={16} /> },
          { label: 'Highest',       value: Math.max(...marks), bg: '#fde047', icon: <BarChart2 size={16} /> },
          { label: 'Lowest',        value: Math.min(...marks), bg: '#fca5a5', icon: <BarChart2 size={16} /> },
        ].map(s => (
          <div key={s.label} className="cartoon-card" style={{ background: s.bg, padding: '14px', textAlign: 'center' }}>
            <div style={{ color: '#000', marginBottom: '4px' }}>{s.icon}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#000' }}>{s.value}</div>
            <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#000', opacity: 0.7 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>

        {/* Line chart */}
        <div className="cartoon-card" style={{ padding: '16px' }}>
          <div style={{ fontWeight: 900, fontSize: '0.82rem', textTransform: 'uppercase', marginBottom: '10px' }}>
            📈 Marks Trend
          </div>
          {pts.length > 1 ? (
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '130px' }}>
              {[0, 35, 70, 100].map(v => {
                const y = H - py - (v / 100) * (H - py * 2);
                return (
                  <g key={v}>
                    <line x1={px} y1={y} x2={W - px} y2={y} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.2" />
                    <text x={4} y={y + 4} fill="var(--text-muted)" fontSize="7" fontWeight="800">{v}</text>
                  </g>
                );
              })}
              {/* Pass/fail line */}
              {(() => { const y = H - py - (35 / 100) * (H - py * 2); return <line x1={px} y1={y} x2={W - px} y2={y} stroke="#f87171" strokeWidth="1" strokeDasharray="5 3" opacity="0.7" />; })()}
              <motion.path d={linePath} stroke="var(--art-orange)" strokeWidth="2.5" fill="none" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
              {pts.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="4" fill={p.marks >= 35 ? '#86efac' : '#fca5a5'} stroke="var(--border-color)" strokeWidth="1.5" />
                  <text x={p.x - 8} y={p.y - 8} fill="var(--text-primary)" fontSize="7" fontWeight="800">{p.marks}</text>
                </g>
              ))}
            </svg>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: 700 }}>Need 2+ students for trend.</p>
          )}
        </div>

        {/* Donut */}
        <div className="cartoon-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontWeight: 900, fontSize: '0.82rem', textTransform: 'uppercase', marginBottom: '10px', alignSelf: 'flex-start' }}>
            🍩 Pass vs Fail
          </div>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r={r} fill="none" stroke="#fca5a5" strokeWidth={sw} />
            <motion.circle cx="50" cy="50" r={r} fill="none" stroke="#86efac" strokeWidth={sw}
              strokeDasharray={circ}
              initial={{ strokeDashoffset: circ }}
              animate={{ strokeDashoffset: failDash }}
              transition={{ duration: 0.9 }}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }} />
            <text x="50" y="55" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="900">{passRate}%</text>
          </svg>
          <div style={{ display: 'flex', gap: '14px', marginTop: '8px', fontSize: '0.78rem', fontWeight: 800 }}>
            <span>🟢 Pass: {passed}</span>
            <span>🔴 Fail: {total - passed}</span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="cartoon-card" style={{ padding: '16px' }}>
          <div style={{ fontWeight: 900, fontSize: '0.82rem', textTransform: 'uppercase', marginBottom: '10px' }}>
            📊 Grade Spread
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '90px' }}>
            {Object.entries(gradeCount).map(([grade, count]) => (
              <div key={grade} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                <span style={{ fontSize: '0.62rem', fontWeight: 900 }}>{count || ''}</span>
                <div style={{ width: '100%', background: 'var(--bg-canvas)', border: '2px solid var(--border-color)', borderRadius: '4px 4px 0 0', height: '66px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
                  <motion.div
                    style={{ width: '100%', background: GRADE_COLORS[grade] || '#e2e8f0' }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(count / maxCount) * 100}%` }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                <span style={{ fontSize: '0.62rem', fontWeight: 900 }}>{grade}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top 5 */}
      <div className="cartoon-card" style={{ padding: '18px' }}>
        <div style={{ fontWeight: 900, fontSize: '0.88rem', textTransform: 'uppercase', marginBottom: '12px' }}>🏆 Top Students</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {top5.map((s, i) => {
            const { letter, color } = calculateGrade(s.marks);
            const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
            return (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 12px',
                background: 'var(--bg-canvas)',
                borderRadius: '8px', border: '2px solid var(--border-color)',
              }}>
                <span style={{ fontSize: '1.1rem' }}>{medals[i]}</span>
                <span style={{ fontWeight: 900, flexGrow: 1 }}>{s.name}</span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>{s.rollNumber}</span>
                <span style={{
                  background: color, color: '#000',
                  border: '2px solid var(--border-color)',
                  borderRadius: '6px', padding: '1px 8px',
                  fontSize: '0.76rem', fontWeight: 900
                }}>
                  {s.marks} · {letter}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPanel;
