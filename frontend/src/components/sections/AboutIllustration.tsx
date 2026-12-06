'use client';

/**
 * Live dynamic illustration for the About section.
 * — Isometric CSE CPU chip (center)
 * — 3 orbiting rings with glowing particles
 * — Pulsing green glow
 * — Floating code tags that drift upward
 * — Grid-dot background
 * Pure CSS animations — no JS animation libraries needed.
 */
export default function AboutIllustration() {
  return (
    <div className="about-illus-wrap" aria-hidden="true">
      {/* ── Ambient green glow ── */}
      <div className="about-illus-glow"/>
      <div className="about-illus-glow2"/>

      {/* ── Orbiting rings ── */}
      {/* Ring 1 — slow outer */}
      <div className="about-orbit about-orbit-1">
        <div className="about-orbit-ring"/>
        <div className="about-particle about-particle-1a"/>
        <div className="about-particle about-particle-1b"/>
      </div>

      {/* Ring 2 — medium, reverse */}
      <div className="about-orbit about-orbit-2">
        <div className="about-orbit-ring about-orbit-ring-2"/>
        <div className="about-particle about-particle-2a"/>
        <div className="about-particle about-particle-2b"/>
        <div className="about-particle about-particle-2c"/>
      </div>

      {/* Ring 3 — fast inner */}
      <div className="about-orbit about-orbit-3">
        <div className="about-orbit-ring about-orbit-ring-3"/>
        <div className="about-particle about-particle-3a"/>
      </div>

      {/* ── Center CPU chip SVG ── */}
      <div className="about-chip-wrap">
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg"
          className="about-chip-svg">

          {/* Pulsing ring behind chip */}
          <circle cx="110" cy="110" r="90" stroke="#22c55e" strokeWidth="1"
            fill="none" opacity="0.12" className="about-chip-pulse-ring"/>
          <circle cx="110" cy="110" r="72" stroke="#22c55e" strokeWidth="0.8"
            fill="none" opacity="0.18" className="about-chip-pulse-ring2"/>

          {/* PCB hex base */}
          <path d="M55 90 L110 55 L165 90 L165 155 L110 190 L55 155 Z"
            fill="#0d1f38" stroke="#1e4a8a" strokeWidth="1.2"/>
          <path d="M55 90 L55 155 L110 190 L110 125 Z"
            fill="#091628" stroke="#1e4a8a" strokeWidth="0.7"/>
          <path d="M165 90 L165 155 L110 190 L110 125 Z"
            fill="#0b1c30" stroke="#1e4a8a" strokeWidth="0.7"/>

          {/* Traces on board */}
          {[75,85,95,105].map((y,i) => (
            <line key={`ht${i}`} x1={70+i*4} y1={y} x2={150-i*4} y2={y}
              stroke="#22c55e" strokeWidth="0.7" opacity="0.25" strokeDasharray="3,2"/>
          ))}

          {/* Main chip */}
          <path d="M82 100 L110 83 L138 100 L138 140 L110 157 L82 140 Z"
            fill="#0e3460" stroke="#2563eb" strokeWidth="1.5"/>
          <path d="M82 100 L82 140 L110 157 L110 117 Z"
            fill="#0a2550" stroke="#1d4ed8" strokeWidth="0.7"/>
          <path d="M138 100 L138 140 L110 157 L110 117 Z"
            fill="#0c2d5a" stroke="#1d4ed8" strokeWidth="0.7"/>

          {/* Chip label */}
          <text x="110" y="118" textAnchor="middle" dominantBaseline="middle"
            fontSize="10" fontWeight="800" fill="#38bdf8"
            style={{ fontFamily: 'monospace', letterSpacing: '1px' }}>CSE</text>
          <text x="110" y="131" textAnchor="middle" dominantBaseline="middle"
            fontSize="6.5" fontWeight="600" fill="#7dd3fc" opacity="0.9"
            style={{ fontFamily: 'monospace' }}>GSTU</text>

          {/* Chip pins left */}
          {[0,1,2,3].map(i => (
            <g key={`pl${i}`}>
              <line x1={82} y1={106+i*9} x2={68} y2={106+i*9} stroke="#22c55e" strokeWidth="1.2"/>
              <rect x={62} y={103.5+i*9} width="5" height="3.5" fill="#22c55e" opacity="0.75"/>
            </g>
          ))}
          {/* Chip pins right */}
          {[0,1,2,3].map(i => (
            <g key={`pr${i}`}>
              <line x1={138} y1={106+i*9} x2={152} y2={106+i*9} stroke="#22c55e" strokeWidth="1.2"/>
              <rect x={153} y={103.5+i*9} width="5" height="3.5" fill="#22c55e" opacity="0.75"/>
            </g>
          ))}
          {/* Chip pins top */}
          {[0,1,2].map(i => (
            <g key={`pt${i}`}>
              <line x1={96+i*14} y1={91} x2={96+i*14} y2={83} stroke="#38bdf8" strokeWidth="1.2"/>
              <rect x={93+i*14} y={77} width="4.5" height="5.5" fill="#38bdf8" opacity="0.75"/>
            </g>
          ))}

          {/* Pulsing nodes */}
          {([[82,120],[138,120],[110,83]] as [number,number][]).map(([cx,cy],i) => (
            <circle key={`gd${i}`} cx={cx} cy={cy} r="4"
              fill="none" stroke="#22c55e" strokeWidth="1.2" opacity="0.5"
              className={`about-chip-node-${i}`}/>
          ))}

          {/* Connecting lines to ring */}
          <line x1="110" y1="55" x2="110" y2="30" stroke="#22c55e" strokeWidth="0.7" opacity="0.3" strokeDasharray="4,3"/>
          <line x1="55" y1="90" x2="35" y2="78" stroke="#22c55e" strokeWidth="0.7" opacity="0.3" strokeDasharray="4,3"/>
          <line x1="165" y1="90" x2="185" y2="78" stroke="#22c55e" strokeWidth="0.7" opacity="0.3" strokeDasharray="4,3"/>

          {/* Bottom glow ellipse */}
          <ellipse cx="110" cy="183" rx="55" ry="10" fill="#16a34a" opacity="0.25"
            style={{ filter: 'blur(5px)' }}/>
        </svg>

        {/* Pulsing outer ring on chip */}
        <div className="about-chip-ping"/>
      </div>

      {/* ── Floating code tags ── */}
      <span className="about-float-tag about-tag-1">&lt;/&gt;</span>
      <span className="about-float-tag about-tag-2">01</span>
      <span className="about-float-tag about-tag-3">{ '{' } {'}'}</span>
      <span className="about-float-tag about-tag-4">10</span>
      <span className="about-float-tag about-tag-5">const</span>
      <span className="about-float-tag about-tag-6">00</span>

      {/* ── Grid dots bg ── */}
      <svg className="about-illus-dots" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="about-illus-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#22c55e" opacity="0.2"/>
          </pattern>
        </defs>
        <rect width="400" height="400" fill="url(#about-illus-dots)"/>
      </svg>
    </div>
  );
}
