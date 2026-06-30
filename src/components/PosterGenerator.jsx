import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Sparkles, Download, RefreshCw, Flame, Swords, Compass } from 'lucide-react';
import html2canvas from 'html2canvas';
import { calculateGrade } from '../utils/gradeCalculator';

const DEVIL_FRUITS = [
  { name: "Gomu Gomu no Mi (Rubber)", type: "Paramecia", power: "Stretchy limbs and rubber body", icon: "🍖" },
  { name: "Mera Mera no Mi (Flame-Flame)", type: "Logia", power: "Creates, controls, and transforms into fire", icon: "🔥" },
  { name: "Ope Ope no Mi (Op-Op)", type: "Paramecia", power: "Creates spatial 'Rooms' for surgical manipulations", icon: "🏥" },
  { name: "Hito Hito no Mi: Model Nika (Sun God)", type: "Mythical Zoan", power: "Grants cartoon-like freedom and rubber properties", icon: "☀️" },
  { name: "Gura Gura no Mi (Tremor-Tremor)", type: "Paramecia", power: "Generates powerful seismic shockwaves and earthquakes", icon: "🌋" },
  { name: "Pika Pika no Mi (Glint-Glint)", type: "Logia", power: "Creates and moves at the speed of light", icon: "⚡" },
  { name: "Hana Hana no Mi (Flower-Flower)", type: "Paramecia", power: "Sprouts limbs or body parts on any surface", icon: "🌸" },
  { name: "Yami Yami no Mi (Dark-Dark)", type: "Logia", power: "Manipulates darkness and absorbs gravitational voids", icon: "🌌" },
  { name: "Hito Hito no Mi (Human-Human)", type: "Zoan", power: "Grants human intelligence and shapeshifting", icon: "🦌" },
  { name: "Tori Tori no Mi: Model Phoenix", type: "Mythical Zoan", power: "Transforms into a blue flame phoenix with regeneration", icon: "🐦" }
];

const EPITHETS = [
  "Straw Hat",
  "Pirate Hunter",
  "Black Leg",
  "Cat Burglar",
  "Sogeking",
  "Devil Child",
  "Cotton Candy Lover",
  "Iron Man",
  "Soul King",
  "First Knight of the Sea",
  "Fire Fist",
  "Dark King",
  "Red Hair",
  "Beast King"
];

export function PosterGenerator({ students = [] }) {
  const [selectedId, setSelectedId] = useState('');
  const [customEpithet, setCustomEpithet] = useState(EPITHETS[0]);
  const [devilFruit, setDevilFruit] = useState(null);
  const [status, setStatus] = useState('dead or alive'); // 'dead or alive', 'only alive', 'only dead'
  const [multiplier, setMultiplier] = useState(1);
  const [downloading, setDownloading] = useState(false);
  const posterRef = useRef(null);

  // Auto-select first student on load
  useEffect(() => {
    if (students.length > 0 && !selectedId) {
      setSelectedId(students[0].id);
    }
  }, [students, selectedId]);

  const currentStudent = students.find(s => s.id === selectedId);

  const rollDevilFruit = () => {
    const idx = Math.floor(Math.random() * DEVIL_FRUITS.length);
    setDevilFruit(DEVIL_FRUITS[idx]);
  };

  const handleDownload = async () => {
    if (!posterRef.current || !currentStudent) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(posterRef.current, {
        useCORS: true,
        scale: 2,
        backgroundColor: '#f3e5c8'
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `WANTED_${currentStudent.name.replace(/\s+/g, '_')}_Bounty.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  // Haki Calculations
  const marks = currentStudent ? Number(currentStudent.marks) : 0;
  let hakiType = "None";
  let hakiDesc = "No Haki detected yet. Enroll in basic martial arts.";
  let hakiColor = "#94a3b8";

  if (marks >= 90) {
    hakiType = "Conqueror's Haki (Haoshoku)";
    hakiDesc = "Dominating willpower! Capable of knocking out weak-willed adversaries instantly.";
    hakiColor = "var(--coral-red)";
  } else if (marks >= 70) {
    hakiType = "Armament Haki (Busoshoku)";
    hakiDesc = "Forms invisible armor. Boosts defensive shielding and physical combat impact.";
    hakiColor = "var(--amber-gold)";
  } else if (marks >= 35) {
    hakiType = "Observation Haki (Kenbunshoku)";
    hakiDesc = "Predicts adversary trajectories and reads dynamic classroom maneuvers.";
    hakiColor = "var(--olive-green)";
  }

  const baseBounty = marks * 10000000;
  const finalBounty = baseBounty * multiplier;

  return (
    <div className="view-container space-y-6">
      
      {/* Title */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'Cinzel Decorative, Georgia, serif', fontSize: '1.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Flame size={24} style={{ color: 'var(--coral-red)' }} /> Bounty Poster Generator
        </h2>
        <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', fontWeight: 800 }}>
          Generate, customize, and export bounty posters for your active crew members
        </p>
      </div>

      {students.length === 0 ? (
        <div className="artisan-card text-center" style={{ padding: '40px 16px' }}>
          <p style={{ fontWeight: 800, color: 'var(--text-muted)' }}>No cadets enrolled yet. Please register students first.</p>
        </div>
      ) : (
        <div className="two-col-grid">
          
          {/* Controls Panel (Left) */}
          <div className="artisan-card space-y-6" style={{ boxShadow: '4px 4px 0px var(--border-slate)' }}>
            
            {/* Student Dropdown */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 900, marginBottom: '6px', textTransform: 'uppercase' }}>
                Select Cadet from Crew
              </label>
              <select
                className="artisan-input"
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  setDevilFruit(null);
                }}
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                ))}
              </select>
            </div>

            {/* Custom Epithet Select */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 900, marginBottom: '6px', textTransform: 'uppercase' }}>
                Choose Pirate Epithet
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <select
                  className="artisan-input"
                  value={customEpithet}
                  onChange={(e) => setCustomEpithet(e.target.value)}
                  style={{ flexGrow: 1 }}
                >
                  {EPITHETS.map(e => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
                <button
                  className="btn-artisan"
                  onClick={() => setCustomEpithet(EPITHETS[Math.floor(Math.random() * EPITHETS.length)])}
                  title="Randomize Epithet"
                >
                  <RefreshCw size={15} />
                </button>
              </div>
            </div>

            {/* Devil Fruit Roller */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 900, marginBottom: '6px', textTransform: 'uppercase' }}>
                Devil Fruit Awakening
              </label>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn-artisan btn-artisan-secondary"
                  onClick={rollDevilFruit}
                  style={{ flexShrink: 0 }}
                >
                  Roll Devil Fruit
                </button>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {devilFruit ? (
                    <span>
                      Awakened: <strong style={{ color: 'var(--coral-red)' }}>{devilFruit.name}</strong> ({devilFruit.type})
                    </span>
                  ) : (
                    <span>No Devil Fruit active. Roll to consume one!</span>
                  )}
                </div>
              </div>
            </div>

            {/* Poster Status Selector */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 900, marginBottom: '6px', textTransform: 'uppercase' }}>
                Wanted Poster Status
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['dead or alive', 'only alive', 'only dead'].map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className="btn-artisan"
                    style={{
                      flexGrow: 1,
                      fontSize: '0.68rem',
                      padding: '6px',
                      backgroundColor: status === s ? 'var(--coral-red)' : 'var(--bg-parchment)',
                      color: status === s ? '#ffffff' : 'var(--text-primary)',
                      boxShadow: status === s ? '1.5px 1.5px 0px var(--border-slate)' : '3px 3px 0px var(--border-slate)',
                      transform: status === s ? 'translate(1px, 1px)' : 'none'
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Bounty Multiplier Slider */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 900, marginBottom: '6px', textTransform: 'uppercase' }}>
                Bounty Multiplier (Haki Boost): {multiplier}x
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={multiplier}
                onChange={(e) => setMultiplier(Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--coral-red)',
                  cursor: 'pointer'
                }}
              />
              <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)', fontWeight: 800 }}>
                Slide to increase target bounty based on crew rank multipliers
              </span>
            </div>

            {/* Haki Tier Display */}
            {currentStudent && (
              <div 
                style={{ 
                  border: '2px solid var(--border-slate)', 
                  padding: '12px', 
                  borderRadius: '10px', 
                  backgroundColor: '#f8fafc',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem', fontWeight: 900, color: hakiColor, textTransform: 'uppercase' }}>
                  <Shield size={14} fill={hakiColor} stroke="var(--border-slate)" strokeWidth="1.5" />
                  <span>Haki: {hakiType}</span>
                </div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, lineHeight: 1.4 }}>
                  {hakiDesc}
                </p>
                {marks >= 90 && (
                  <div style={{ color: 'var(--coral-red)', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', marginTop: '4px' }}>
                    ⚡ Conqueror's Lightning Effect Unlocked!
                  </div>
                )}
              </div>
            )}

            {/* Export trigger */}
            <button
              className="btn-artisan btn-artisan-primary w-full"
              onClick={handleDownload}
              disabled={downloading || !currentStudent}
              style={{ padding: '12px' }}
            >
              <Download size={16} />
              {downloading ? 'Downloading png...' : 'Export Bounty Poster PNG'}
            </button>

          </div>

          {/* Render Preview Poster (Right) */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <AnimatePresence mode="wait">
              {currentStudent && (
                <motion.div
                  key={currentStudent.id}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div 
                    ref={posterRef} 
                    className="wanted-poster"
                    style={{ 
                      position: 'relative',
                      // Conqueror's lightning red outline effect
                      boxShadow: marks >= 90 ? '0px 0px 15px 3px rgba(200, 90, 67, 0.4), 10px 10px 0px 0px #2d2312' : '10px 10px 0px 0px #2d2312'
                    }}
                  >
                    {/* Conqueror Haki red lightning overlays */}
                    {marks >= 90 && (
                      <>
                        <div style={{ position: 'absolute', top: '10px', left: '10px', color: 'red', fontSize: '1.2rem', opacity: 0.6 }}>⚡</div>
                        <div style={{ position: 'absolute', bottom: '10px', right: '10px', color: 'red', fontSize: '1.2rem', opacity: 0.6 }}>⚡</div>
                      </>
                    )}

                    <div className="wanted-poster-title">WANTED</div>
                    <div className="wanted-poster-dead-alive">{status}</div>

                    <div className="wanted-poster-avatar-box">
                      {/* Procedural drawing overlay */}
                      <svg width="100%" height="100%" viewBox="0 0 100 100" style={{ display: 'block', backgroundColor: '#e2d3b4' }}>
                        <circle cx="50" cy="50" r="45" fill="#f0e2c5" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#3b2f1a" strokeWidth="1" strokeDasharray="3 3" />
                        
                        {/* Hat outline */}
                        <path d="M 15 45 C 30 20, 70 20, 85 45 C 75 42, 25 42, 15 45 Z" fill="#3b2f1a" />
                        <path d="M 28 43 C 40 38, 60 38, 72 43" stroke="#c85a43" strokeWidth="3" fill="none" />
                        <circle cx="50" cy="33" r="4" fill="#fffcf5" stroke="#3b2f1a" strokeWidth="1.5" />

                        {/* Choice graphic based on devil fruit or default */}
                        {devilFruit ? (
                          <g fill="none" stroke="#2d2312" strokeWidth="2.5">
                            {/* Special Devil Fruit spiral drawing */}
                            <path d="M 50 50 Q 60 40, 50 30 Q 40 40, 50 50 Z" fill="#9065c3" opacity="0.3" />
                            <circle cx="50" cy="62" r="10" fill="none" stroke="#9065c3" strokeWidth="3" />
                            <path d="M 50 62 C 45 68, 55 68, 50 74" stroke="#9065c3" strokeWidth="2.5" />
                            <text x="50" y="90" textAnchor="middle" fill="#9065c3" fontSize="8" fontWeight="800">
                              {devilFruit.icon} POWERS
                            </text>
                          </g>
                        ) : (
                          <g stroke="#3b2f1a" strokeWidth="3.5" strokeLinecap="round" fill="none">
                            {/* Swords */}
                            <line x1="25" y1="52" x2="75" y2="78" />
                            <line x1="75" y1="52" x2="25" y2="78" />
                            <circle cx="27" cy="53" r="2" fill="#e5b85a" stroke="#3b2f1a" />
                            <circle cx="73" cy="53" r="2" fill="#e5b85a" stroke="#3b2f1a" />
                          </g>
                        )}
                        <rect x="2" y="2" width="96" height="96" fill="none" stroke="#3b2f1a" strokeWidth="2.5" />
                      </svg>

                      {/* Display Grade badge */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '6px',
                          right: '6px',
                          backgroundColor: calculateGrade(marks).color,
                          border: '2px solid #3b2f1a',
                          padding: '1px 5px',
                          borderRadius: '3px',
                          fontSize: '0.55rem',
                          fontWeight: 900,
                          transform: 'rotate(-6deg)',
                          boxShadow: '1px 1px 0px #3b2f1a',
                          color: '#000000'
                        }}
                      >
                        Grade: {letter}
                      </div>
                    </div>

                    <div style={{ fontSize: '0.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Epithet: "{customEpithet}"
                    </div>

                    <div className="wanted-poster-name">
                      {currentStudent.name}
                    </div>

                    <div className="wanted-poster-bounty">
                      ฿ {finalBounty.toLocaleString()}-
                    </div>

                    {devilFruit && (
                      <div style={{ fontSize: '0.42rem', textTransform: 'uppercase', fontWeight: 900, color: '#9065c3', marginTop: '2px' }}>
                        Fruit: {devilFruit.name}
                      </div>
                    )}

                    <div style={{ fontSize: '0.45rem', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 900, marginTop: '6px', opacity: 0.8 }}>
                      Marine Headquarters
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      )}

    </div>
  );
}
export default PosterGenerator;
