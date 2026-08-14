import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const STYLES = {
  success: { icon: <CheckCircle size={16} />, color: 'var(--success)' },
  error:   { icon: <XCircle size={16} />,     color: 'var(--error)' },
  warning: { icon: <AlertTriangle size={16}/>, color: 'var(--warning)' },
  info:    { icon: <Info size={16} />,         color: 'var(--info)' },
};

function Toast({ toast, removeToast }) {
  useEffect(() => {
    const t = setTimeout(() => removeToast(toast.id), 3200);
    return () => clearTimeout(t);
  }, [toast.id, removeToast]);

  const s = STYLES[toast.type] || STYLES.info;

  return (
    <motion.div
      className={`toast toast-${toast.type}`}
      initial={{ opacity: 0, x: 60, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      <span className="toast-icon" style={{ color: s.color }}>{s.icon}</span>
      <div className="toast-body">
        {toast.title && <div className="toast-title">{toast.title}</div>}
        <div className="toast-msg">{toast.message}</div>
      </div>
      <button className="toast-close" onClick={() => removeToast(toast.id)}>
        <X size={13} strokeWidth={2.5} />
      </button>
      <div className="toast-progress" />
    </motion.div>
  );
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toast-container">
      <AnimatePresence>
        {toasts.map(t => <Toast key={t.id} toast={t} removeToast={removeToast} />)}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;
