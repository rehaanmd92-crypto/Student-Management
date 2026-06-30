import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowDown } from 'lucide-react';

export function Hero() {
  const handleScrollToRegistry = () => {
    const el = document.getElementById('students-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div 
      className="cartoon-card"
      style={{ 
        padding: '20px 24px', 
        background: 'var(--art-yellow)', 
        color: '#000000',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase' }}>
        <Sparkles size={13} fill="#000" />
        Academic Dashboard Console
      </div>
      
      <h1 style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1.1 }}>
        Student Management System
      </h1>
      
      <p style={{ fontWeight: 600, fontSize: '0.92rem', color: '#1e293b' }}>
        Manage academic files, record performance evaluations, and check class analytics in a single display.
      </p>

      <button 
        className="btn-comic btn-comic-primary"
        onClick={handleScrollToRegistry}
        style={{ padding: '8px 16px', alignSelf: 'flex-start', marginTop: '6px', boxShadow: '2px 2px 0px #000' }}
      >
        Go to Registry Catalog
        <ArrowDown size={14} />
      </button>
    </motion.div>
  );
}
export default Hero;
