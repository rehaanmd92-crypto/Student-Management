import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  UserPlus, Users, BarChart2, TrendingUp, CheckCircle,
  Download, FileText, ArrowRight, Sparkles
} from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

/* ─── Animated counter hook ─── */
function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0);
  const frame = useRef(null);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start += step;
      if (start >= target) { setCount(target); return; }
      setCount(Math.floor(start));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [target, duration]);
  return count;
}

/* ─── Stat Card ─── */
function StatCard({ label, value, icon, gradient, trend, delay = 0 }) {
  const count = useCountUp(typeof value === 'number' ? value : 0);
  return (
    <motion.div
      className="stat-card"
      style={{ background: gradient, boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
    >
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-value">
        {typeof value === 'number' ? count : value}
      </div>
      <div className="stat-card-label">{label}</div>
      {trend && <div className="stat-card-trend">{trend}</div>}
    </motion.div>
  );
}

/* ─── Mini bar chart (SVG) ─── */
function GradeBar({ students }) {
  if (!students.length) return null;
  const gradeMap = { 'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'Pass': 0, 'Fail': 0 };
  students.forEach(s => { gradeMap[calculateGrade(s.marks).letter]++; });
  const max = Math.max(...Object.values(gradeMap), 1);

  const colors = {
    'A+': 'var(--gradient-success)', 'A': '#22d3ee', 'B': 'var(--gradient-primary)',
    'C': 'var(--gradient-warning)', 'Pass': '#a3e635', 'Fail': 'var(--gradient-secondary)'
  };
  const bgs = {
    'A+': '#22c55e', 'A': '#06b6d4', 'B': '#6366f1',
    'C': '#f59e0b', 'Pass': '#84cc16', 'Fail': '#ef4444'
  };

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div className="card-title" style={{ marginBottom: 16 }}>
        <BarChart2 size={16} style={{ color:'var(--primary)' }} />
        Grade Distribution
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 88 }}>
        {Object.entries(gradeMap).map(([grade, count]) => (
          <div key={grade} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-secondary)' }}>{count || ''}</span>
            <div style={{ width: '100%', background: 'var(--bg-base)', borderRadius: 4, height: 60, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
              <motion.div
                style={{ width: '100%', background: bgs[grade], borderRadius: '3px 3px 0 0' }}
                initial={{ height: 0 }}
                animate={{ height: `${(count / max) * 100}%` }}
                transition={{ duration: 0.7, delay: 0.1 }}
              />
            </div>
            <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)' }}>{grade}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Recent students ─── */
function RecentEnrollments({ students }) {
  const recent = [...students].reverse().slice(0, 5);
  if (!recent.length) return null;

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div className="card-header">
        <div className="card-title"><Users size={16} style={{ color:'var(--primary)' }} /> Recent Enrollments</div>
      </div>
      <div>
        {recent.map((s, i) => {
          const { letter } = calculateGrade(s.marks);
          const pass = s.marks >= 35;
          const avatarColor = getAvatarColor(s.name);
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 20px',
                borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <div className="student-avatar" style={{ background: avatarColor, fontSize: '0.72rem' }}>
                {getInitials(s.name)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{s.name}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{s.rollNumber}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text-primary)' }}>{s.marks}</span>
                <span className={`badge ${pass ? 'badge-success' : 'badge-error'}`}>{letter}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}
function getAvatarColor(name) {
  const colors = ['#6366f1','#8b5cf6','#ec4899','#22c55e','#f59e0b','#3b82f6','#ef4444','#14b8a6','#f97316','#a855f7'];
  let h = 0; for (let c of name) h = (h + c.charCodeAt(0)) % colors.length;
  return colors[h];
}

export function Dashboard({ students = [], setActiveTab, addToast, onExportCSV, onExportPDF }) {
  const total   = students.length;
  const marks   = students.map(s => Number(s.marks));
  const avg     = total ? Math.round(marks.reduce((a, b) => a + b, 0) / total) : 0;
  const passed  = students.filter(s => Number(s.marks) >= 35).length;
  const passRate= total ? Math.round((passed / total) * 100) : 0;

  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Overview of your academic registry · {new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</p>
      </div>

      {/* Hero welcome */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
          borderRadius: 20,
          padding: '28px 32px',
          marginBottom: 24,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(99,102,241,0.3)',
        }}
      >
        {/* Decorative circles */}
        <div style={{ position:'absolute', top:-40, right:-40, width:180, height:180, borderRadius:'50%', background:'rgba(255,255,255,0.07)' }} />
        <div style={{ position:'absolute', bottom:-30, right:80, width:100, height:100, borderRadius:'50%', background:'rgba(255,255,255,0.05)' }} />

        <div style={{ position:'relative', zIndex:1 }}>
          <p style={{ color:'rgba(255,255,255,0.75)', fontSize:'0.75rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:8 }}>
            🌌 Welcome to GradeGalaxy
          </p>
          <h2 style={{ color:'#fff', fontSize:'1.8rem', fontWeight:900, lineHeight:1.1, marginBottom:10, letterSpacing:'-0.5px' }}>
            Every Student is a Star ✨
          </h2>
          <p style={{ color:'rgba(255,255,255,0.82)', fontSize:'0.9rem', fontWeight:500, maxWidth:460, marginBottom:18, lineHeight:1.6 }}>
            Track grades, analyze class performance, and launch personalised study plans — all from your mission control.
          </p>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            <button className="btn" style={{ background:'rgba(255,255,255,0.18)', color:'#fff', border:'1px solid rgba(255,255,255,0.25)', backdropFilter:'blur(8px)' }}
              onClick={() => setActiveTab('register')}>
              <UserPlus size={14} /> Add Student
            </button>
            <button className="btn" style={{ background:'rgba(255,255,255,0.18)', color:'#fff', border:'1px solid rgba(255,255,255,0.25)', backdropFilter:'blur(8px)' }}
              onClick={() => setActiveTab('analytics')}>
              <BarChart2 size={14} /> View Analytics
            </button>
            <button className="btn" style={{ background:'rgba(255,255,255,0.18)', color:'#fff', border:'1px solid rgba(255,255,255,0.25)', backdropFilter:'blur(8px)' }}
              onClick={onExportCSV}>
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid-auto" style={{ gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', marginBottom:24 }}>
        <StatCard label="Total Students" value={total}    gradient="linear-gradient(135deg,#6366f1,#8b5cf6)" icon={<Users size={20} color="#fff" />}      trend={`+${total}`} delay={0}    />
        <StatCard label="Pass Rate"      value={passRate} gradient="linear-gradient(135deg,#22c55e,#16a34a)" icon={<CheckCircle size={20} color="#fff" />}  trend={`${passRate}%`} delay={0.05} />
        <StatCard label="Avg Score"      value={avg}      gradient="linear-gradient(135deg,#3b82f6,#2563eb)" icon={<TrendingUp size={20} color="#fff" />}    trend="marks"   delay={0.10} />
        <StatCard label="Passed"         value={passed}   gradient="linear-gradient(135deg,#f59e0b,#d97706)" icon={<BarChart2 size={20} color="#fff" />}     trend={`${total-passed} failed`} delay={0.15} />
      </div>

      {/* Charts + recent */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:20, marginBottom:24 }} className="charts-grid">
        <style>{`@media(max-width:900px){.charts-grid{grid-template-columns:1fr!important}}`}</style>
        <GradeBar students={students} />
        <RecentEnrollments students={students} />
      </div>

      {/* Quick actions */}
      <div className="card" style={{ padding:20 }}>
        <div className="card-title" style={{ marginBottom:14 }}><Sparkles size={16} style={{ color:'var(--primary)' }} /> Quick Actions</div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
          {[
            { label:'Register Student', icon:<UserPlus size={14}/>,  tab:'register', style:'btn-primary' },
            { label:'Student Registry', icon:<Users size={14}/>,     tab:'registry', style:'btn-secondary' },
            { label:'Analytics',        icon:<BarChart2 size={14}/>, tab:'analytics',style:'btn-secondary' },
            { label:'Study Planner ✨', icon:<Sparkles size={14}/>,  tab:'special',  style:'btn-secondary' },
            { label:'Export PDF',       icon:<FileText size={14}/>,  action:onExportPDF, style:'btn-ghost' },
          ].map((a) => (
            <button
              key={a.label}
              className={`btn ${a.style}`}
              onClick={a.action || (() => setActiveTab(a.tab))}
            >
              {a.icon} {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export { getInitials, getAvatarColor };
export default Dashboard;
