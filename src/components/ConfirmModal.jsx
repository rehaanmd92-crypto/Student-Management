import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Trash2 } from 'lucide-react';

export function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            className="modal"
            style={{ maxWidth: 420 }}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-body" style={{ textAlign: 'center', padding: '32px 28px 24px' }}>
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: 'var(--error-bg)', border: '1px solid rgba(239,68,68,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px'
              }}>
                <AlertTriangle size={24} style={{ color: 'var(--error)' }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 8 }}>
                {title || 'Confirm Action'}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 500 }}>
                {message}
              </p>
            </div>
            <div className="modal-footer" style={{ justifyContent: 'center', gap: 12 }}>
              <button className="btn btn-ghost" onClick={onCancel} style={{ minWidth: 100 }}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={onConfirm} style={{ minWidth: 100, background: 'var(--error)', color: '#fff' }}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ConfirmModal;
