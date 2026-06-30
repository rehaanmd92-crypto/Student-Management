import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export function NotFoundPage({ setActivePage }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 0' }}>
      <motion.div 
        className="glass-card gradient-border-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{ textAlign: 'center', padding: '48px 32px', maxWidth: '450px' }}
      >
        <div 
          style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            background: 'rgba(239, 68, 68, 0.1)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto 24px', 
            color: 'var(--accent-danger)' 
          }}
        >
          <ShieldAlert size={32} />
        </div>
        
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>
          404 - File Not Found
        </h2>
        
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, fontSize: '0.92rem', marginBottom: '32px' }}>
          The registry page you are searching for does not exist or has been archived. Check your navigation links.
        </p>

        <button 
          className="btn btn-primary" 
          onClick={() => setActivePage('dashboard')}
          style={{ margin: '0 auto' }}
        >
          <ArrowLeft size={16} />
          Return to Dashboard
        </button>
      </motion.div>
    </div>
  );
}
export default NotFoundPage;
