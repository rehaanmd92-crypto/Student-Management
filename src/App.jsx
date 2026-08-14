import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { StudentForm } from './components/StudentForm';
import { StudentTable } from './components/StudentTable';
import { StudentModal } from './components/StudentModal';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { ConfirmModal } from './components/ConfirmModal';
import { ToastContainer } from './components/Toast';
import { StudyPlannerFeature } from './components/StudyPlannerFeature';
import { QRCodePanel } from './components/QRCodePanel';
import { exportToCSV, exportToPDF } from './utils/exportUtils';
import {
  LayoutDashboard, Users, UserPlus, BarChart2,
  Sparkles, QrCode, ChevronUp, Bell, Settings, Search
} from 'lucide-react';

/* ─── Seed Data ─── */
const SEED = [
  { id:'1', rollNumber:'CS20230101', name:'Anjali Sharma',  email:'anjali.s@college.edu', marks:91 },
  { id:'2', rollNumber:'IT20230204', name:'Rohan Verma',    email:'rohan.v@college.edu',  marks:78 },
  { id:'3', rollNumber:'EC20230312', name:'Priya Nair',     email:'priya.n@college.edu',  marks:63 },
  { id:'4', rollNumber:'ME20230415', name:'Karan Mehta',    email:'karan.m@college.edu',  marks:29 },
  { id:'5', rollNumber:'CS20230516', name:'Divya Rao',      email:'divya.r@college.edu',  marks:85 },
  { id:'6', rollNumber:'BA20230617', name:'Arjun Kapoor',   email:'arjun.k@college.edu',  marks:47 },
  { id:'7', rollNumber:'CS20230718', name:'Sneha Pillai',   email:'sneha.p@college.edu',  marks:96 },
  { id:'8', rollNumber:'IT20230819', name:'Dev Malhotra',   email:'dev.m@college.edu',    marks:72 },
  { id:'9', rollNumber:'CS20230920', name:'Pooja Singh',    email:'pooja.s@college.edu',  marks:38 },
  { id:'10',rollNumber:'EC20231021', name:'Rahul Gupta',    email:'rahul.g@college.edu',  marks:89 },
];

const TABS = [
  { id:'dashboard', label:'Dashboard',     icon:<LayoutDashboard size={16}/>, section:'main' },
  { id:'registry',  label:'Students',      icon:<Users size={16}/>,           section:'main' },
  { id:'register',  label:'Add Student',   icon:<UserPlus size={16}/>,        section:'main' },
  { id:'analytics', label:'Analytics',     icon:<BarChart2 size={16}/>,       section:'tools' },
  { id:'special',   label:'Study Planner', icon:<Sparkles size={16}/>,        section:'tools', badge:'✨' },
  { id:'qr',        label:'QR Codes',      icon:<QrCode size={16}/>,          section:'tools' },
];

const BREADCRUMBS = {
  dashboard:'Dashboard', registry:'Students', register:'Add Student',
  analytics:'Analytics', special:'Study Planner', qr:'QR Codes'
};

const PAGE_VARIANTS = {
  initial:  { opacity:0, y:12 },
  animate:  { opacity:1, y:0, transition:{ duration:0.22, ease:[0.4,0,0.2,1] } },
  exit:     { opacity:0, y:-8, transition:{ duration:0.15 } },
};

export default function App() {
  const [students, setStudents]   = useLocalStorage('gradegalaxy-v6', SEED);
  const [darkMode, setDarkMode]   = useLocalStorage('gradegalaxy-dark-v6', false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage('gradegalaxy-sidebar', false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [editingStudent, setEditingStudent]   = useState(null);
  const [viewingStudent, setViewingStudent]   = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const [toasts, setToasts]   = useState([]);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollPct, setScrollPct]   = useState(0);

  /* Dark mode */
  useEffect(() => { document.body.classList.toggle('dark-mode', darkMode); }, [darkMode]);

  /* Scroll */
  useEffect(() => {
    const fn = () => {
      setShowTopBtn(window.scrollY > 300);
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(isNaN(pct) ? 0 : pct);
    };
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* Keyboard shortcuts */
  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape') { setViewingStudent(null); setDeletingStudent(null); setMobileSidebarOpen(false); }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setActiveTab('registry'); }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  /* Toasts */
  const addToast = useCallback((message, type = 'info', title = '') => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    setToasts(prev => [...prev, { id, message, type, title }]);
  }, []);
  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  /* CRUD */
  const handleAddStudent = (student) => {
    setStudents(prev => [student, ...prev]);
    addToast(`${student.name} has been enrolled!`, 'success', 'Student Added');
    setActiveTab('registry');
  };
  const handleUpdateStudent = (student) => {
    if (student === null) { setEditingStudent(null); return; }
    setStudents(prev => prev.map(s => s.id === student.id ? student : s));
    setEditingStudent(null);
    setActiveTab('registry');
    addToast(`${student.name}'s record has been updated`, 'success', 'Record Updated');
  };
  const handleDeleteConfirm = () => {
    if (!deletingStudent) return;
    setStudents(prev => prev.filter(s => s.id !== deletingStudent.id));
    addToast(`${deletingStudent.name} removed from registry`, 'error', 'Student Removed');
    setDeletingStudent(null);
  };
  const handleEdit = (s) => {
    setEditingStudent(s);
    setActiveTab('register');
    window.scrollTo({ top:0, behavior:'smooth' });
  };

  const navigate = (tab) => {
    setActiveTab(tab);
    setMobileSidebarOpen(false);
  };

  /* Page renderer */
  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard students={students} setActiveTab={navigate} addToast={addToast} onExportCSV={() => { exportToCSV(students); addToast('CSV exported successfully', 'success', 'Export'); }} onExportPDF={() => { exportToPDF(students); addToast('PDF exported successfully', 'success', 'Export'); }} />;
      case 'registry':
        return <StudentTable students={students} onEdit={handleEdit} onDelete={s => setDeletingStudent(s)} onView={s => setViewingStudent(s)} addToast={addToast} />;
      case 'register':
        return <div style={{ maxWidth:500 }}><StudentForm onAddStudent={handleAddStudent} onUpdateStudent={handleUpdateStudent} editingStudent={editingStudent} students={students} /></div>;
      case 'analytics':
        return <AnalyticsPanel students={students} />;
      case 'special':
        return <StudyPlannerFeature students={students} />;
      case 'qr':
        return <QRCodePanel students={students} />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Scroll progress */}
      <div className="scroll-progress" style={{ width:`${scrollPct}%` }} />

      {/* Toasts */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Confirm delete */}
      <ConfirmModal
        isOpen={!!deletingStudent}
        title="Delete Student"
        message={`Are you sure you want to permanently remove ${deletingStudent?.name} (${deletingStudent?.rollNumber})? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingStudent(null)}
      />

      {/* Student profile modal */}
      <StudentModal
        isOpen={!!viewingStudent}
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={(s) => { handleEdit(s); setViewingStudent(null); }}
      />

      <div className="app-shell">
        {/* Mobile overlay */}
        <div
          className={`sidebar-overlay ${mobileSidebarOpen ? 'active' : ''}`}
          onClick={() => setMobileSidebarOpen(false)}
        />

        {/* Sidebar */}
        <Sidebar
          tabs={TABS}
          activeTab={activeTab}
          setActiveTab={navigate}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          studentCount={students.length}
          mobileOpen={mobileSidebarOpen}
        />

        {/* Main */}
        <div className={`main-wrapper ${sidebarCollapsed ? 'collapsed' : ''}`}>
          {/* Header */}
          <header className="main-header">
            <div className="flex items-center gap-3">
              <button
                className="hamburger btn btn-ghost btn-icon"
                onClick={() => setMobileSidebarOpen(o => !o)}
                aria-label="Toggle menu"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="2" y1="4.5" x2="16" y2="4.5"/>
                  <line x1="2" y1="9"   x2="16" y2="9"/>
                  <line x1="2" y1="13.5" x2="16" y2="13.5"/>
                </svg>
              </button>
              <nav className="header-breadcrumb">
                <span>GradeGalaxy</span>
                <span style={{ color:'var(--border-strong)' }}>/</span>
                <span className="header-breadcrumb-active">{BREADCRUMBS[activeTab]}</span>
              </nav>
            </div>
            <div className="header-actions">
              <button
                className="btn btn-ghost btn-icon btn-sm"
                title="Ctrl+K — Search students"
                onClick={() => navigate('registry')}
              >
                <Search size={15} />
              </button>
              <button className="btn btn-ghost btn-icon btn-sm" title="Notifications">
                <Bell size={15} />
              </button>
            </div>
          </header>

          {/* Content */}
          <main className="content-area">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={PAGE_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Footer */}
          <footer style={{
            padding:'14px 28px',
            borderTop:'1px solid var(--border)',
            display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'8px',
            fontSize:'0.76rem', fontWeight:500, color:'var(--text-muted)',
          }}>
            <span>🌌 GradeGalaxy © {new Date().getFullYear()}</span>
            <span>{students.length} students enrolled · Every student is a star ⭐</span>
          </footer>
        </div>
      </div>

      {/* Back to top */}
      {showTopBtn && (
        <motion.button
          className="back-top"
          onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
          initial={{ opacity:0, scale:0.8 }}
          animate={{ opacity:1, scale:1 }}
          exit={{ opacity:0, scale:0.8 }}
          title="Back to top"
        >
          <ChevronUp size={18} strokeWidth={2.5} />
        </motion.button>
      )}
    </>
  );
}
