import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { StudentForm } from './components/StudentForm';
import { StudentTable } from './components/StudentTable';
import { StudentModal } from './components/StudentModal';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { ConfirmModal } from './components/ConfirmModal';
import { ToastContainer } from './components/Toast';
import { StudyPlannerFeature } from './components/StudyPlannerFeature';
import { ChevronUp } from 'lucide-react';

/* ---------- Seed data ---------- */
const SEED = [
  { id: '1', rollNumber: 'CS20230101', name: 'Anjali Sharma',   email: 'anjali.s@college.edu', marks: 91 },
  { id: '2', rollNumber: 'IT20230204', name: 'Rohan Verma',     email: 'rohan.v@college.edu',  marks: 78 },
  { id: '3', rollNumber: 'EC20230312', name: 'Priya Nair',      email: 'priya.n@college.edu',  marks: 63 },
  { id: '4', rollNumber: 'ME20230415', name: 'Karan Mehta',     email: 'karan.m@college.edu',  marks: 29 },
  { id: '5', rollNumber: 'CS20230516', name: 'Divya Rao',       email: 'divya.r@college.edu',  marks: 85 },
  { id: '6', rollNumber: 'BA20230617', name: 'Arjun Kapoor',    email: 'arjun.k@college.edu',  marks: 47 },
  { id: '7', rollNumber: 'CS20230718', name: 'Sneha Pillai',    email: 'sneha.p@college.edu',  marks: 96 },
];

const VIEW_ANIM = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
  transition: { duration: 0.2 }
};

export default function App() {
  const [students, setStudents]   = useLocalStorage('gradegalaxy-v5', SEED);
  const [darkMode, setDarkMode]   = useLocalStorage('gradegalaxy-dark-v5', false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const [editingStudent, setEditingStudent]   = useState(null);
  const [viewingStudent, setViewingStudent]   = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const [toasts, setToasts]       = useState([]);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  /* Dark mode */
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  /* Scroll listener */
  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 300);
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(isNaN(pct) ? 0 : pct);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Keyboard shortcut: Escape closes modals */
  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape') { setViewingStudent(null); setDeletingStudent(null); }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  /* Toast helpers */
  const addToast = (message, type = 'info') => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    setToasts(prev => [...prev, { id, message, type }]);
  };
  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  /* CRUD */
  const handleAddStudent = (student) => {
    setStudents(prev => [student, ...prev]);
    addToast(`${student.name} enrolled! 🎉`, 'success');
    setActiveTab('registry');
  };

  const handleUpdateStudent = (student) => {
    if (student === null) { setEditingStudent(null); return; }
    setStudents(prev => prev.map(s => s.id === student.id ? student : s));
    setEditingStudent(null);
    setActiveTab('registry');
    addToast(`${student.name}'s record updated ✅`, 'success');
  };

  const handleDeleteConfirm = () => {
    if (!deletingStudent) return;
    setStudents(prev => prev.filter(s => s.id !== deletingStudent.id));
    addToast(`Removed ${deletingStudent.name}`, 'error');
    setDeletingStudent(null);
  };

  const handleEdit = (s) => {
    setEditingStudent(s);
    setActiveTab('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Tab renderer */
  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div key="dashboard" {...VIEW_ANIM}>
            {/* Hero banner */}
            <div className="cartoon-card" style={{
              background: 'linear-gradient(135deg, #fde047 0%, #fb923c 60%, #f472b6 100%)',
              color: '#000', marginBottom: '22px', padding: '26px 24px',
              boxShadow: '6px 6px 0px var(--border-color)'
            }}>
              <p style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '6px' }}>
                🌌 Welcome to
              </p>
              <h1 style={{ fontWeight: 900, fontSize: '2.2rem', lineHeight: 1.1, marginBottom: '8px' }}>
                Grade<span style={{ color: '#fff', WebkitTextStroke: '1.5px #000' }}>Galaxy</span> ✨
              </h1>
              <p style={{ fontWeight: 700, fontSize: '0.9rem', maxWidth: '500px' }}>
                Every student is a star 🌟 — track grades, analyze performance, and launch smarter study plans from mission control.
              </p>
            </div>
            <Dashboard students={students} setActiveTab={setActiveTab} />
          </motion.div>
        );

      case 'registry':
        return (
          <motion.div key="registry" {...VIEW_ANIM}>
            <StudentTable
              students={students}
              onEdit={handleEdit}
              onDelete={s => setDeletingStudent(s)}
              onView={s => setViewingStudent(s)}
              addToast={addToast}
            />
          </motion.div>
        );

      case 'register':
        return (
          <motion.div key="register" {...VIEW_ANIM} style={{ maxWidth: '480px' }}>
            <StudentForm
              onAddStudent={handleAddStudent}
              onUpdateStudent={handleUpdateStudent}
              editingStudent={editingStudent}
              students={students}
            />
          </motion.div>
        );

      case 'analytics':
        return (
          <motion.div key="analytics" {...VIEW_ANIM}>
            <AnalyticsPanel students={students} />
          </motion.div>
        );

      case 'special':
        return (
          <motion.div key="special" {...VIEW_ANIM}>
            <StudyPlannerFeature students={students} />
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div className="scroll-bar" style={{ width: `${scrollPct}%` }} />

      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <ConfirmModal
        isOpen={!!deletingStudent}
        title="Delete Student?"
        message={`Permanently remove ${deletingStudent?.name} (${deletingStudent?.rollNumber})? This cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingStudent(null)}
      />

      <StudentModal
        isOpen={!!viewingStudent}
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={(s) => { handleEdit(s); setViewingStudent(null); }}
      />

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="master-frame">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '2.5px solid var(--border-color)',
        padding: '16px 24px',
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px',
        fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)',
        background: 'var(--bg-canvas)'
      }}>
        <span>🌌 GradeGalaxy © {new Date().getFullYear()} — Built with ❤️</span>
        <span>{students.length} students enrolled</span>
      </footer>

      {/* Back to top */}
      {showTopBtn && (
        <button
          className="back-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Back to top"
        >
          <ChevronUp size={18} strokeWidth={3} />
        </button>
      )}
    </>
  );
}
