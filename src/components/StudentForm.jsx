import React, { useState, useEffect } from 'react';
import { UserPlus, Save, X } from 'lucide-react';

function validate(data, students, editingId) {
  const errs = {};
  if (!data.rollNumber.trim()) errs.rollNumber = 'Roll number is required';
  else if (
    students.some(s => s.rollNumber.trim().toLowerCase() === data.rollNumber.trim().toLowerCase() && s.id !== editingId)
  ) errs.rollNumber = 'Roll number already exists';

  if (!data.name.trim()) errs.name = 'Name is required';
  else if (data.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

  if (!data.email.trim()) errs.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Invalid email format';

  if (data.marks === '' || data.marks === null || data.marks === undefined) errs.marks = 'Marks are required';
  else {
    const m = Number(data.marks);
    if (isNaN(m) || m < 0 || m > 100) errs.marks = 'Marks must be 0–100';
  }
  return errs;
}

const EMPTY = { rollNumber: '', name: '', email: '', marks: '' };

export function StudentForm({ onAddStudent, onUpdateStudent, editingStudent, students }) {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [shake, setShake]   = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        rollNumber: editingStudent.rollNumber || '',
        name:       editingStudent.name || '',
        email:      editingStudent.email || '',
        marks:      editingStudent.marks ?? '',
      });
      setErrors({});
    } else {
      setForm(EMPTY);
      setErrors({});
    }
  }, [editingStudent]);

  const handle = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => { const n = { ...e }; delete n[key]; return n; });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form, students, editingStudent?.id);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    const student = {
      ...(editingStudent || { id: Date.now().toString() }),
      rollNumber: form.rollNumber.trim(),
      name:       form.name.trim(),
      email:      form.email.trim().toLowerCase(),
      marks:      Number(form.marks),
    };

    if (editingStudent) onUpdateStudent(student);
    else onAddStudent(student);

    setForm(EMPTY);
    setErrors({});
  };

  const handleCancel = () => {
    setForm(EMPTY);
    setErrors({});
    if (editingStudent && onUpdateStudent) onUpdateStudent(null);
  };

  const FIELDS = [
    { key: 'rollNumber', label: 'Roll Number',  placeholder: 'e.g. CS20230101', type: 'text' },
    { key: 'name',       label: 'Full Name',     placeholder: 'e.g. Ravi Kumar',  type: 'text' },
    { key: 'email',      label: 'Email Address', placeholder: 'e.g. ravi@college.edu', type: 'email' },
    { key: 'marks',      label: 'Marks (0–100)', placeholder: 'e.g. 82',          type: 'number' },
  ];

  const accentColors = ['#fde047', '#86efac', '#6ee7f7', '#c4b5fd'];

  return (
    <div
      className="cartoon-card"
      style={{ padding: '22px', animation: shake ? 'shakeX 0.4s ease' : 'none' }}
    >
      <style>{`
        @keyframes shakeX {
          0%,100%{transform:translateX(0)}
          20%{transform:translateX(-6px)}
          40%{transform:translateX(6px)}
          60%{transform:translateX(-4px)}
          80%{transform:translateX(4px)}
        }
      `}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <div style={{
          width: '38px', height: '38px',
          background: editingStudent ? '#c4b5fd' : '#86efac',
          border: '2.5px solid var(--border-color)',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '2px 2px 0px var(--border-color)'
        }}>
          {editingStudent ? <Save size={18} /> : <UserPlus size={18} />}
        </div>
        <div>
          <h2 style={{ fontWeight: 900, fontSize: '1.05rem' }}>
            {editingStudent ? 'Edit Student' : 'Register Student'}
          </h2>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            {editingStudent ? 'Update the student record below' : 'Fill in details to enroll a new student'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {FIELDS.map((f, i) => (
          <div key={f.key}>
            <label style={{
              display: 'block',
              fontWeight: 800,
              fontSize: '0.78rem',
              textTransform: 'uppercase',
              letterSpacing: '0.6px',
              marginBottom: '5px',
              color: 'var(--text-secondary)'
            }}>
              {f.label}
            </label>
            <input
              className="cartoon-input"
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={e => handle(f.key, e.target.value)}
              min={f.key === 'marks' ? 0 : undefined}
              max={f.key === 'marks' ? 100 : undefined}
              style={errors[f.key] ? { borderColor: '#f87171', background: '#fff1f2' } : {
                borderColor: form[f.key] ? accentColors[i] : undefined
              }}
            />
            {errors[f.key] && (
              <p style={{ color: '#ef4444', fontSize: '0.75rem', fontWeight: 700, marginTop: '4px' }}>
                ⚠ {errors[f.key]}
              </p>
            )}
          </div>
        ))}

        <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
          <button type="submit" className="btn-comic btn-comic-primary" style={{ flex: 1 }}>
            {editingStudent ? <><Save size={15} /> Save Changes</> : <><UserPlus size={15} /> Enroll Student</>}
          </button>
          {editingStudent && (
            <button type="button" className="btn-comic" onClick={handleCancel}
              style={{ background: 'var(--bg-canvas)', color: 'var(--text-primary)', flex: 0.5 }}>
              <X size={14} /> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
