import React from 'react';
import { X, Mail, Hash, BarChart2, Edit2 } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

export function StudentModal({ student, isOpen, onClose, onEdit }) {
  if (!isOpen || !student) return null;
  const { letter, color } = calculateGrade(student.marks);

  const barWidth = Math.min(100, Math.max(0, Number(student.marks)));

  return (
    <div className="cartoon-modal-overlay" onClick={onClose}>
      <div className="cartoon-modal-content" style={{ maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: '16px 18px',
          background: color,
          borderBottom: '2.5px solid var(--border-color)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div style={{ fontWeight: 900, fontSize: '1rem', color: '#000' }}>
            📋 Student Profile
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}>
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Avatar + name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '56px', height: '56px',
              background: color,
              border: '2.5px solid var(--border-color)',
              borderRadius: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.6rem', fontWeight: 900,
              boxShadow: '3px 3px 0px var(--border-color)'
            }}>
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 900, fontSize: '1.1rem' }}>{student.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>{student.rollNumber}</div>
            </div>
          </div>

          {/* Fields */}
          {[
            { icon: <Hash size={14} />, label: 'Roll Number', value: student.rollNumber },
            { icon: <Mail size={14} />, label: 'Email',       value: student.email },
          ].map(f => (
            <div key={f.label} style={{
              background: 'var(--bg-canvas)', borderRadius: '8px',
              border: '2px solid var(--border-color)',
              padding: '10px 12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '3px' }}>
                {f.icon} {f.label}
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{f.value}</div>
            </div>
          ))}

          {/* Marks bar */}
          <div style={{
            background: 'var(--bg-canvas)', borderRadius: '8px',
            border: '2px solid var(--border-color)',
            padding: '10px 12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                <BarChart2 size={14} /> Marks
              </div>
              <span style={{
                background: color, color: '#000',
                border: '2px solid var(--border-color)',
                borderRadius: '6px', padding: '1px 8px',
                fontSize: '0.78rem', fontWeight: 900
              }}>
                {student.marks} / 100 · {letter}
              </span>
            </div>
            <div style={{ background: 'var(--bg-canvas)', border: '2px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden', height: '12px' }}>
              <div style={{
                width: `${barWidth}%`, height: '100%',
                background: color,
                transition: 'width 0.5s ease'
              }} />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
            <button className="btn-comic btn-comic-primary" style={{ flex: 1 }}
              onClick={() => { onEdit(student); onClose(); }}>
              <Edit2 size={14} /> Edit Student
            </button>
            <button className="btn-comic" onClick={onClose}
              style={{ flex: 1, background: 'var(--bg-canvas)', color: 'var(--text-primary)' }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentModal;
