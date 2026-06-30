import React, { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, Edit2, Trash2, Eye, Download, FileText } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';

const PER_PAGE = 10;

function GradeBadge({ marks }) {
  const { letter, color } = calculateGrade(marks);
  return (
    <span style={{
      background: color, color: '#000',
      border: '2px solid var(--border-color)',
      borderRadius: '6px', padding: '2px 9px',
      fontSize: '0.74rem', fontWeight: 900,
      display: 'inline-block'
    }}>
      {marks} · {letter}
    </span>
  );
}

export function StudentTable({ students = [], onEdit, onDelete, onView, addToast }) {
  const [search, setSearch]     = useState('');
  const [sort, setSort]         = useState({ col: 'rollNumber', dir: 'asc' });
  const [page, setPage]         = useState(1);
  const [filter, setFilter]     = useState('all');  // all | pass | fail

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
    setSort(s => s.col === col ? { col, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { col, dir: 'asc' });
    setPage(1);
  };

  const SortIcon = ({ col }) => {
    if (sort.col !== col) return <ChevronUp size={12} style={{ opacity: 0.3 }} />;
    return sort.dir === 'asc' ? <ChevronUp size={12} strokeWidth={3} /> : <ChevronDown size={12} strokeWidth={3} />;
  };

  return (
    <div className="cartoon-card" style={{ padding: '18px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '14px', justifyContent: 'space-between' }}>
        <h2 style={{ fontWeight: 900, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
          👥 Student Registry
          <span style={{
            background: '#fde047', color: '#000',
            border: '2px solid var(--border-color)',
            borderRadius: '6px', padding: '1px 8px',
            fontSize: '0.8rem', fontWeight: 900
          }}>
            {filtered.length}
          </span>
        </h2>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn-comic btn-comic-teal" style={{ fontSize: '0.78rem', padding: '7px 12px' }}
            onClick={() => { exportToCSV(students); addToast('CSV downloaded! 📄', 'success'); }}>
            <Download size={13} /> CSV
          </button>
          <button className="btn-comic btn-comic-purple" style={{ fontSize: '0.78rem', padding: '7px 12px' }}
            onClick={() => { exportToPDF(students); addToast('PDF downloaded! 📑', 'success'); }}>
            <FileText size={13} /> PDF
          </button>
        </div>
      </div>

      {/* Search + filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flexGrow: 1, minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="cartoon-input"
            placeholder="Search name, roll, email…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            style={{ paddingLeft: '32px' }}
          />
        </div>
        {['all', 'pass', 'fail'].map(f => (
          <button
            key={f}
            className="btn-comic"
            onClick={() => { setFilter(f); setPage(1); }}
            style={{
              fontSize: '0.78rem', padding: '7px 12px',
              background: filter === f
                ? (f === 'fail' ? '#fca5a5' : f === 'pass' ? '#86efac' : '#fde047')
                : 'var(--bg-card)',
              color: '#000'
            }}
          >
            {f === 'all' ? 'All' : f === 'pass' ? '✅ Passed' : '❌ Failed'}
          </button>
        ))}
      </div>

      {/* Table */}
      {students.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎒</div>
          <p style={{ fontWeight: 800, fontSize: '1rem' }}>No students yet</p>
          <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>Register your first student to get started!</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '2.5rem' }}>🔍</div>
          <p style={{ fontWeight: 800, marginTop: '8px' }}>No results found</p>
        </div>
      ) : (
        <>
          <div className="cartoon-table-wrapper">
            <table className="cartoon-table">
              <thead>
                <tr>
                  {[
                    { col: 'rollNumber', label: 'Roll No' },
                    { col: 'name', label: 'Name' },
                    { col: 'email', label: 'Email' },
                    { col: 'marks', label: 'Marks / Grade' },
                  ].map(({ col, label }) => (
                    <th key={col} onClick={() => toggleSort(col)} style={{ cursor: 'pointer' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {label} <SortIcon col={col} />
                      </span>
                    </th>
                  ))}
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageData.map((s, i) => (
                  <tr key={s.id} style={{ animationDelay: `${i * 30}ms` }}>
                    <td><span style={{ fontWeight: 800, fontSize: '0.82rem', fontFamily: 'monospace' }}>{s.rollNumber}</span></td>
                    <td style={{ fontWeight: 800 }}>{s.name}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>{s.email}</td>
                    <td><GradeBadge marks={s.marks} /></td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button className="btn-comic" style={{ padding: '5px 8px', background: '#6ee7f7', fontSize: '0.78rem' }}
                          onClick={() => onView(s)} title="View">
                          <Eye size={13} />
                        </button>
                        <button className="btn-comic" style={{ padding: '5px 8px', background: '#c4b5fd', fontSize: '0.78rem' }}
                          onClick={() => onEdit(s)} title="Edit">
                          <Edit2 size={13} />
                        </button>
                        <button className="btn-comic btn-comic-danger" style={{ padding: '5px 8px', fontSize: '0.78rem' }}
                          onClick={() => onDelete(s)} title="Delete">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '14px' }}>
              <button className="btn-comic" disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                style={{ padding: '5px 12px', opacity: page === 1 ? 0.4 : 1 }}>
                ‹ Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} className="btn-comic"
                  onClick={() => setPage(n)}
                  style={{
                    padding: '5px 11px',
                    background: page === n ? '#fde047' : 'var(--bg-card)',
                    fontWeight: page === n ? 900 : 700
                  }}>
                  {n}
                </button>
              ))}
              <button className="btn-comic" disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                style={{ padding: '5px 12px', opacity: page === totalPages ? 0.4 : 1 }}>
                Next ›
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default StudentTable;
