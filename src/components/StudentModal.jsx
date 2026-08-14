import React from 'react';
import { motion } from 'framer-motion';
import { X, Mail, Hash, BarChart2, Edit2 } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

function getInitials(name) { return name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase(); }
function getAvatarColor(name) {
  const c = ['#6366f1','#8b5cf6','#ec4899','#22c55e','#f59e0b','#3b82f6','#ef4444','#14b8a6'];
  let h=0; for(let ch of name) h=(h+ch.charCodeAt(0))%c.length; return c[h];
}

export function StudentModal({ student, isOpen, onClose, onEdit }) {
  if (!isOpen || !student) return null;
  const { letter } = calculateGrade(student.marks);
  const pass = student.marks >= 35;
  const excellent = student.marks >= 80;
  const avatarColor = getAvatarColor(student.name);
  const barW = Math.min(100, Math.max(0, Number(student.marks)));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal"
        style={{ maxWidth: 440 }}
        initial={{ opacity:0, scale:0.93, y:12 }}
        animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.93, y:12 }}
        transition={{ duration:0.22 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header gradient */}
        <div style={{
          background:'linear-gradient(135deg,#6366f1,#8b5cf6)',
          padding:'24px 22px',
          position:'relative', overflow:'hidden'
        }}>
          <div style={{ position:'absolute',top:-30,right:-30,width:120,height:120,borderRadius:'50%',background:'rgba(255,255,255,0.08)' }} />
          <button onClick={onClose} style={{ position:'absolute',top:14,right:14,background:'rgba(255,255,255,0.15)',border:'none',color:'#fff',width:28,height:28,borderRadius:8,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center' }}>
            <X size={14} strokeWidth={2.5} />
          </button>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:56, height:56, borderRadius:'50%', background:avatarColor, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'1.2rem', color:'#fff', border:'3px solid rgba(255,255,255,0.25)', boxShadow:'0 4px 14px rgba(0,0,0,0.2)' }}>
              {getInitials(student.name)}
            </div>
            <div>
              <div style={{ color:'#fff', fontWeight:800, fontSize:'1.1rem' }}>{student.name}</div>
              <div style={{ color:'rgba(255,255,255,0.7)', fontSize:'0.8rem', fontWeight:500 }}>{student.rollNumber}</div>
            </div>
          </div>
        </div>

        <div className="modal-body" style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {/* Info items */}
          {[
            { icon:<Hash size={14}/>, label:'Roll Number', value:student.rollNumber },
            { icon:<Mail size={14}/>, label:'Email',       value:student.email },
          ].map(f => (
            <div key={f.label} style={{ background:'var(--bg-base)', borderRadius:10, padding:'12px 14px', border:'1px solid var(--border)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.68rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--text-muted)', marginBottom:4 }}>
                {f.icon} {f.label}
              </div>
              <div style={{ fontWeight:700, fontSize:'0.9rem' }}>{f.value}</div>
            </div>
          ))}

          {/* Marks */}
          <div style={{ background:'var(--bg-base)', borderRadius:10, padding:'12px 14px', border:'1px solid var(--border)' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
              <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.68rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--text-muted)' }}>
                <BarChart2 size={14} /> Marks / Grade
              </div>
              <span className={`badge ${excellent ? 'badge-success' : pass ? 'badge-info' : 'badge-error'}`}>
                {student.marks}/100 · {letter}
              </span>
            </div>
            {/* Progress bar */}
            <div style={{ height:8, background:'var(--bg-elevated)', borderRadius:99, overflow:'hidden', border:'1px solid var(--border)' }}>
              <motion.div
                style={{
                  height:'100%',
                  background: excellent ? 'linear-gradient(90deg,#22c55e,#16a34a)' : pass ? 'linear-gradient(90deg,#6366f1,#8b5cf6)' : 'linear-gradient(90deg,#ef4444,#dc2626)',
                  borderRadius:99,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${barW}%` }}
                transition={{ duration: 0.7, delay:0.1 }}
              />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:5, fontSize:'0.68rem', color:'var(--text-muted)', fontWeight:600 }}>
              <span>0</span><span>35 (Pass)</span><span>100</span>
            </div>
          </div>

          {/* Status */}
          <div style={{ display:'flex', justifyContent:'center' }}>
            <span className={`badge ${excellent ? 'badge-success' : pass ? 'badge-info' : 'badge-error'}`} style={{ fontSize:'0.84rem', padding:'6px 16px' }}>
              {excellent ? '🌟 Excellent Performer' : pass ? '✅ Passed' : '❌ Needs Improvement'}
            </span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={() => onEdit(student)}>
            <Edit2 size={14}/> Edit Student
          </button>
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </motion.div>
    </div>
  );
}

export default StudentModal;
