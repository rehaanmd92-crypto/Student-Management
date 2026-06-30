import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronDown, Award, HelpCircle } from 'lucide-react';

const CHALLENGES = [
  {
    id: 1,
    question: "How do we prevent rendering stutters when drawing multiple dynamic charts on top of heavy search filters?",
    answer: "When a student record is added, deleted, or edited, React triggers a full re-render. To counter potential rendering stutters, we decouple raw student data from user interactive layouts using React's useMemo hook. The search filtering, multi-column sorting, and grade aggregates are calculated only when raw state actually changes, bypassing unnecessary expensive calculations during keystrokes in the search bar. This isolates chart calculations and maintains a smooth 60 FPS UI."
  },
  {
    id: 2,
    question: "What is the primary challenge of building custom-built, zero-dependency inline editing inside a highly dynamic table?",
    answer: "The primary challenge of inline table edits is layout shift. Injecting full input blocks inside tiny cell structures can cause sudden, jarring row resizing. To combat this, we explicitly style the inline inputs to match the precise height and density of the plain table text, utilizing background transparency, custom padding values, and absolute sizing constraints. Furthermore, we attach explicit keyboard listeners (Enter to save and Escape to cancel) so the inline form acts as a natural extension of standard keyboard flows."
  },
  {
    id: 3,
    question: "How do we implement a self-dismissing, asynchronous Toast Notification System in React without any external helper libraries?",
    answer: "Without external libraries like react-toastify, custom notification systems easily suffer from memory leaks and stale closures (where dismissal timers reference outdated states). We solved this by using a central, declarative 'toasts' state list. Each toast is assigned a unique cryptographic ID. A dedicated sub-component sets a precise, self-cleaning window setTimeout that invokes a state filter callback. By storing callback handlers cleanly, we guarantee that rapid successive operations (like mass imports or successive actions) discard their respective timers correctly upon unmount."
  }
];

export function TheoryCorner() {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (id) => {
    setActiveId(prev => prev === id ? null : id);
  };

  return (
    <div className="view-container space-y-6">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'Cinzel Decorative, Georgia, serif', fontSize: '1.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={24} style={{ color: 'var(--coral-red)' }} /> Theory Corner
        </h2>
        <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', fontWeight: 800 }}>
          Architectural challenges encountered and resolved during implementation
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {CHALLENGES.map((item) => {
          const isOpen = activeId === item.id;
          return (
            <div 
              key={item.id} 
              className="artisan-card" 
              style={{ 
                padding: '0', 
                overflow: 'hidden', 
                backgroundColor: isOpen ? '#fbf7ed' : 'var(--bg-parchment)',
                borderWidth: '3px'
              }}
            >
              {/* Accordion Trigger Button */}
              <button
                onClick={() => toggleAccordion(item.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  cursor: 'pointer',
                  padding: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <HelpCircle size={18} style={{ color: 'var(--coral-red)', flexShrink: 0 }} />
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--navy-blue)', lineHeight: 1.3 }}>
                    {item.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <ChevronDown size={18} style={{ strokeWidth: '3px', color: 'var(--border-slate)' }} />
                </motion.div>
              </button>

              {/* Accordion Panel Body */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div 
                      style={{ 
                        padding: '0 20px 20px 50px', 
                        fontSize: '0.88rem', 
                        color: 'var(--text-primary)', 
                        lineHeight: 1.5,
                        fontWeight: 600,
                        borderTop: '2px dashed var(--border-slate)'
                      }}
                    >
                      <p style={{ marginTop: '14px' }}>
                        {item.answer}
                      </p>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: 'var(--olive-green)', fontWeight: 800, marginTop: '12px', textTransform: 'uppercase' }}>
                        <Award size={13} />
                        <span>Verified by Vegapunk Research Institute</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default TheoryCorner;
