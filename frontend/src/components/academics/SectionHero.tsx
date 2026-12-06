import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

interface Breadcrumb { label: string; href?: string }
interface SectionHeroProps {
  tag?: string;
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
  className?: string;
  /** Icon/emoji shown as large accent (optional) */
  icon?: string;
}

/**
 * Shared dark-navy CSE hero banner used on every public section page.
 * Circuit pattern + animated binary digits + green glow — same visual
 * language as the Faculty & Staff banner.
 */
export default function SectionHero({
  tag,
  title,
  description,
  breadcrumbs,
  className,
  icon,
}: SectionHeroProps) {
  const RS = 'var(--font-roboto-slab), Georgia, serif';

  // Deterministic binary/symbol positions — derived from title length so
  // each page has a slightly different scatter without randomness (SSR safe).
  const seed = title.length;
  const bits = ['01','10','1','001','110','0','11','010'].map((t, i) => ({
    text: t,
    x: `${5 + ((seed * (i + 3)) % 85)}%`,
    y: `${10 + ((seed * (i + 7)) % 75)}%`,
    dur: `${14 + (i * 2.3).toFixed(1)}s`,
    del: `${(i * 1.1).toFixed(1)}s`,
  }));
  const syms = ['{ }', '</>', '<>', 'fn()', 'const', '&&'].map((s, i) => ({
    sym: s,
    x: `${8 + ((seed * (i + 5)) % 80)}%`,
    y: `${15 + ((seed * (i + 9)) % 68)}%`,
    dur: `${22 + (i * 2.5).toFixed(1)}s`,
    del: `${(i * 1.8).toFixed(1)}s`,
  }));

  return (
    <div
      className={cn('page-hero-banner', className)}
      role="banner"
      aria-label={title}
    >
      {/* ── Background decorations ── */}
      <div className="page-hero-bg" aria-hidden="true">
        {/* Circuit trace SVG */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          viewBox="0 0 1200 220" preserveAspectRatio="xMidYMid slice">
          <path d="M0 60 H150 V110 H400 V70 H700 V110 H950 V80 H1200"
            stroke="#22c55e" strokeWidth="1" fill="none" strokeDasharray="6,5" opacity="0.22"/>
          <path d="M0 160 H100 V130 H350 V170 H650 V130 H900 V150 H1200"
            stroke="#38bdf8" strokeWidth="1" fill="none" strokeDasharray="6,5" opacity="0.16"/>
          <path d="M180 0 V55 H320 V95 H280 V220"
            stroke="#22c55e" strokeWidth="0.8" fill="none" strokeDasharray="4,6" opacity="0.18"/>
          <path d="M850 0 V45 H990 V90 H940 V220"
            stroke="#38bdf8" strokeWidth="0.8" fill="none" strokeDasharray="4,6" opacity="0.15"/>
          {/* nodes */}
          {[[150,60],[400,110],[700,70],[950,80],[350,170],[650,130],[320,95]].map(([cx,cy],i) => (
            <circle key={i} cx={cx} cy={cy} r="3" fill="#22c55e" opacity="0.45"/>
          ))}
          {[[150,60],[400,110],[700,70],[350,170]].map(([cx,cy],i) => (
            <circle key={`p${i}`} cx={cx} cy={cy} r="6" fill="none" stroke="#22c55e"
              strokeWidth="1" opacity="0.28" className="about-node-pulse"/>
          ))}
        </svg>

        {/* Green glow — right */}
        <div style={{
          position: 'absolute', right: '-60px', bottom: '-40px',
          width: '500px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(34,197,94,0.20) 0%, rgba(22,163,74,0.06) 50%, transparent 75%)',
          filter: 'blur(18px)',
        }}/>
        {/* Blue glow — left */}
        <div style={{
          position: 'absolute', left: '-80px', top: '-30px',
          width: '400px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(56,189,248,0.10) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}/>
        {/* Scan line */}
        <div className="about-scanline"/>

        {/* Binary digits */}
        {bits.map((b, i) => (
          <span key={i} className="about-binary"
            style={{ left: b.x, top: b.y, animationDuration: b.dur, animationDelay: b.del, color: '#4ade80' }}>
            {b.text}
          </span>
        ))}
        {/* Symbols */}
        {syms.map((s, i) => (
          <span key={i} className="about-symbol"
            style={{ left: s.x, top: s.y, animationDuration: s.dur, animationDelay: s.del, color: '#86efac' }}>
            {s.sym}
          </span>
        ))}
      </div>

      {/* ── Content ── */}
      <div className="container-custom" style={{ position: 'relative', zIndex: 1 }}>

        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" style={{ marginBottom: 14 }}>
            <ol style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6,
              listStyle: 'none', margin: 0, padding: 0 }}>
              {breadcrumbs.map((crumb, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {i > 0 && <span style={{ color: 'rgba(134,239,172,0.3)', fontSize: '0.8rem' }} aria-hidden="true">/</span>}
                  {crumb.href
                    ? <Link href={crumb.href}
                        style={{ fontFamily: RS, fontSize: '0.75rem', color: 'rgba(134,239,172,0.65)',
                          textDecoration: 'none', transition: 'color 0.2s' }}>
                        {crumb.label}
                      </Link>
                    : <span style={{ fontFamily: RS, fontSize: '0.75rem',
                        color: 'rgba(134,239,172,0.9)' }}>{crumb.label}</span>
                  }
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Tag label */}
        {tag && (
          <p style={{ fontFamily: RS, fontSize: '0.68rem', fontWeight: 700,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(134,239,172,0.75)', marginBottom: 12,
            borderLeft: '3px solid #22c55e', paddingLeft: 10 }}>
            {tag}
          </p>
        )}

        {/* Title row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {icon && (
            <span style={{ fontSize: 'clamp(2.5rem, 6vw, 3.8rem)', lineHeight: 1,
              filter: 'drop-shadow(0 0 12px rgba(34,197,94,0.5))' }}
              aria-hidden="true">{icon}</span>
          )}
          <h1 style={{
            fontFamily: RS, fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            color: '#ffffff', margin: 0, lineHeight: 1.15,
            letterSpacing: '-0.01em',
            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
          }}>
            {title}
          </h1>
        </div>

        {description && (
          <p style={{
            fontFamily: RS, fontWeight: 400, fontSize: '1rem',
            color: 'rgba(203,213,225,0.85)', margin: '14px 0 0',
            lineHeight: 1.65, maxWidth: 680,
          }}>
            {description}
          </p>
        )}

        {/* Bottom accent line */}
        <div style={{
          marginTop: 28, height: 2, width: 80, borderRadius: 2,
          background: 'linear-gradient(90deg, #22c55e, #38bdf8)',
        }} aria-hidden="true"/>
      </div>
    </div>
  );
}
