import React from 'react';
import { LayoutDashboard, Users, BarChart3, HelpCircle } from 'lucide-react';

export function Sidebar() {
  const links = [
    { id: 'dashboard-section', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'students-section', label: 'Registry', icon: <Users size={18} /> },
    { id: 'analytics-section', label: 'Stats Hub', icon: <BarChart3 size={18} /> },
    { id: 'about-section', label: 'System Specs', icon: <HelpCircle size={18} /> }
  ];

  const scrollInto = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="sidebar-panel" style={{ background: 'transparent' }}>
      <div 
        className="cartoon-card" 
        style={{ 
          padding: '16px 12px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px',
          background: 'var(--bg-card)' 
        }}
      >
        {links.map((link) => (
          <button
            key={link.id}
            className="sidebar-item"
            onClick={() => scrollInto(link.id)}
            style={{ 
              width: '100%', 
              background: 'none', 
              border: 'none', 
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 800,
              fontSize: '0.88rem',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              padding: '10px'
            }}
          >
            <span style={{ color: 'var(--art-purple)' }}>{link.icon}</span>
            <span>{link.label}</span>
          </button>
        ))}
      </div>
      
      {/* Decorative cartoon quote panel */}
      <div 
        className="cartoon-card"
        style={{ 
          marginTop: '16px', 
          padding: '12px 14px',
          background: 'var(--art-yellow)',
          color: '#000000',
          fontSize: '0.76rem',
          transform: 'rotate(-1deg)'
        }}
      >
        <span style={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          💡 Tip Box
        </span>
        <p style={{ marginTop: '4px', lineHeight: 1.3, fontWeight: 700 }}>
          Scroll down or use quick jump links to examine analytical charts and catalog files!
        </p>
      </div>
    </aside>
  );
}
