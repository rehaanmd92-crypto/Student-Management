import React from 'react';
import {
  LayoutDashboard, Users, UserPlus,
  BarChart2, Sparkles, Sun, Moon, Rocket
} from 'lucide-react';
import { LiveClock } from './Dashboard';

const TABS = [
  { id: 'dashboard', label: 'Dashboard',  icon: <LayoutDashboard size={14} /> },
  { id: 'registry',  label: 'Registry',   icon: <Users size={14} /> },
  { id: 'register',  label: 'Add Student',icon: <UserPlus size={14} /> },
  { id: 'analytics', label: 'Analytics',  icon: <BarChart2 size={14} /> },
  { id: 'special',   label: 'Study Planner ✨', icon: <Sparkles size={14} /> },
];

const TAB_ACTIVE_COLORS = ['#fde047', '#86efac', '#6ee7f7', '#c4b5fd', '#fb923c'];

export function Navbar({ activeTab, setActiveTab, darkMode, setDarkMode }) {
  return (
    <nav className="navbar-sticky">
      {/* Top row: logo + clock + dark mode */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0 8px' }}>
        <div className="logo-container" onClick={() => setActiveTab('dashboard')}>
          <div style={{
            width: '34px', height: '34px',
            background: '#c4b5fd',
            border: '2.5px solid var(--border-color)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '2px 2px 0px var(--border-color)'
          }}>
            <Rocket size={17} strokeWidth={2.5} />
          </div>
          <div>
            <span style={{ fontSize: '1.15rem', fontWeight: 900, letterSpacing: '-0.5px' }}>
              Grade<span style={{ color: 'var(--art-orange)' }}>Galaxy</span>
            </span>
            <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-muted)', lineHeight: 1 }}>
              Every student is a star 🌟
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <LiveClock />
          <button
            className="btn-comic"
            onClick={() => setDarkMode(!darkMode)}
            style={{ padding: '6px 9px', background: darkMode ? '#fde047' : '#1e293b', color: darkMode ? '#000' : '#fff' }}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingBottom: '12px' }}>
        {TABS.map((tab, i) => (
          <button
            key={tab.id}
            className={`nav-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            style={activeTab === tab.id ? { background: TAB_ACTIVE_COLORS[i], color: '#000' } : {}}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
