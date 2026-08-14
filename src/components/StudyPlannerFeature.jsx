import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, BookOpen, Printer } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

const SUBJECT_BANKS = {
  critical: [
    { subject:'Mathematics',     topics:['Algebra Basics','Number Systems','Simple Equations'] },
    { subject:'English',         topics:['Grammar Fundamentals','Comprehension','Vocabulary'] },
    { subject:'Science',         topics:['Laws of Motion','Atomic Structure','Chemical Reactions'] },
    { subject:'Social Studies',  topics:['Map Reading','History Timeline','Civic Rights'] },
    { subject:'Computer Science',topics:['Binary Numbers','Basic Algorithms','Data Types'] },
  ],
  moderate: [
    { subject:'Mathematics',     topics:['Quadratic Equations','Statistics','Trigonometry'] },
    { subject:'Physics',         topics:['Work & Energy','Optics','Electricity'] },
    { subject:'Chemistry',       topics:['Periodic Table','Acids & Bases','Oxidation'] },
    { subject:'Biology',         topics:['Cell Division','Genetics Intro','Ecology'] },
    { subject:'Computer Science',topics:['OOP Concepts','Sorting Algorithms','Recursion'] },
  ],
  good: [
    { subject:'Mathematics',     topics:['Calculus','Complex Numbers','Probability'] },
    { subject:'Physics',         topics:['Electromagnetic Waves','Thermodynamics','Modern Physics'] },
    { subject:'CS Advanced',     topics:['Data Structures','Graph Algorithms','System Design'] },
    { subject:'Research Skills', topics:['Paper Writing','Citation Methods','Literature Review'] },
  ],
};
const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const DAY_GRADIENTS = [
  'linear-gradient(135deg,#6366f1,#8b5cf6)',
  'linear-gradient(135deg,#22c55e,#16a34a)',
  'linear-gradient(135deg,#3b82f6,#2563eb)',
  'linear-gradient(135deg,#f59e0b,#d97706)',
  'linear-gradient(135deg,#ec4899,#d946ef)',
  'linear-gradient(135deg,#14b8a6,#059669)',
  'linear-gradient(135deg,#ef4444,#dc2626)',
];
const DAY_EMOJIS = ['🌅','📖','✏️','🧠','💡','🔥','🌟'];

function generatePlan(student) {
  const m = Number(student.marks);
  const tier = m >= 75 ? 'good' : m >= 50 ? 'moderate' : 'critical';
  const bank = SUBJECT_BANKS[tier];
  const seed = [...student.id].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const seededRand = (i) => ((seed * (i + 7) * 31) % 100) / 100;
  const shuffled = [...bank].sort((a, b) => seededRand(bank.indexOf(a)) - seededRand(bank.indexOf(b)));
  return DAYS.map((day, i) => {
    const item = shuffled[i % shuffled.length];
    const topic = item.topics[i % item.topics.length];
    const duration = tier === 'critical' ? '3 hrs' : tier === 'moderate' ? '2.5 hrs' : '2 hrs';
    const isRevision = i === 6;
    return {
      day, emoji: DAY_EMOJIS[i], gradient: DAY_GRADIENTS[i],
      subject: isRevision ? '📝 Full Revision' : item.subject,
      topic: isRevision ? 'Revise all topics from this week' : topic,
      duration: isRevision ? '4 hrs' : duration,
    };
  });
}

export function StudyPlannerFeature({ students = [] }) {
  const [selected, setSelected] = useState('');
  const [plan, setPlan] = useState(null);
  const [planStudent, setPlanStudent] = useState(null);

  const generate = () => {
    const s = students.find(st => st.id === selected);
    if (!s) return;
    setPlanStudent(s);
    setPlan(generatePlan(s));
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Smart Study Planner ✨</h1>
        <p className="page-subtitle">AI-powered personalised 7-day study schedule based on student performance</p>
      </div>

      {/* How it works */}
      <motion.div
        className="card"
        style={{ padding:20, marginBottom:20, background:'linear-gradient(135deg,#6366f1,#8b5cf6)', color:'#fff', border:'none' }}
        initial={{ opacity:0, y:12 }}
        animate={{ opacity:1, y:0 }}
      >
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ fontWeight:800, fontSize:'0.92rem', marginBottom:6, display:'flex', alignItems:'center', gap:8 }}>
            <Sparkles size={16} /> How It Works
          </div>
          <p style={{ fontSize:'0.84rem', fontWeight:500, opacity:0.9, lineHeight:1.6 }}>
            The planner reads each student's score, classifies them as <strong>Critical (&lt;50)</strong>, <strong>Moderate (50–74)</strong>, or <strong>Good (75+)</strong>, then builds a smart 7-day timetable with the right subjects, topics, and study durations. Sunday is always a full revision day!
          </p>
        </div>
      </motion.div>

      {/* Generator */}
      <div className="card" style={{ padding:22, marginBottom:20 }}>
        <div className="card-title" style={{ marginBottom:16 }}>
          <Calendar size={16} style={{ color:'var(--primary)' }} /> Generate Plan
        </div>
        {students.length === 0 ? (
          <p style={{ color:'var(--text-muted)', fontWeight:500 }}>No students enrolled yet. Add students first!</p>
        ) : (
          <div style={{ display:'flex', gap:12, flexWrap:'wrap', alignItems:'flex-end' }}>
            <div style={{ flex:1, minWidth:220 }}>
              <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--text-muted)', marginBottom:6 }}>
                Select Student
              </label>
              <select
                className="filter-select"
                style={{ width:'100%' }}
                value={selected}
                onChange={e => { setSelected(e.target.value); setPlan(null); }}
              >
                <option value="">— Choose a student —</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.rollNumber}) — {s.marks}/100</option>
                ))}
              </select>
            </div>
            <button className="btn btn-primary" onClick={generate} disabled={!selected} style={{ opacity: selected ? 1 : 0.5 }}>
              <Calendar size={14} /> Generate Schedule
            </button>
          </div>
        )}
      </div>

      {/* Plan output */}
      {plan && planStudent && (
        <motion.div
          initial={{ opacity:0, y:12 }}
          animate={{ opacity:1, y:0 }}
          className="card"
          style={{ padding:22 }}
        >
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18, flexWrap:'wrap', gap:10 }}>
            <div>
              <div className="card-title"><BookOpen size={16} style={{ color:'var(--primary)' }} /> {planStudent.name}'s Plan</div>
              <div style={{ fontSize:'0.78rem', color:'var(--text-muted)', fontWeight:500, marginTop:2 }}>
                Score: {planStudent.marks}/100 · Grade: {calculateGrade(planStudent.marks).letter}
              </div>
            </div>
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              {(() => {
                const m = Number(planStudent.marks);
                const tier = m >= 75 ? { label:'Good Performer 🌟', cls:'badge-success' }
                           : m >= 50 ? { label:'Moderate 💪', cls:'badge-warning' }
                           : { label:'Critical 🔴', cls:'badge-error' };
                return <span className={`badge ${tier.cls}`} style={{ fontSize:'0.78rem', padding:'4px 12px' }}>{tier.label}</span>;
              })()}
              <button className="btn btn-ghost btn-sm" onClick={() => window.print()}>
                <Printer size={13} /> Print
              </button>
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:12 }}>
            {plan.map((day, i) => (
              <motion.div
                key={day.day}
                initial={{ opacity:0, y:10 }}
                animate={{ opacity:1, y:0 }}
                transition={{ delay: i * 0.06 }}
                style={{
                  background: day.gradient,
                  borderRadius:14, padding:14,
                  color:'#fff', position:'relative', overflow:'hidden',
                  boxShadow:'0 4px 16px rgba(0,0,0,0.15)',
                }}
              >
                <div style={{ position:'absolute', top:-20, right:-20, width:60, height:60, borderRadius:'50%', background:'rgba(255,255,255,0.08)' }} />
                <div style={{ fontWeight:800, fontSize:'0.78rem', marginBottom:6 }}>
                  {day.emoji} {day.day}
                </div>
                <div style={{ fontWeight:800, fontSize:'0.88rem', marginBottom:4 }}>{day.subject}</div>
                <div style={{ fontSize:'0.72rem', fontWeight:500, opacity:0.85, marginBottom:8 }}>{day.topic}</div>
                <span style={{ fontSize:'0.68rem', fontWeight:700, background:'rgba(255,255,255,0.2)', padding:'2px 8px', borderRadius:20 }}>
                  ⏰ {day.duration}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Tier info */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:14, marginTop:20 }}>
        {[
          { emoji:'🔴', title:'Critical (< 50)',  desc:'3 hrs/day, foundational topics to rebuild basics', gradient:'linear-gradient(135deg,#ef4444,#dc2626)' },
          { emoji:'🟡', title:'Moderate (50–74)',  desc:'2.5 hrs/day, mid-level topics to push past average', gradient:'linear-gradient(135deg,#f59e0b,#d97706)' },
          { emoji:'🟢', title:'Good (75+)',        desc:'2 hrs/day, advanced topics and research skills', gradient:'linear-gradient(135deg,#22c55e,#16a34a)' },
        ].map(c => (
          <div key={c.title} className="stat-card" style={{ background:c.gradient }}>
            <div style={{ fontSize:'1.5rem', marginBottom:6 }}>{c.emoji}</div>
            <div style={{ fontWeight:800, fontSize:'0.86rem', color:'#fff' }}>{c.title}</div>
            <div style={{ fontWeight:500, fontSize:'0.74rem', color:'rgba(255,255,255,0.8)', marginTop:4 }}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudyPlannerFeature;
