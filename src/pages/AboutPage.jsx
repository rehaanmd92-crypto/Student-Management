import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Sparkles, Terminal, GitBranch } from 'lucide-react';

export function AboutPage() {
  const specs = [
    { name: 'Core Engine', val: 'React 18 & Vite', icon: <Cpu size={16} />, color: 'badge-purple' },
    { name: 'Motion Controls', val: 'Framer Motion 11', icon: <Sparkles size={16} />, color: 'badge-teal' },
    { name: 'Vector Library', val: 'Lucide Icons v0.3', icon: <Terminal size={16} />, color: 'badge-orange' },
    { name: 'Data Storage', val: 'LocalStorage Cache', icon: <GitBranch size={16} />, color: 'badge-yellow' }
  ];

  return (
    <div className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div 
        className="cartoon-card-header"
        style={{ background: 'var(--art-teal)', color: '#000000' }}
      >
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900 }}>
          🛡️ System Technical Ledger
        </h3>
      </div>

      <div style={{ lineHeight: 1.6, fontWeight: 700 }}>
        <p style={{ marginBottom: '12px', fontSize: '1.05rem' }}>
          StudentVault is a premium commercial-grade academic registry database and performance visual analyzer.
        </p>
        <p style={{ color: 'var(--text-secondary)' }}>
          Engineered utilizing Yukai Du inspired pop-art cartoon styling, thick outline structures, and solid black shadows. High-performance Framer Motion handles dynamic entry animations, while local cache bindings provide persistent data registries.
        </p>
      </div>

      <hr style={{ border: 'none', borderTop: 'var(--border-width) solid var(--border-primary)' }} />

      <h4 style={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.5px' }}>
        System Technical Specifications
      </h4>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {specs.map((spec, i) => (
          <div 
            key={i}
            className="cartoon-card"
            style={{ 
              background: 'var(--bg-canvas)', 
              padding: '12px 16px', 
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '3px 3px 0px #000'
            }}
          >
            <div className={`cartoon-badge ${spec.color}`} style={{ padding: '8px', borderRadius: '50%', boxShadow: 'none' }}>
              {spec.icon}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase' }}>
                {spec.name}
              </span>
              <span style={{ fontSize: '0.88rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                {spec.val}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default AboutPage;
