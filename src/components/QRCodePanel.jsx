import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Download, User } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

function getAvatarColor(name) {
  const c = ['#6366f1','#8b5cf6','#ec4899','#22c55e','#f59e0b','#3b82f6','#ef4444','#14b8a6'];
  let h=0; for(let ch of name) h=(h+ch.charCodeAt(0))%c.length; return c[h];
}

function QRCard({ student }) {
  const { letter } = calculateGrade(student.marks);
  const data = encodeURIComponent(`Name: ${student.name}\nRoll: ${student.rollNumber}\nEmail: ${student.email}\nMarks: ${student.marks}/100\nGrade: ${letter}`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${data}&color=6366f1&bgcolor=f8fafc`;

  const download = () => {
    const a = document.createElement('a');
    a.href = qrUrl;
    a.download = `QR_${student.rollNumber}.png`;
    a.click();
  };

  return (
    <motion.div
      className="qr-card card-hover"
      initial={{ opacity:0, y:12 }}
      animate={{ opacity:1, y:0 }}
    >
      {/* Avatar */}
      <div style={{
        width:48, height:48, borderRadius:'50%',
        background:getAvatarColor(student.name),
        display:'flex', alignItems:'center', justifyContent:'center',
        fontWeight:800, fontSize:'0.88rem', color:'#fff',
        margin:'0 auto 12px',
        boxShadow:`0 4px 14px ${getAvatarColor(student.name)}44`,
      }}>
        {student.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()}
      </div>

      <div style={{ fontWeight:800, fontSize:'0.95rem', marginBottom:2 }}>{student.name}</div>
      <div style={{ fontSize:'0.76rem', color:'var(--text-muted)', fontWeight:500, marginBottom:14 }}>{student.rollNumber}</div>

      {/* QR Code */}
      <div style={{
        background:'#f8fafc', borderRadius:14,
        padding:14, display:'inline-block',
        border:'1px solid var(--border)',
        marginBottom:14,
      }}>
        <img
          src={qrUrl}
          alt={`QR code for ${student.name}`}
          width={130}
          height={130}
          style={{ borderRadius:8, display:'block' }}
          loading="lazy"
        />
      </div>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, marginBottom:10 }}>
        <span className={`badge ${student.marks>=80?'badge-success':student.marks>=35?'badge-info':'badge-error'}`}>
          {student.marks}/100 · {letter}
        </span>
      </div>

      <button className="btn btn-secondary btn-sm w-full" onClick={download} style={{ width:'100%' }}>
        <Download size={13} /> Download QR
      </button>
    </motion.div>
  );
}

export function QRCodePanel({ students = [] }) {
  const [search, setSearch] = useState('');

  const filtered = search.trim()
    ? students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNumber.toLowerCase().includes(search.toLowerCase()))
    : students;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">QR Codes</h1>
        <p className="page-subtitle">Generate and download unique QR codes for every student</p>
      </div>

      {students.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-icon">📱</div>
          <div className="empty-state-title">No students enrolled</div>
          <div className="empty-state-desc">Add students to generate QR codes</div>
        </div>
      ) : (
        <>
          {/* Search */}
          <div className="card" style={{ padding:'12px 16px', marginBottom:16 }}>
            <div className="search-box" style={{ maxWidth:300 }}>
              <User className="search-icon" size={14} />
              <input
                className="search-input"
                placeholder="Search student…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card empty-state">
              <div className="empty-state-icon">🔍</div>
              <div className="empty-state-title">No matches</div>
            </div>
          ) : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))', gap:16 }}>
              {filtered.map((s, i) => (
                <motion.div key={s.id} transition={{ delay: i * 0.04 }}>
                  <QRCard student={s} />
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default QRCodePanel;
