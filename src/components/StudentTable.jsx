import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronUp, ChevronDown, Edit2, Trash2, Eye, Download, FileText } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';

const PER_PAGE = 10;

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}
function getAvatarColor(name) {
  const colors = ['#6366f1','#8b5cf6','#ec4899','#22c55e','#f59e0b','#3b82f6','#ef4444','#14b8a6','#f97316','#a855f7'];
  let h = 0; for (let c of name) h = (h + c.charCodeAt(0)) % colors.length;
  return colors[h];
}

function GradeBadge({ marks }) {
  const { letter } = calculateGrade(marks);
  const m = Number(marks);
  const cls = m >= 80 ? 'badge-success' : m >= 60 ? 'badge-info' : m >= 35 ? 'badge-warning' : 'badge-error';
  return <span className={`badge ${cls}`}>{marks} · {letter}</span>;
}

function Tooltip({ label, children }) {
  return (
    <div className="tooltip-wrap">
      {children}
      <span className="tooltip">{label}</span>
    </div>
  );
}

export function StudentTable({ students = [], onEdit, onDelete, onView, addToast }) {
  const [search, setSearch]     = useState('');
  const [sort, setSort]         = useState({ col:'rollNumber', dir:'asc' });
  const [page, setPage]         = useState(1);
  const [filter, setFilter]     = useState('all');

  const filtered = useMemo(() => {
    let list = [...students];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    }
    if (filter === 'pass') list = list.filter(s => Number(s.marks) >= 35);
    if (filter === 'fail') list = list.filter(s => Number(s.marks) < 35);
    if (filter === 'excellent') list = list.filter(s => Number(s.marks) >= 80);
    list.sort((a, b) => {
      let av = a[sort.col], bv = b[sort.col];
      if (sort.col === 'marks') { av = Number(av); bv = Number(bv); }
      if (av < bv) return sort.dir === 'asc' ? -1 : 1;
      if (av > bv) return sort.dir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [students, search, sort, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageData   = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggleSort = (col) => {
    setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }));
    setPage(1);
  };

  const SortIcon = ({ col }) => (
    <span style={{ opacity: sort.col === col ? 1 : 0.3, display:'flex', alignItems:'center' }}>
      {sort.col === col && sort.dir === 'desc'
        ? <ChevronDown size={12} strokeWidth={3} />
        : <ChevronUp size={12} strokeWidth={3} />}
    </span>
  );

  const FILTERS = [
    { id:'all',       label:'All',       count: students.length },
    { id:'excellent', label:'Excellent', count: students.filter(s=>s.marks>=80).length },
    { id:'pass',      label:'Pass',      count: students.filter(s=>s.marks>=35).length },
    { id:'fail',      label:'Fail',      count: students.filter(s=>s.marks<35).length },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Students</h1>
        <p className="page-subtitle">{students.length} students enrolled in the registry</p>
      </div>

      {/* Toolbar */}
      <div className="card" style={{ padding:'14px 18px', marginBottom:16 }}>
        <div style={{ display:'flex', gap:12, flexWrap:'wrap', alignItems:'center' }}>
          {/* Search */}
          <div className="search-box" style={{ maxWidth:280 }}>
            <Search className="search-icon" size={14} />
            <input
              className="search-input"
              placeholder="Search name, roll, email…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>

          {/* Filter tabs */}
          <div style={{ display:'flex', gap:4, background:'var(--bg-base)', borderRadius:8, padding:3 }}>
            {FILTERS.map(f => (
              <button
                key={f.id}
                className="btn btn-sm"
                onClick={() => { setFilter(f.id); setPage(1); }}
                style={{
                  background: filter === f.id ? 'var(--bg-surface)' : 'transparent',
                  color: filter === f.id ? 'var(--text-primary)' : 'var(--text-muted)',
                  border: 'none',
                  boxShadow: filter === f.id ? 'var(--shadow-xs)' : 'none',
                  fontWeight: filter === f.id ? 700 : 500,
                  gap: 5,
                }}
              >
                {f.label}
                <span style={{ fontSize:'0.68rem', background:'var(--bg-base)', borderRadius:20, padding:'0 5px', color:'var(--text-muted)' }}>{f.count}</span>
              </button>
            ))}
          </div>

          <div style={{ marginLeft:'auto', display:'flex', gap:8 }}>
            <Tooltip label="Export CSV">
              <button className="btn btn-ghost btn-sm" onClick={() => { exportToCSV(students); addToast('CSV exported', 'success', 'Export'); }}>
                <Download size={13} /> CSV
              </button>
            </Tooltip>
            <Tooltip label="Export PDF">
              <button className="btn btn-secondary btn-sm" onClick={() => { exportToPDF(students); addToast('PDF exported', 'success', 'Export'); }}>
                <FileText size={13} /> PDF
              </button>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        {students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🎒</div>
            <div className="empty-state-title">No students enrolled yet</div>
            <div className="empty-state-desc">Register your first student to get started</div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-title">No results found</div>
            <div className="empty-state-desc">Try a different search term or filter</div>
          </div>
        ) : (
          <>
            <div className="table-scroll">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th><div className="th-inner">Student</div></th>
                    <th onClick={() => toggleSort('rollNumber')} style={{ cursor:'pointer' }}>
                      <div className="th-inner">Roll No <SortIcon col="rollNumber" /></div>
                    </th>
                    <th>Email</th>
                    <th onClick={() => toggleSort('marks')} style={{ cursor:'pointer' }}>
                      <div className="th-inner">Grade <SortIcon col="marks" /></div>
                    </th>
                    <th style={{ textAlign:'center' }}>Status</th>
                    <th style={{ textAlign:'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {pageData.map((s, i) => (
                      <motion.tr
                        key={s.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <td>
                          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                            <div className="student-avatar" style={{ background: getAvatarColor(s.name) }}>
                              {getInitials(s.name)}
                            </div>
                            <div>
                              <div style={{ fontWeight:700, color:'var(--text-primary)', fontSize:'0.88rem' }}>{s.name}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span style={{ fontFamily:'monospace', fontSize:'0.82rem', fontWeight:600, color:'var(--text-muted)' }}>
                            {s.rollNumber}
                          </span>
                        </td>
                        <td style={{ color:'var(--text-muted)', fontSize:'0.84rem' }}>{s.email}</td>
                        <td><GradeBadge marks={s.marks} /></td>
                        <td style={{ textAlign:'center' }}>
                          <span className={`badge ${s.marks >= 35 ? 'badge-success' : 'badge-error'}`}>
                            {s.marks >= 80 ? '🌟 Excellent' : s.marks >= 35 ? '✅ Pass' : '❌ Fail'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display:'flex', gap:5, justifyContent:'center' }}>
                            <Tooltip label="View profile">
                              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onView(s)}>
                                <Eye size={13} />
                              </button>
                            </Tooltip>
                            <Tooltip label="Edit student">
                              <button className="btn btn-secondary btn-icon btn-sm" onClick={() => onEdit(s)}>
                                <Edit2 size={13} />
                              </button>
                            </Tooltip>
                            <Tooltip label="Delete student">
                              <button className="btn btn-danger btn-icon btn-sm" onClick={() => onDelete(s)}>
                                <Trash2 size={13} />
                              </button>
                            </Tooltip>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div style={{ padding:'14px 18px', display:'flex', alignItems:'center', justifyContent:'space-between', borderTop:'1px solid var(--border)', flexWrap:'wrap', gap:12 }}>
              <span style={{ fontSize:'0.78rem', color:'var(--text-muted)', fontWeight:500 }}>
                Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}
              </span>
              {totalPages > 1 && (
                <div className="pagination">
                  <button className="page-btn" disabled={page===1} onClick={() => setPage(p=>p-1)}>‹</button>
                  {Array.from({ length: totalPages }, (_, i) => i+1)
                    .filter(n => n===1 || n===totalPages || Math.abs(n-page)<=1)
                    .reduce((acc, n, i, arr) => {
                      if (i > 0 && arr[i-1] !== n-1) acc.push('…');
                      acc.push(n);
                      return acc;
                    }, [])
                    .map((item, i) =>
                      item === '…'
                        ? <span key={`e${i}`} style={{ padding:'0 4px', color:'var(--text-muted)' }}>…</span>
                        : <button key={item} className={`page-btn ${page===item ? 'active' : ''}`} onClick={() => setPage(item)}>{item}</button>
                    )
                  }
                  <button className="page-btn" disabled={page===totalPages} onClick={() => setPage(p=>p+1)}>›</button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default StudentTable;
