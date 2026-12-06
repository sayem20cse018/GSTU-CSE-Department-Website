import Link from 'next/link';
import { SITE } from '@/constants';
import { fetchSettings } from '@/lib/api/settings';

const DEFAULT_INTRO = `The Department of Computer Science and Engineering at ${SITE.university} was established in ${SITE.founded} with a vision to provide quality technical education in a rapidly evolving field. Since inception, the department has grown into a vibrant academic community with dedicated faculty, modern laboratories, and a commitment to research and innovation.`;
const DEFAULT_VISION = `To be a leading center of excellence in Computer Science and Engineering education and research in Bangladesh, recognized for producing graduates who make significant contributions to technology, society, and the global knowledge economy.`;
const DEFAULT_MISSION = `Our mission is to provide rigorous, high-quality education in computer science and engineering that prepares students for lifelong learning and professional success in both industry and academia.`;

/** Isometric CPU / circuit-board SVG — matches the reference illustration style */
function CircuitIllustration() {
  return (
    <svg
      viewBox="0 0 480 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', maxHeight: 360 }}
      aria-hidden="true"
    >
      {/* ── Green glow radial behind chip ── */}
      <radialGradient id="cpuGlow" cx="50%" cy="58%" r="50%">
        <stop offset="0%"   stopColor="#22c55e" stopOpacity="0.28"/>
        <stop offset="60%"  stopColor="#16a34a" stopOpacity="0.10"/>
        <stop offset="100%" stopColor="#16a34a" stopOpacity="0"/>
      </radialGradient>
      <ellipse cx="240" cy="220" rx="200" ry="160" fill="url(#cpuGlow)"/>

      {/* ── PCB base board — isometric ── */}
      {/* Top face */}
      <path d="M120 160 L240 90 L360 160 L360 280 L240 350 L120 280 Z"
        fill="#0f2744" stroke="#1e4a8a" strokeWidth="1"/>
      {/* Left face */}
      <path d="M120 160 L120 280 L240 350 L240 230 Z"
        fill="#0a1e38" stroke="#1e4a8a" strokeWidth="1"/>
      {/* Right face */}
      <path d="M360 160 L360 280 L240 350 L240 230 Z"
        fill="#0d2240" stroke="#1e4a8a" strokeWidth="1"/>

      {/* ── PCB circuit traces on top ── */}
      {/* Green horizontal traces */}
      {[130,145,160,175,190].map((y,i) => (
        <line key={`ht-${i}`} x1={160+i*8} y1={y} x2={320-i*8} y2={y}
          stroke="#22c55e" strokeWidth="0.8" opacity="0.35" strokeDasharray="4,3"/>
      ))}
      {/* Blue vertical traces */}
      {[160,185,210,235,260,285,310,335].map((x,i) => (
        <line key={`vt-${i}`} x1={x} y1={130} x2={x} y2={280}
          stroke="#38bdf8" strokeWidth="0.6" opacity="0.22" strokeDasharray="3,4"/>
      ))}
      {/* Trace nodes */}
      {[[160,145],[210,160],[260,145],[310,160],[335,180],[185,175],[285,175]].map(([x,y],i) => (
        <circle key={`nd-${i}`} cx={x} cy={y} r="2.5" fill="#22c55e" opacity="0.6"/>
      ))}

      {/* ── Main CPU chip (center) ── */}
      {/* Chip top face */}
      <path d="M185 175 L240 143 L295 175 L295 235 L240 267 L185 235 Z"
        fill="#0e3460" stroke="#2563eb" strokeWidth="1.5"/>
      {/* Chip left */}
      <path d="M185 175 L185 235 L240 267 L240 207 Z"
        fill="#0a2550" stroke="#1d4ed8" strokeWidth="1"/>
      {/* Chip right */}
      <path d="M295 175 L295 235 L240 267 L240 207 Z"
        fill="#0c2d5a" stroke="#1d4ed8" strokeWidth="1"/>
      {/* Chip label */}
      <text x="240" y="208" textAnchor="middle" dominantBaseline="middle"
        fontSize="11" fontWeight="800" fill="#38bdf8"
        style={{ fontFamily: 'monospace', letterSpacing: '1px' }}>CSE</text>
      <text x="240" y="221" textAnchor="middle" dominantBaseline="middle"
        fontSize="7" fontWeight="600" fill="#7dd3fc" opacity="0.8"
        style={{ fontFamily: 'monospace' }}>GSTU</text>

      {/* ── Chip pins — left side ── */}
      {[0,1,2,3,4].map(i => (
        <g key={`pl-${i}`}>
          <line x1={185} y1={183+i*10} x2={165} y2={183+i*10}
            stroke="#22c55e" strokeWidth="1.5"/>
          <rect x={158} y={180+i*10} width="6" height="4"
            fill="#22c55e" opacity="0.7"/>
        </g>
      ))}
      {/* ── Chip pins — right side ── */}
      {[0,1,2,3,4].map(i => (
        <g key={`pr-${i}`}>
          <line x1={295} y1={183+i*10} x2={315} y2={183+i*10}
            stroke="#22c55e" strokeWidth="1.5"/>
          <rect x={316} y={180+i*10} width="6" height="4"
            fill="#22c55e" opacity="0.7"/>
        </g>
      ))}
      {/* ── Chip pins — top ── */}
      {[0,1,2,3,4].map(i => (
        <g key={`pt-${i}`}>
          <line x1={202+i*18} y1={160} x2={202+i*18} y2={143}
            stroke="#38bdf8" strokeWidth="1.5"/>
          <rect x={199+i*18} y={136} width="5" height="6"
            fill="#38bdf8" opacity="0.7"/>
        </g>
      ))}

      {/* ── Capacitors / components top-left of board ── */}
      <rect x="130" y="145" width="22" height="14" rx="2" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="0.8"/>
      <rect x="130" y="145" width="10" height="14" fill="#2563eb" opacity="0.4"/>
      <rect x="130" y="175" width="22" height="14" rx="2" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="0.8"/>
      <rect x="130" y="175" width="10" height="14" fill="#2563eb" opacity="0.4"/>

      {/* ── Small chip top-right ── */}
      <rect x="318" y="148" width="30" height="22" rx="3" fill="#0e3460" stroke="#22c55e" strokeWidth="1"/>
      <text x="333" y="161" textAnchor="middle" dominantBaseline="middle"
        fontSize="6" fill="#4ade80" style={{ fontFamily: 'monospace' }}>RAM</text>
      {[0,1,2].map(i => (
        <line key={`rp-${i}`} x1={318} y1={153+i*6} x2={312} y2={153+i*6}
          stroke="#22c55e" strokeWidth="1" opacity="0.7"/>
      ))}

      {/* ── Capacitors bottom-right ── */}
      <ellipse cx="336" cy="246" rx="10" ry="10" fill="#0a2550" stroke="#2563eb" strokeWidth="1"/>
      <ellipse cx="336" cy="246" rx="5" ry="5" fill="#1d4ed8" opacity="0.5"/>
      <ellipse cx="318" cy="258" rx="8" ry="8" fill="#0a2550" stroke="#22c55e" strokeWidth="1"/>
      <ellipse cx="318" cy="258" rx="4" ry="4" fill="#16a34a" opacity="0.5"/>

      {/* ── Pulsing glow dots ── */}
      {[[240,207],[185,205],[295,205],[240,143]].map(([cx,cy],i) => (
        <circle key={`gd-${i}`} cx={cx} cy={cy} r="4"
          fill="none" stroke="#22c55e" strokeWidth="1.5" opacity="0.5"
          style={{ animation: `about-pulse ${2.5+i*0.5}s ease-in-out infinite`, animationDelay: `${i*0.4}s` }}/>
      ))}

      {/* ── Floating circuit lines extending out ── */}
      <path d="M120 220 H60 V180 H30" stroke="#22c55e" strokeWidth="1" opacity="0.4" strokeDasharray="5,3"/>
      <circle cx="30" cy="180" r="3" fill="#22c55e" opacity="0.5"/>
      <path d="M360 200 H420 V160 H450" stroke="#38bdf8" strokeWidth="1" opacity="0.35" strokeDasharray="5,3"/>
      <circle cx="450" cy="160" r="3" fill="#38bdf8" opacity="0.5"/>
      <path d="M200 90 V50 H170 V25" stroke="#22c55e" strokeWidth="1" opacity="0.3" strokeDasharray="4,4"/>
      <path d="M280 90 V40 H310 V15" stroke="#38bdf8" strokeWidth="1" opacity="0.3" strokeDasharray="4,4"/>

      {/* ── Bottom green glow strip ── */}
      <ellipse cx="240" cy="340" rx="140" ry="22" fill="#16a34a" opacity="0.18" style={{ filter: 'blur(8px)' }}/>
    </svg>
  );
}

export default async function AboutSection() {
  const settings = await fetchSettings().catch(() => null);
  const s = settings as unknown as Record<string, string> | null;

  const intro   = s?.aboutIntro   || DEFAULT_INTRO;
  const vision  = s?.aboutVision  || DEFAULT_VISION;
  const mission = s?.aboutMission || DEFAULT_MISSION;

  return (
    <section
      aria-labelledby="about-heading"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #060f1e 0%, #0a1628 40%, #0d1f38 70%, #061810 100%)',
        padding: '4rem 0',
      }}
    >
      {/* ── Animated background layer ── */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">

        {/* Scan line sweep */}
        <div className="about-scanline"/>

        {/* Circuit traces SVG */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
          <path d="M0 120 H180 V200 H440 V140 H720 V200 H1000 V150 H1200"
            stroke="#22c55e" strokeWidth="1" fill="none" strokeDasharray="6,5" opacity="0.2"/>
          <path d="M0 350 H120 V300 H380 V370 H650 V300 H920 V340 H1200"
            stroke="#38bdf8" strokeWidth="1" fill="none" strokeDasharray="6,5" opacity="0.14"/>
          <path d="M180 0 V100 H320 V180 H260 V280"
            stroke="#22c55e" strokeWidth="0.8" fill="none" strokeDasharray="4,6" opacity="0.18"/>
          <path d="M850 0 V80 H990 V150 H930 V260"
            stroke="#38bdf8" strokeWidth="0.8" fill="none" strokeDasharray="4,6" opacity="0.14"/>
          {[[180,120],[440,200],[720,140],[320,180],[650,370],[850,80],[990,150]].map(([cx,cy],i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill="#22c55e" opacity="0.4"/>
          ))}
          {[[180,120],[440,200],[720,140],[650,370]].map(([cx,cy],i) => (
            <circle key={`p${i}`} cx={cx} cy={cy} r="7" fill="none" stroke="#22c55e"
              strokeWidth="1" opacity="0.3" className="about-node-pulse"/>
          ))}
        </svg>

        {/* Green radial glow — right side, behind illustration */}
        <div style={{
          position: 'absolute', right: '-80px', bottom: '-60px',
          width: '600px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.22) 0%, rgba(22,163,74,0.08) 45%, transparent 75%)',
          filter: 'blur(20px)',
        }}/>
        {/* Subtle blue glow — left */}
        <div style={{
          position: 'absolute', left: '-100px', top: '-50px',
          width: '500px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(56,189,248,0.10) 0%, transparent 70%)',
          filter: 'blur(24px)',
        }}/>

        {/* Floating binary */}
        {[
          { text:'01', x:'4%',  y:'18%', d:'0s',   dur:'18s' },
          { text:'10', x:'14%', y:'72%', d:'3s',   dur:'22s' },
          { text:'1',  x:'22%', y:'42%', d:'1s',   dur:'16s' },
          { text:'01', x:'70%', y:'12%', d:'2s',   dur:'20s' },
          { text:'0',  x:'82%', y:'58%', d:'4s',   dur:'14s' },
          { text:'10', x:'91%', y:'78%', d:'0.5s', dur:'19s' },
          { text:'1',  x:'44%', y:'88%', d:'2.5s', dur:'17s' },
          { text:'00', x:'57%', y:'28%', d:'1.5s', dur:'21s' },
        ].map((b, i) => (
          <span key={i} className="about-binary"
            style={{ left: b.x, top: b.y, animationDelay: b.d, animationDuration: b.dur, color: '#4ade80' }}>
            {b.text}
          </span>
        ))}

        {/* Programming symbols */}
        {[
          { sym:'{ }',   x:'7%',  y:'52%', d:'0s',   dur:'25s' },
          { sym:'</>',   x:'28%', y:'8%',  d:'4s',   dur:'28s' },
          { sym:'<>',    x:'60%', y:'68%', d:'2s',   dur:'22s' },
          { sym:'const', x:'76%', y:'22%', d:'6s',   dur:'30s' },
          { sym:'{ }',   x:'87%', y:'75%', d:'1s',   dur:'26s' },
        ].map((sym, i) => (
          <span key={i} className="about-symbol"
            style={{ left: sym.x, top: sym.y, animationDelay: sym.d, animationDuration: sym.dur, color: '#86efac' }}>
            {sym.sym}
          </span>
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="container-custom" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }}
          className="about-two-col">

          {/* ── LEFT: Text ── */}
          <div>
            {/* Label */}
            <p style={{
              fontFamily: 'var(--font-roboto-slab), Georgia, serif',
              fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: 'rgba(134,239,172,0.75)',
              borderLeft: '3px solid #22c55e', paddingLeft: 10, marginBottom: 20,
            }}>
              About the Department
            </p>

            {/* Headline */}
            <h2 id="about-heading" style={{
              fontFamily: 'var(--font-roboto-slab), Georgia, serif',
              fontSize: 'clamp(1.7rem, 3.5vw, 2.6rem)', fontWeight: 800,
              color: '#ffffff', lineHeight: 1.2, marginBottom: 20,
            }}>
              Empowering minds to shape the{' '}
              <span style={{ color: '#4ade80' }}>digital landscape</span>{' '}
              with innovation and{' '}
              <span style={{ color: '#38bdf8' }}>precision.</span>
            </h2>

            {/* Body text */}
            <p style={{
              fontFamily: 'var(--font-roboto-slab), Georgia, serif',
              fontSize: '0.9rem', lineHeight: 1.75, color: 'rgba(203,213,225,0.85)',
              marginBottom: 24,
            }}>
              {intro.split('\n\n')[0]}
            </p>

            {/* Vision + Mission quick tiles */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28 }}>
              {[
                { label: 'Vision', text: vision.split('.')[0] + '.', icon: '🎯', color: '#4ade80' },
                { label: 'Mission', text: mission.split('.')[0] + '.', icon: '🚀', color: '#38bdf8' },
              ].map(item => (
                <div key={item.label} style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10, padding: '12px 14px',
                }}>
                  <p style={{ fontSize: '0.68rem', fontWeight: 700, color: item.color,
                    textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 5,
                    fontFamily: 'var(--font-roboto-slab), Georgia, serif' }}>
                    {item.icon} {item.label}
                  </p>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(203,213,225,0.75)', lineHeight: 1.5,
                    fontFamily: 'var(--font-roboto-slab), Georgia, serif',
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                    overflow: 'hidden' }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/about"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'linear-gradient(135deg, #16a34a, #15803d)',
                  color: '#ffffff', fontWeight: 700, fontSize: '0.875rem',
                  padding: '10px 22px', borderRadius: 8, textDecoration: 'none',
                  boxShadow: '0 4px 15px rgba(22,163,74,0.4)',
                  fontFamily: 'var(--font-roboto-slab), Georgia, serif',
                  transition: 'opacity 0.2s',
                }}>
                Learn More
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
              <Link href="/faculty"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#e2e8f0', fontWeight: 600, fontSize: '0.875rem',
                  padding: '10px 22px', borderRadius: 8, textDecoration: 'none',
                  fontFamily: 'var(--font-roboto-slab), Georgia, serif',
                  transition: 'background 0.2s',
                }}>
                Meet Our Faculty
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Circuit board illustration ── */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            className="about-illus-col">
            {/* Green ambient glow behind */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at 55% 65%, rgba(34,197,94,0.18) 0%, transparent 68%)',
              borderRadius: '50%', filter: 'blur(16px)',
              pointerEvents: 'none',
            }} aria-hidden="true"/>
            <CircuitIllustration />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-two-col { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .about-illus-col { max-height: 260px; }
        }
      `}</style>
    </section>
  );
}
