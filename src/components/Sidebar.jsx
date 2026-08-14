import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sun, Moon, Rocket } from 'lucide-react';

export function Sidebar({ tabs, activeTab, setActiveTab, collapsed, setCollapsed, darkMode, setDarkMode, studentCount, mobileOpen }) {
  const mainTabs  = tabs.filter(t => t.section === 'main');
  const toolsTabs = tabs.filter(t => t.section === 'tools');

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Rocket size={17} color="#fff" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-name">GradeGalaxy</span>
            <span className="sidebar-logo-sub">Every student is a star 🌟</span>
          </div>
        )}
        <button
          className="sidebar-collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          style={{ marginLeft: collapsed ? 'auto' : 'auto', marginRight: collapsed ? 'auto' : undefined }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed
            ? <ChevronRight size={13} strokeWidth={2.5} />
            : <ChevronLeft  size={13} strokeWidth={2.5} />
          }
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {!collapsed && <div className="sidebar-section-label">Main</div>}
        {mainTabs.map(tab => (
          <SidebarItem
            key={tab.id}
            tab={tab}
            active={activeTab === tab.id}
            collapsed={collapsed}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}

        <div style={{ height: 8 }} />
        {!collapsed && <div className="sidebar-section-label">Tools</div>}
        {toolsTabs.map(tab => (
          <SidebarItem
            key={tab.id}
            tab={tab}
            active={activeTab === tab.id}
            collapsed={collapsed}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}

        {/* Student count pill */}
        {!collapsed && (
          <div style={{ marginTop: 'auto', padding: '14px 4px 4px' }}>
            <div style={{
              background: 'rgba(99,102,241,0.12)',
              borderRadius: 10,
              padding: '10px 12px',
              border: '1px solid rgba(99,102,241,0.2)',
            }}>
              <div style={{ fontSize: '0.68rem', color: 'rgba(165,180,252,0.7)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 3 }}>
                Total Students
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#a5b4fc' }}>
                {studentCount}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        {/* Dark mode toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', marginBottom: 6 }}>
          {collapsed ? (
            <button
              className="sidebar-collapse-btn"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? <Sun size={13} /> : <Moon size={13} />}
            </button>
          ) : (
            <>
              <Moon size={13} color="var(--sidebar-muted)" />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--sidebar-muted)', flex: 1 }}>Dark Mode</span>
              <button
                className={`dark-toggle ${darkMode ? 'on' : ''}`}
                onClick={() => setDarkMode(!darkMode)}
                title={darkMode ? 'Switch to light' : 'Switch to dark'}
              />
            </>
          )}
        </div>

        {/* User */}
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">AD</div>
          {!collapsed && (
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">Admin</div>
              <div className="sidebar-user-role">Administrator</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function SidebarItem({ tab, active, collapsed, onClick }) {
  return (
    <div className="tooltip-wrap" style={{ width: '100%' }}>
      <button
        className={`sidebar-item ${active ? 'active' : ''}`}
        onClick={onClick}
      >
        <span className="sidebar-item-icon">{tab.icon}</span>
        {!collapsed && (
          <>
            <span className="sidebar-item-label">{tab.label}</span>
            {tab.badge && (
              <span className="sidebar-item-badge">{tab.badge}</span>
            )}
          </>
        )}
      </button>
      {collapsed && <span className="tooltip">{tab.label}</span>}
    </div>
  );
}

export default Sidebar;
