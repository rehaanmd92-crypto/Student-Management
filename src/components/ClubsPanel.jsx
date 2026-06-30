import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Award, Sparkles, Filter } from 'lucide-react';

const CLUBS = [
  { name: "Robotics", day: "Wed", color: { bg: "#e4eed7", text: "#3d5a45", border: "#3d5a45" } },
  { name: "Drama", day: "Fri", color: { bg: "#fdfaf2", text: "#e5b85a", border: "#e5b85a" } },
  { name: "Chess", day: "Mon", color: { bg: "#fbead9", text: "#c85a43", border: "#c85a43" } },
  { name: "Debate", day: "Tue", color: { bg: "#f5eedf", text: "#2d3e40", border: "#2d3e40" } },
  { name: "Art", day: "Thu", color: { bg: "#eef6f3", text: "#4a5568", border: "#4a5568" } },
  { name: "Coding", day: "Wed", color: { bg: "#fce5e3", text: "#9d2915", border: "#9d2915" } },
  { name: "Music", day: "Fri", color: { bg: "#f5eecb", text: "#b88c30", border: "#b88c30" } }
];

export function ClubsPanel({ students, setHighlightedClub, setActiveTab }) {
  
  const handleHighlight = (clubName) => {
    setHighlightedClub(clubName);
    setActiveTab('registry');
  };

  return (
    <div className="view-container space-y-6">
      
      {/* Header section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'Cinzel Decorative, Georgia, serif', fontSize: '1.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Users size={24} style={{ color: 'var(--coral-red)' }} /> Extracurricular Clubs
        </h2>
        <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', fontWeight: 800 }}>
          Manage and review cadet extracurricular activities & meetings
        </p>
      </div>

      {/* Grid of club cards */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
          gap: '20px' 
        }}
      >
        {CLUBS.map((club, index) => {
          // Find students who joined this club
          const members = students.filter(s => s.clubs && s.clubs.some(c => c.name === club.name));

          return (
            <motion.div
              key={club.name}
              className="artisan-card"
              whileHover={{ y: -4 }}
              style={{
                backgroundColor: club.color.bg,
                borderColor: club.color.border,
                borderWidth: '3.5px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                boxShadow: '4px 4px 0px var(--border-slate)'
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
            >
              {/* Card top */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontFamily: 'Cinzel Decorative, serif', fontSize: '1.5rem', fontWeight: 900, color: club.color.text }}>
                      {club.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', fontWeight: 800, marginTop: '4px', color: club.color.text, opacity: 0.8 }}>
                      <Calendar size={12} />
                      <span>Meets on {club.day}</span>
                    </div>
                  </div>
                  
                  <div 
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      border: `2px solid ${club.color.text}`,
                      backgroundColor: 'rgba(255, 255, 255, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '1.2rem',
                      color: club.color.text
                    }}
                  >
                    {club.name.charAt(0)}
                  </div>
                </div>

                <div 
                  style={{ 
                    marginTop: '16px', 
                    paddingTop: '12px', 
                    borderTop: `2px dashed ${club.color.text}40`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: club.color.text }}>
                    <Users size={14} />
                    <span>{members.length} Members Enrolled</span>
                  </div>

                  {/* Members list */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                    {members.length > 0 ? (
                      members.map(m => (
                        <span 
                          key={m.id}
                          style={{
                            fontSize: '0.62rem',
                            fontWeight: 800,
                            padding: '2px 6px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            border: `1px solid ${club.color.text}40`,
                            color: club.color.text
                          }}
                        >
                          {m.name}
                        </span>
                      ))
                    ) : (
                      <span style={{ fontSize: '0.7rem', fontStyle: 'italic', color: club.color.text, opacity: 0.6 }}>
                        No members enrolled yet.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <button
                className="btn-artisan"
                onClick={() => handleHighlight(club.name)}
                style={{
                  width: '100%',
                  borderColor: club.color.text,
                  color: club.color.text,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  boxShadow: `2px 2px 0px ${club.color.text}`,
                  marginTop: '10px'
                }}
              >
                <Filter size={12} />
                Highlight in Registry
              </button>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
export default ClubsPanel;
