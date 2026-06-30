import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const ICONS = {
  success: { icon: <CheckCircle size={16} />, bg: '#86efac' },
  error:   { icon: <XCircle size={16} />,     bg: '#fca5a5' },
  warning: { icon: <AlertTriangle size={16} />, bg: '#fde047' },
  info:    { icon: <Info size={16} />,         bg: '#6ee7f7' },
};

function Toast({ toast, removeToast }) {
  useEffect(() => {
    const t = setTimeout(() => removeToast(toast.id), 3200);
    return () => clearTimeout(t);
  }, [toast.id, removeToast]);

  const style = ICONS[toast.type] || ICONS.info;

  return (
    <motion.div
      className="cartoon-toast"
      initial={{ opacity: 0, x: 60, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      style={{ borderLeft: `4px solid var(--border-color)`, background: style.bg }}
    >
      <span style={{ color: '#000' }}>{style.icon}</span>
      <span style={{ flexGrow: 1, fontWeight: 800, fontSize: '0.84rem', color: '#000' }}>{toast.message}</span>
      <button onClick={() => removeToast(toast.id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#000', padding: '0 2px' }}>
        <X size={13} strokeWidth={3} />
      </button>
    </motion.div>
  );
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div style={{
      position: 'fixed', bottom: '80px', right: '20px',
      zIndex: 9999, display: 'flex', flexDirection: 'column',
      gap: '8px', pointerEvents: 'none', maxWidth: '320px'
    }}>
      <AnimatePresence>
        {toasts.map(t => (
          <div key={t.id} style={{ pointerEvents: 'all' }}>
            <Toast toast={t} removeToast={removeToast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;
