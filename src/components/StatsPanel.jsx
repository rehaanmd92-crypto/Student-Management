import React, { useEffect, useState } from 'react';
import { BarChart3, GraduationCap, Percent, School } from 'lucide-react';
import { calculateGrade } from '../utils/gradeCalculator';

export function StatsPanel({ students = [] }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Small timeout to trigger CSS animations when panel loads
    const timer = setTimeout(() => setAnimate(true), 150);
    return () => clearTimeout(timer);
  }, [students]);

  const total = students.length;
  if (total === 0) return null;

  // 1. Grade Distribution
  const gradeCounts = { 'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'Pass': 0, 'Fail': 0 };
  students.forEach(s => {
    const { letter } = calculateGrade(s.marks);
    if (gradeCounts[letter] !== undefined) {
      gradeCounts[letter]++;
    }
  });

  const gradeColors = {
    'A+': '#10b981', // green
    'A': '#3b82f6',  // blue
    'B': '#a855f7',  // purple
    'C': '#f59e0b',  // orange
    'Pass': '#64748b', // slate
    'Fail': '#ef4444'  // red
  };

  // 2. Department Wise Distribution
  const deptCounts = {};
  students.forEach(s => {
    const dept = s.department || 'Unassigned';
    deptCounts[dept] = (deptCounts[dept] || 0) + 1;
  });

  // Sort departments by size
  const sortedDepts = Object.entries(deptCounts)
    .sort((a, b) => b[1] - a[1]);

  // 3. Pass vs Fail
  const passed = students.filter(s => Number(s.marks) >= 35).length;
  const failed = total - passed;
  const passPercent = ((passed / total) * 100).toFixed(0);
  const failPercent = 100 - passPercent;

  return (
    <div className="stats-container">
      {/* Grade Distribution */}
      <div className="glass-panel stats-card-chart">
        <div className="panel-header" style={{ marginBottom: '16px' }}>
          <h3 className="panel-title" style={{ fontSize: '1.05rem' }}>
            <GraduationCap size={18} />
            Grade Distribution
          </h3>
        </div>
        <div className="chart-bar-list">
          {Object.entries(gradeCounts).map(([grade, count]) => {
            const pct = total > 0 ? ((count / total) * 100).toFixed(0) : 0;
            return (
              <div key={grade} className="chart-bar-item">
                <div className="chart-bar-info">
                  <span className="chart-bar-label">{grade} Grade</span>
                  <span>{count} student{count !== 1 ? 's' : ''} ({pct}%)</span>
                </div>
                <div className="chart-bar-track">
                  <div 
                    className="chart-bar-fill" 
                    style={{ 
                      width: animate ? `${pct}%` : '0%', 
                      background: gradeColors[grade],
                      boxShadow: `0 0 8px ${gradeColors[grade]}40`
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Department Wise */}
      <div className="glass-panel stats-card-chart">
        <div className="panel-header" style={{ marginBottom: '16px' }}>
          <h3 className="panel-title" style={{ fontSize: '1.05rem' }}>
            <School size={18} />
            Department Demographics
          </h3>
        </div>
        <div className="chart-bar-list">
          {sortedDepts.map(([dept, count]) => {
            const pct = total > 0 ? ((count / total) * 100).toFixed(0) : 0;
            return (
              <div key={dept} className="chart-bar-item">
                <div className="chart-bar-info">
                  <span className="chart-bar-label">{dept}</span>
                  <span>{count} ({pct}%)</span>
                </div>
                <div className="chart-bar-track">
                  <div 
                    className="chart-bar-fill" 
                    style={{ 
                      width: animate ? `${pct}%` : '0%', 
                      background: 'linear-gradient(90deg, #6366f1, #a855f7)'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pass vs Fail Summary */}
      <div className="glass-panel stats-card-chart" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header" style={{ marginBottom: '16px' }}>
          <h3 className="panel-title" style={{ fontSize: '1.05rem' }}>
            <Percent size={18} color="var(--accent-success)" />
            Academic Promotion Rate
          </h3>
        </div>
        
        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
          {/* Custom Dual Bar Chart */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', height: '36px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
              <div 
                style={{ 
                  width: animate ? `${passPercent}%` : '50%', 
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  transition: 'width 1s ease-out',
                  textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                }}
              >
                {passPercent > 10 ? `${passPercent}% Pass` : ''}
              </div>
              <div 
                style={{ 
                  width: animate ? `${failPercent}%` : '50%', 
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  transition: 'width 1s ease-out',
                  textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                }}
              >
                {failPercent > 10 ? `${failPercent}% Fail` : ''}
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                <span>Passed: <strong>{passed}</strong> students</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                <span>Detained: <strong>{failed}</strong> students</span>
              </div>
            </div>
          </div>

          <div 
            style={{ 
              background: 'var(--glass-highlight)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '12px', 
              padding: '12px 16px',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.4
            }}
          >
            {Number(passPercent) >= 75 ? (
              <span style={{ color: 'var(--accent-success)' }}>
                🎉 Excellent! The promotion rate is in the green zone. Most students are meeting performance goals.
              </span>
            ) : Number(passPercent) >= 50 ? (
              <span style={{ color: 'var(--accent-warning)' }}>
                ⚠️ Warning: The promotion rate is moderate. Targeted academic intervention may be required for struggling students.
              </span>
            ) : (
              <span style={{ color: 'var(--accent-danger)' }}>
                🚨 Critical: Under 50% promotion rate! Immediate remediation policies and study aids must be implemented.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
