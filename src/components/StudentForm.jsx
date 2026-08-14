import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Save, Hash, Mail, BarChart2, User, AlertCircle, CheckCircle } from 'lucide-react';

function validate(data, students, editingId) {
  const errs = {};
  if (!data.rollNumber.trim()) errs.rollNumber = 'Roll number is required';
  else if (students.some(s => s.rollNumber.trim().toLowerCase() === data.rollNumber.trim().toLowerCase() && s.id !== editingId))
    errs.rollNumber = 'Roll number already exists';
  if (!data.name.trim()) errs.name = 'Full name is required';
  else if (data.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
  if (!data.email.trim()) errs.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email address';
  if (data.marks === '' || data.marks === null) errs.marks = 'Marks are required';
  else { const m = Number(data.marks); if (isNaN(m) || m < 0 || m > 100) errs.marks = 'Marks must be between 0 and 100'; }
  return errs;
}

const EMPTY = { rollNumber:'', name:'', email:'', marks:'' };

const FIELDS = [
  { key:'rollNumber', label:'Roll Number',  icon:<Hash size={15}/>,     type:'text',   placeholder:'e.g. CS20230101' },
  { key:'name',       label:'Full Name',    icon:<User size={15}/>,     type:'text',   placeholder:'e.g. Anjali Sharma' },
  { key:'email',      label:'Email Address',icon:<Mail size={15}/>,     type:'email',  placeholder:'e.g. anjali@college.edu' },
  { key:'marks',      label:'Marks (0–100)',icon:<BarChart2 size={15}/>,type:'number', placeholder:'e.g. 85' },
];

function FloatingField({ field, value, onChange, error }) {
  const [focused, setFocused] = useState(false);
  const filled = value !== '' && value !== null && value !== undefined;

  return (
    <div style={{ marginBottom: 18 }}>
      <div className={`input-group ${filled ? 'filled' : ''}`}>
        <span className="input-icon" style={{ top: filled || focused ? '60%' : '50%' }}>
          {field.icon}
        </span>
        <label className={`floating-label has-icon`}>
          {field.label}
        </label>
        <input
          className={`premium-input has-icon ${error ? 'error' : filled ? 'success' : ''}`}
          type={field.type}
          value={value}
          min={field.type === 'number' ? 0 : undefined}
          max={field.type === 'number' ? 100 : undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={e => onChange(field.key, e.target.value)}
          placeholder={focused ? field.placeholder : ''}
        />
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            className="input-error-msg"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function StudentForm({ onAddStudent, onUpdateStudent, editingStudent, students }) {
  const [form, setForm]       = useState(EMPTY);
  const [errors, setErrors]   = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake]     = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setForm({ rollNumber: editingStudent.rollNumber || '', name: editingStudent.name || '', email: editingStudent.email || '', marks: editingStudent.marks ?? '' });
      setErrors({}); setSuccess(false);
    } else {
      setForm(EMPTY); setErrors({}); setSuccess(false);
    }
  }, [editingStudent]);

  const handle = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => { const n = { ...e }; delete n[key]; return n; });
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form, students, editingStudent?.id);
    if (Object.keys(errs).length) {
      setErrors(errs); setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 400)); // brief animation delay
    const student = {
      ...(editingStudent || { id: Date.now().toString() }),
      rollNumber: form.rollNumber.trim(),
      name:       form.name.trim(),
      email:      form.email.trim().toLowerCase(),
      marks:      Number(form.marks),
    };
    if (editingStudent) onUpdateStudent(student);
    else { onAddStudent(student); setSuccess(true); setForm(EMPTY); }
    setSubmitting(false);
  };

  const handleCancel = () => {
    setForm(EMPTY); setErrors({}); setSuccess(false);
    if (editingStudent) onUpdateStudent(null);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{editingStudent ? 'Edit Student' : 'Register Student'}</h1>
        <p className="page-subtitle">{editingStudent ? 'Update student details below' : 'Fill in the details to enroll a new student'}</p>
      </div>

      <motion.div
        className="card"
        style={{ padding: 28 }}
        animate={shake ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Card header */}
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24, paddingBottom:16, borderBottom:'1px solid var(--border)' }}>
          <div style={{
            width:42, height:42,
            borderRadius:12,
            background: editingStudent ? 'linear-gradient(135deg,#8b5cf6,#6366f1)' : 'linear-gradient(135deg,#22c55e,#16a34a)',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow: editingStudent ? '0 4px 14px rgba(99,102,241,0.35)' : '0 4px 14px rgba(34,197,94,0.35)',
          }}>
            {editingStudent ? <Save size={20} color="#fff" /> : <UserPlus size={20} color="#fff" />}
          </div>
          <div>
            <div style={{ fontWeight:800, fontSize:'1.05rem' }}>{editingStudent ? 'Edit Student' : 'New Student'}</div>
            <div style={{ fontSize:'0.78rem', color:'var(--text-muted)', fontWeight:500 }}>
              {editingStudent ? `Editing ${editingStudent.name}` : 'All fields are required'}
            </div>
          </div>
        </div>

        {/* Success banner */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity:0, y:-8, scale:0.97 }}
              animate={{ opacity:1, y:0, scale:1 }}
              exit={{ opacity:0, y:-8, scale:0.97 }}
              style={{
                background:'var(--success-bg)', border:'1px solid rgba(34,197,94,0.3)',
                borderRadius:10, padding:'12px 16px', marginBottom:20,
                display:'flex', alignItems:'center', gap:10,
                color:'var(--success)', fontSize:'0.86rem', fontWeight:700
              }}
            >
              <CheckCircle size={16} />
              Student enrolled successfully! 🎉
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} noValidate>
          {FIELDS.map(f => (
            <FloatingField
              key={f.key}
              field={f}
              value={form[f.key]}
              onChange={handle}
              error={errors[f.key]}
            />
          ))}

          <div style={{ display:'flex', gap:10, marginTop:8 }}>
            <motion.button
              type="submit"
              className={`btn ${editingStudent ? 'btn-primary' : 'btn-success'} btn-lg`}
              style={{ flex:1 }}
              disabled={submitting}
              whileTap={{ scale: 0.97 }}
            >
              {submitting ? (
                <span style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" style={{ animation:'spin 0.7s linear infinite' }}>
                    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                    <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
                    <path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  {editingStudent ? 'Saving…' : 'Enrolling…'}
                </span>
              ) : editingStudent ? (
                <><Save size={16}/> Save Changes</>
              ) : (
                <><UserPlus size={16}/> Enroll Student</>
              )}
            </motion.button>
            {editingStudent && (
              <button type="button" className="btn btn-ghost" onClick={handleCancel}>Cancel</button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default StudentForm;
