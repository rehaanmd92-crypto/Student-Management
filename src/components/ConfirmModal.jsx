import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }) {
  if (!isOpen) return null;
  return (
    <div className="cartoon-modal-overlay" onClick={onCancel}>
      <motion.div
        className="cartoon-modal-content"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: '#fca5a5',
          borderBottom: '2.5px solid var(--border-color)',
          padding: '14px 18px',
          display: 'flex', alignItems: 'center', gap: '8px',
          fontWeight: 900, fontSize: '1rem', color: '#000'
        }}>
          <AlertTriangle size={18} strokeWidth={2.5} />
          {title || 'Confirm Action'}
        </div>
        {/* Body */}
        <div style={{ padding: '20px' }}>
          <p style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
            {message}
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="btn-comic btn-comic-danger"
              onClick={onConfirm}
              style={{ flex: 1 }}
            >
              Yes, Delete
            </button>
            <button
              className="btn-comic"
              onClick={onCancel}
              style={{ flex: 1, background: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ConfirmModal;
