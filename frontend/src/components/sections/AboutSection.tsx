import Link from 'next/link';
import { SITE } from '@/constants';
import { fetchSettings } from '@/lib/api/settings';
import AboutTabs from './AboutTabs';

/* ── Tab definitions ── */
const TABS = [
  {
    id: 'intro', label: 'Introduction',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    id: 'vision', label: 'Vision',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
      </svg>
    ),
  },
  {
    id: 'mission', label: 'Mission',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
      </svg>
    ),
  },
];

const DEFAULT_INTRO   = `The Department of Computer Science and Engineering at ${SITE.university} was established in ${SITE.founded} with a vision to provide quality technical education in a rapidly evolving field. Since inception, the department has grown into a vibrant academic community with dedicated faculty, modern laboratories, and a commitment to research and innovation.\n\nWe offer comprehensive programs at the BSc, MSc, and PhD levels, designed to equip students with the theoretical foundation and practical skills necessary for success in both industry and academia.`;
const DEFAULT_VISION  = `To be a leading center of excellence in Computer Science and Engineering education and research in Bangladesh, recognized for producing graduates who make significant contributions to technology, society, and the global knowledge economy.\n\nWe aspire to foster an inclusive, innovative, and intellectually vibrant environment where students, faculty, and researchers collaborate to solve real-world problems and advance the frontiers of computing.`;
const DEFAULT_MISSION = `Our mission is to provide rigorous, high-quality education in computer science and engineering that prepares students for lifelong learning and professional success. We are committed to:\n\n• Delivering a curriculum that balances theory with practice and stays current with industry needs\n• Conducting impactful research that contributes to national development and global knowledge\n• Fostering ethical, collaborative, and innovative thinking in every graduate\n• Creating an inclusive environment that welcomes students from all backgrounds`;

/** Right-side isometric CPU / circuit-board illustration with green shadow glow */
function RightIllustration() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Large ambient green glow — the "shadow" */}
      <div style={{
        position: 'absolute',
        width: '85%', height: '70%',
        background: 'radial-gradient(ellipse at 50% 60%, rgba(34,197,94,0.30) 0%, rgba(22,163,74,0.14) 40%, transparent 72%)',
        filter: 'blur(28px)',
        borderRadius: '50%',
        bottom: '5%', left: '8%',
        pointerEvents: 'none',
      }} aria-hidden="true"/>
      {/* Secondary cyan glow top-right */}
      <div style={{
        position: 'absolute',
        width: '50%', height: '45%',
        background: 'radial-gradient(ellipse at 60% 40%, rgba(56,189,248,0.18) 0%, transparent 70%)',
        filter: 'blur(22px)',
        top: '5%', right: '5%',
        pointerEvents: 'none',
      }} aria-hidden="true"/>

      {/* SVG illustration */}
      <svg viewBox="0 0 460 400" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', maxWidth: 440, height: 'auto', position: 'relative', zIndex: 1 }}
        aria-hidden="true">

        {/* ── Grid dots background ── */}
        <defs>
          <pattern id="about-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#22c55e" opacity="0.18"/>
          </pattern>
          <radialGradient id="about-glow-g" cx="50%" cy="58%" r="52%">
            <stop offset="0%"   stopColor="#22c55e" stopOpacity="0.22"/>
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="460" height="400" fill="url(#about-dots)" opacity="0.6"/>
        <ellipse cx="230" cy="230" rx="195" ry="160" fill="url(#about-glow-g)"/>

        {/* ── PCB base board — isometric hexagon ── */}
        <path d="M115 170 L230 100 L345 170 L345 300 L230 370 L115 300 Z"
          fill="#0d1f38" stroke="#1e4a8a" strokeWidth="1.2"/>
        {/* left face */}
        <path d="M115 170 L115 300 L230 370 L230 240 Z"
          fill="#091628" stroke="#1e4a8a" strokeWidth="0.8"/>
        {/* right face */}
        <path d="M345 170 L345 300 L230 370 L230 240 Z"
          fill="#0b1c30" stroke="#1e4a8a" strokeWidth="0.8"/>

        {/* ── Circuit traces on PCB top ── */}
        {[135,150,165,178].map((y,i) => (
          <line key={`ht${i}`} x1={155+i*9} y1={y} x2={305-i*9} y2={y}
            stroke="#22c55e" strokeWidth="0.9" opacity="0.3" strokeDasharray="4,3"/>
        ))}
        {[158,183,208,233,258,283,308].map((x,i) => (
          <line key={`vt${i}`} x1={x} y1={130} x2={x} y2={280}
            stroke="#38bdf8" strokeWidth="0.6" opacity="0.18" strokeDasharray="3,4"/>
        ))}
        {[[158,150],[208,165],[258,150],[308,165],[330,185],[183,178],[283,178]].map(([x,y],i) => (
          <circle key={`nd${i}`} cx={x} cy={y} r="2.5" fill="#22c55e" opacity="0.55"/>
        ))}

        {/* ── Main CPU chip ── */}
        <path d="M178 188 L230 158 L282 188 L282 248 L230 278 L178 248 Z"
          fill="#0e3460" stroke="#2563eb" strokeWidth="1.5"/>
        <path d="M178 188 L178 248 L230 278 L230 218 Z"
          fill="#0a2550" stroke="#1d4ed8" strokeWidth="0.8"/>
        <path d="M282 188 L282 248 L230 278 L230 218 Z"
          fill="#0c2d5a" stroke="#1d4ed8" strokeWidth="0.8"/>
        {/* chip label */}
        <text x="230" y="216" textAnchor="middle" dominantBaseline="middle"
          fontSize="13" fontWeight="800" fill="#38bdf8"
          style={{ fontFamily: 'monospace', letterSpacing: '1px' }}>CSE</text>
        <text x="230" y="232" textAnchor="middle" dominantBaseline="middle"
          fontSize="8" fontWeight="600" fill="#7dd3fc" opacity="0.85"
          style={{ fontFamily: 'monospace' }}>GSTU</text>

        {/* ── Chip pins left ── */}
        {[0,1,2,3,4].map(i => (
          <g key={`pl${i}`}>
            <line x1={178} y1={196+i*10} x2={158} y2={196+i*10} stroke="#22c55e" strokeWidth="1.5"/>
            <rect x={151} y={193+i*10} width="6" height="4" fill="#22c55e" opacity="0.7"/>
          </g>
        ))}
        {/* ── Chip pins right ── */}
        {[0,1,2,3,4].map(i => (
          <g key={`pr${i}`}>
            <line x1={282} y1={196+i*10} x2={302} y2={196+i*10} stroke="#22c55e" strokeWidth="1.5"/>
            <rect x={303} y={193+i*10} width="6" height="4" fill="#22c55e" opacity="0.7"/>
          </g>
        ))}
        {/* ── Chip pins top ── */}
        {[0,1,2,3,4].map(i => (
          <g key={`pt${i}`}>
            <line x1={195+i*18} y1={172} x2={195+i*18} y2={158} stroke="#38bdf8" strokeWidth="1.5"/>
            <rect x={192+i*18} y={151} width="5" height="6" fill="#38bdf8" opacity="0.7"/>
          </g>
        ))}

        {/* ── RAM chip top-right ── */}
        <rect x="306" y="155" width="32" height="24" rx="3"
          fill="#0e3460" stroke="#22c55e" strokeWidth="1"/>
        <text x="322" y="169" textAnchor="middle" dominantBaseline="middle"
          fontSize="7" fill="#4ade80" style={{ fontFamily: 'monospace' }}>RAM</text>
        {[0,1,2].map(i => (
          <line key={`rp${i}`} x1={306} y1={161+i*6} x2={300} y2={161+i*6}
            stroke="#22c55e" strokeWidth="1" opacity="0.65"/>
        ))}

        {/* ── Capacitors top-left ── */}
        <rect x="122" y="152" width="24" height="15" rx="2" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="0.8"/>
        <rect x="122" y="152" width="11" height="15" fill="#2563eb" opacity="0.4"/>
        <rect x="122" y="174" width="24" height="15" rx="2" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="0.8"/>
        <rect x="122" y="174" width="11" height="15" fill="#2563eb" opacity="0.4"/>

        {/* ── Capacitors bottom-right ── */}
        <ellipse cx="318" cy="258" rx="11" ry="11" fill="#0a2550" stroke="#2563eb" strokeWidth="1"/>
        <ellipse cx="318" cy="258" rx="5.5" ry="5.5" fill="#1d4ed8" opacity="0.5"/>
        <ellipse cx="300" cy="272" rx="9" ry="9" fill="#0a2550" stroke="#22c55e" strokeWidth="1"/>
        <ellipse cx="300" cy="272" rx="4.5" ry="4.5" fill="#16a34a" opacity="0.5"/>

        {/* ── Pulsing ring nodes ── */}
        {([[230,218],[178,218],[282,218],[230,158]] as [number,number][]).map(([cx,cy],i) => (
          <circle key={`gd${i}`} cx={cx} cy={cy} r="5"
            fill="none" stroke="#22c55e" strokeWidth="1.5" opacity="0.45"
            style={{ animation: `about-pulse ${2.5+i*0.5}s ease-in-out infinite`, animationDelay: `${i*0.4}s` }}/>
        ))}

        {/* ── Extending circuit lines ── */}
        <path d="M115 230 H58 V190 H32" stroke="#22c55e" strokeWidth="1" opacity="0.4" strokeDasharray="5,3"/>
        <circle cx="32" cy="190" r="3" fill="#22c55e" opacity="0.5"/>
        <path d="M345 210 H410 V170 H440" stroke="#38bdf8" strokeWidth="1" opacity="0.35" strokeDasharray="5,3"/>
        <circle cx="440" cy="170" r="3" fill="#38bdf8" opacity="0.5"/>
        <path d="M195 100 V62 H168 V38" stroke="#22c55e" strokeWidth="1" opacity="0.3" strokeDasharray="4,4"/>
        <path d="M268 100 V50 H296 V26" stroke="#38bdf8" strokeWidth="1" opacity="0.3" strokeDasharray="4,4"/>

        {/* ── Bottom green glow strip ── */}
        <ellipse cx="230" cy="358" rx="145" ry="20" fill="#16a34a" opacity="0.22"
          style={{ filter: 'blur(10px)' }}/>

        {/* ── Floating code tags ── */}
        <text x="62" y="130" fontSize="11" fill="#4ade80" opacity="0.55"
          style={{ fontFamily: 'monospace' }}>&lt;/&gt;</text>
        <text x="370" y="310" fontSize="11" fill="#38bdf8" opacity="0.5"
          style={{ fontFamily: 'monospace' }}>{ }</text>
        <text x="150" y="345" fontSize="10" fill="#4ade80" opacity="0.45"
          style={{ fontFamily: 'monospace' }}>01</text>
        <text x="310" y="110" fontSize="10" fill="#38bdf8" opacity="0.45"
          style={{ fontFamily: 'monospace' }}>10</text>
      </svg>
    </div>
  );
}

export default async function AboutSection() {
  const settings = await fetchSettings().catch(() => null);
  const s = settings as unknown as Record<string, string> | null;

  const tabsWithContent = TABS.map(t => ({
    ...t,
    content:
      t.id === 'intro'   ? (s?.aboutIntro   || DEFAULT_INTRO)   :
      t.id === 'vision'  ? (s?.aboutVision  || DEFAULT_VISION)  :
      t.id === 'mission' ? (s?.aboutMission || DEFAULT_MISSION) : '',
  }));

  return (
    <section aria-labelledby="about-heading" className="about-section-dark">

      {/* ══ Animated background ══ */}
      <div className="about-bg-layer" aria-hidden="true">
        <div className="about-scanline"/>
        <svg className="about-circuit-bg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
          <path d="M0 150 H200 V250 H500 V180 H800 V250 H1200"
            stroke="#22c55e" strokeWidth="1.5" fill="none" strokeDasharray="6,4" opacity="0.18"/>
          <path d="M0 400 H150 V350 H400 V420 H700 V350 H1000 V380 H1200"
            stroke="#38bdf8" strokeWidth="1.2" fill="none" strokeDasharray="6,4" opacity="0.12"/>
          <path d="M200 0 V120 H350 V200 H280 V300" stroke="#22c55e" strokeWidth="1" fill="none" strokeDasharray="4,6" opacity="0.14"/>
          <path d="M900 0 V80 H1050 V160 H980 V280" stroke="#38bdf8" strokeWidth="1" fill="none" strokeDasharray="4,6" opacity="0.11"/>
          {[[200,150],[500,250],[800,180],[150,400],[700,350],[350,120],[900,80]].map(([cx,cy],i) => (
            <circle key={i} cx={cx} cy={cy} r="4" fill="#22c55e" opacity="0.4"/>
          ))}
          {[[200,150],[500,250],[800,180],[150,400],[700,350]].map(([cx,cy],i) => (
            <circle key={`p${i}`} cx={cx} cy={cy} r="8" fill="none" stroke="#22c55e"
              strokeWidth="1.2" opacity="0.25" className="about-node-pulse"/>
          ))}
        </svg>

        {/* Floating binary */}
        {[
          { text:'01', x:'5%',  y:'20%', d:'0s',   dur:'18s' },
          { text:'10', x:'15%', y:'70%', d:'3s',   dur:'22s' },
          { text:'1',  x:'25%', y:'40%', d:'1s',   dur:'16s' },
          { text:'01', x:'72%', y:'15%', d:'2s',   dur:'20s' },
          { text:'0',  x:'85%', y:'55%', d:'4s',   dur:'14s' },
          { text:'10', x:'92%', y:'80%', d:'0.5s', dur:'19s' },
          { text:'1',  x:'45%', y:'85%', d:'2.5s', dur:'17s' },
          { text:'00', x:'58%', y:'30%', d:'1.5s', dur:'21s' },
        ].map((b, i) => (
          <span key={i} className="about-binary"
            style={{ left: b.x, top: b.y, animationDelay: b.d, animationDuration: b.dur, color: '#4ade80' }}>
            {b.text}
          </span>
        ))}
        {[
          { sym:'{ }',   x:'8%',  y:'50%', d:'0s',   dur:'25s' },
          { sym:'</>',   x:'30%', y:'10%', d:'4s',   dur:'28s' },
          { sym:'<>',    x:'62%', y:'65%', d:'2s',   dur:'22s' },
          { sym:'const', x:'78%', y:'25%', d:'6s',   dur:'30s' },
          { sym:'{ }',   x:'88%', y:'72%', d:'1s',   dur:'26s' },
          { sym:'</>',   x:'48%', y:'92%', d:'3.5s', dur:'24s' },
        ].map((sym, i) => (
          <span key={i} className="about-symbol"
            style={{ left: sym.x, top: sym.y, animationDelay: sym.d, animationDuration: sym.dur, color: '#86efac' }}>
            {sym.sym}
          </span>
        ))}
      </div>

      {/* ══ Main content ══ */}
      <div className="container-custom about-content-layer">

        {/* Heading row */}
        <div className="about-heading-row">
          <h2 id="about-heading" className="about-section-title">
            About the Department
          </h2>
          <div className="about-heading-line" aria-hidden="true"/>
        </div>

        {/* Two-column grid */}
        <div className="about-grid">

          {/* ── LEFT: clean text — tabs + buttons ── */}
          <div className="about-left">
            <AboutTabs tabs={tabsWithContent} dark/>
            <div className="about-cta-row">
              <Link href="/about" className="about-btn-primary">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
              <Link href="/faculty" className="about-btn-secondary">
                Meet Our Faculty
              </Link>
            </div>
          </div>

          {/* ── RIGHT: circuit board illustration + green shadow ── */}
          <div className="about-right-illus">
            <RightIllustration/>
          </div>

        </div>
      </div>
    </section>
  );
}
