import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, Percent, Award, Users, Target } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

const GRADE_COLORS = { 'A+':'#22c55e','A':'#06b6d4','B':'#6366f1','C':'#f59e0b','Pass':'#84cc16','Fail':'#ef4444' };

export function AnalyticsPanel({ students = [] }) {
  if (!students.length) return (
    <div>
      <div className="page-header"><h1 className="page-title">Analytics</h1><p className="page-subtitle">Performance insights</p></div>
      <div className="card empty-state">
        <div className="empty-state-icon">📊</div>
        <div className="empty-state-title">No data to analyze</div>
        <div className="empty-state-desc">Enroll students to see analytics</div>
      </div>
    </div>
  );

  const total = students.length;
  const marks = students.map(s => Number(s.marks));
  const avg = Math.round(marks.reduce((a, b) => a + b, 0) / total);
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);
  const passed = students.filter(s => Number(s.marks) >= 35).length;
  const passRate = Math.round((passed / total) * 100);
  const excellent = students.filter(s => Number(s.marks) >= 80).length;

  const gradeCount = { 'A+':0,'A':0,'B':0,'C':0,'Pass':0,'Fail':0 };
  students.forEach(s => { gradeCount[calculateGrade(s.marks).letter]++; });
  const maxCount = Math.max(...Object.values(gradeCount), 1);

  // Line chart — all students sorted by roll
  const sorted = [...students].sort((a, b) => a.rollNumber.localeCompare(b.rollNumber));
  const W = 460, H = 140, px = 34, py = 18;
  const pts = sorted.map((s, i) => ({
    x: px + (i * (W - px * 2)) / Math.max(sorted.length - 1, 1),
    y: H - py - (Number(s.marks) / 100) * (H - py * 2),
    marks: s.marks, name: s.name.split(' ')[0]
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  // Area fill path
  const areaPath = linePath + ` L ${pts[pts.length-1].x} ${H-py} L ${pts[0].x} ${H-py} Z`;

  // Donut
  const r = 38, sw = 10, circ = 2 * Math.PI * r;
  const passOffset = circ - (passRate / 100) * circ;

  // Top 5
  const top5 = [...students].sort((a, b) => b.marks - a.marks).slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">Real-time academic performance intelligence across {total} students</p>
      </div>

      {/* Summary stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:14, marginBottom:24 }}>
        {[
          { label:'Average', value:avg, icon:<TrendingUp size={16}/>, gradient:'linear-gradient(135deg,#6366f1,#8b5cf6)' },
          { label:'Pass Rate', value:`${passRate}%`, icon:<Percent size={16}/>, gradient:'linear-gradient(135deg,#22c55e,#16a34a)' },
          { label:'Highest', value:highest, icon:<Award size={16}/>, gradient:'linear-gradient(135deg,#f59e0b,#d97706)' },
          { label:'Lowest', value:lowest, icon:<Target size={16}/>, gradient:'linear-gradient(135deg,#ef4444,#dc2626)' },
          { label:'Excellent', value:excellent, icon:<Users size={16}/>, gradient:'linear-gradient(135deg,#ec4899,#d946ef)' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className="stat-card"
            style={{ background:s.gradient }}
            initial={{ opacity:0, y:16 }}
            animate={{ opacity:1, y:0 }}
            transition={{ delay:i*0.06 }}
          >
            <div className="stat-card-icon">{React.cloneElement(s.icon, { color:'#fff' })}</div>
            <div className="stat-card-value" style={{ fontSize:'1.6rem' }}>{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:16, marginBottom:24 }}>

        {/* Line / Area chart */}
        <div className="card" style={{ padding:20 }}>
          <div className="card-title" style={{ marginBottom:14 }}>
            <TrendingUp size={16} style={{ color:'var(--primary)' }} /> Marks Trend
          </div>
          {pts.length > 1 ? (
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:140 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0,35,70,100].map(v => {
                const y = H - py - (v/100) * (H - py*2);
                return (
                  <g key={v}>
                    <line x1={px} y1={y} x2={W-px} y2={y} stroke="var(--border)" strokeWidth="0.7" />
                    <text x={4} y={y+3} fill="var(--text-muted)" fontSize="7" fontWeight="700">{v}</text>
                  </g>
                );
              })}
              {/* Pass line */}
              {(() => { const y = H - py - (35/100) * (H - py*2); return <line x1={px} y1={y} x2={W-px} y2={y} stroke="var(--error)" strokeWidth="0.7" strokeDasharray="4 3" opacity="0.5" />; })()}
              {/* Area fill */}
              <motion.path d={areaPath} fill="url(#areaGrad)" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.5 }} />
              {/* Line */}
              <motion.path d={linePath} stroke="#6366f1" strokeWidth="2.5" fill="none" strokeLinecap="round"
                initial={{ pathLength:0 }} animate={{ pathLength:1 }} transition={{ duration:1 }} />
              {/* Dots */}
              {pts.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="3.5" fill={Number(p.marks) >= 35 ? '#6366f1' : '#ef4444'} stroke="var(--bg-surface)" strokeWidth="2" />
                  <text x={p.x} y={p.y-9} textAnchor="middle" fill="var(--text-secondary)" fontSize="6.5" fontWeight="700">{p.marks}</text>
                </g>
              ))}
            </svg>
          ) : <p style={{ color:'var(--text-muted)', fontSize:'0.84rem' }}>Need 2+ students</p>}
        </div>

        {/* Donut */}
        <div className="card" style={{ padding:20, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
          <div className="card-title" style={{ marginBottom:14, alignSelf:'flex-start' }}>
            <Percent size={16} style={{ color:'var(--primary)' }} /> Pass vs Fail
          </div>
          <svg width="110" height="110" viewBox="0 0 110 110">
            <circle cx="55" cy="55" r={r} fill="none" stroke="var(--bg-base)" strokeWidth={sw+4} />
            <circle cx="55" cy="55" r={r} fill="none" stroke="#ef4444" strokeWidth={sw} opacity="0.3" />
            <motion.circle cx="55" cy="55" r={r} fill="none" stroke="#22c55e" strokeWidth={sw}
              strokeDasharray={circ}
              strokeLinecap="round"
              initial={{ strokeDashoffset:circ }}
              animate={{ strokeDashoffset:passOffset }}
              transition={{ duration:0.9 }}
              style={{ transform:'rotate(-90deg)', transformOrigin:'50% 50%' }}
            />
            <text x="55" y="60" textAnchor="middle" fill="var(--text-primary)" fontSize="16" fontWeight="900">{passRate}%</text>
          </svg>
          <div style={{ display:'flex', gap:20, marginTop:12, fontSize:'0.78rem', fontWeight:700 }}>
            <span style={{ display:'flex', alignItems:'center', gap:5 }}>
              <span style={{ width:10, height:10, borderRadius:'50%', background:'#22c55e', display:'inline-block' }} />
              Pass: {passed}
            </span>
            <span style={{ display:'flex', alignItems:'center', gap:5 }}>
              <span style={{ width:10, height:10, borderRadius:'50%', background:'#ef4444', display:'inline-block' }} />
              Fail: {total - passed}
            </span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="card" style={{ padding:20 }}>
          <div className="card-title" style={{ marginBottom:14 }}>
            <BarChart2 size={16} style={{ color:'var(--primary)' }} /> Grade Distribution
          </div>
          <div style={{ display:'flex', alignItems:'flex-end', gap:8, height:90 }}>
            {Object.entries(gradeCount).map(([grade, count]) => (
              <div key={grade} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <span style={{ fontSize:'0.62rem', fontWeight:800, color:'var(--text-secondary)' }}>{count||''}</span>
                <div style={{ width:'100%', background:'var(--bg-base)', border:'1px solid var(--border)', borderRadius:'4px 4px 0 0', height:62, display:'flex', alignItems:'flex-end', overflow:'hidden' }}>
                  <motion.div
                    style={{ width:'100%', background:GRADE_COLORS[grade], borderRadius:'3px 3px 0 0' }}
                    initial={{ height:0 }}
                    animate={{ height:`${(count/maxCount)*100}%` }}
                    transition={{ duration:0.6, delay:0.1 }}
                  />
                </div>
                <span style={{ fontSize:'0.62rem', fontWeight:700, color:'var(--text-muted)' }}>{grade}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top 5 */}
      <div className="card" style={{ overflow:'hidden' }}>
        <div className="card-header">
          <div className="card-title"><Award size={16} style={{ color:'var(--primary)' }} /> Top 5 Students</div>
        </div>
        {top5.map((s, i) => {
          const { letter, color } = calculateGrade(s.marks);
          const medals = ['🥇','🥈','🥉','4️⃣','5️⃣'];
          const avatarColors = ['#6366f1','#8b5cf6','#ec4899','#22c55e','#f59e0b','#3b82f6','#ef4444','#14b8a6'];
          let h=0; for(let c of s.name) h=(h+c.charCodeAt(0))%avatarColors.length;
          return (
            <motion.div
              key={s.id}
              initial={{ opacity:0, x:-10 }}
              animate={{ opacity:1, x:0 }}
              transition={{ delay:i*0.06 }}
              style={{
                display:'flex', alignItems:'center', gap:12,
                padding:'12px 20px',
                borderBottom: i < top5.length-1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <span style={{ fontSize:'1.1rem', width:28, textAlign:'center' }}>{medals[i]}</span>
              <div className="student-avatar" style={{ background:avatarColors[h] }}>
                {s.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:'0.88rem' }}>{s.name}</div>
                <div style={{ fontSize:'0.74rem', color:'var(--text-muted)' }}>{s.rollNumber}</div>
              </div>
              <span className={`badge ${s.marks>=80?'badge-success':s.marks>=35?'badge-info':'badge-error'}`}>
                {s.marks} · {letter}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default AnalyticsPanel;
