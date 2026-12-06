/**
 * Shared hero banner for all Faculty pages (Faculty & Staff, On Leave, Officers & Staff).
 * Dark CSE-themed background with circuit pattern and binary digits.
 */
export default function FacultyHeroBanner({ title = 'Faculty & Staff', subtitle }: { title?: string; subtitle?: string }) {
  const RS = 'var(--font-roboto-slab), Georgia, serif';
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 40%,#0f4a20 100%)', padding: '32px 0 28px' }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }} aria-hidden="true">
        <defs>
          <pattern id="fhb-circuit" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M10 10 H50 V50 H10 Z" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="10" cy="10" r="2" fill="white"/>
            <circle cx="50" cy="10" r="2" fill="white"/>
            <circle cx="10" cy="50" r="2" fill="white"/>
            <circle cx="50" cy="50" r="2" fill="white"/>
            <line x1="30" y1="0" x2="30" y2="10" stroke="white" strokeWidth="0.5"/>
            <line x1="0" y1="30" x2="10" y2="30" stroke="white" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fhb-circuit)"/>
      </svg>
      <div className="container-custom" style={{ maxWidth: 1100, position: 'relative', textAlign: 'center' }}>
        <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.75rem', color: 'rgba(134,239,172,0.8)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 8 }}>
          GSTU · Department of CSE
        </p>
        <h1 style={{ fontFamily: RS, fontWeight: 700, fontSize: 'clamp(1.8rem,5vw,2.8rem)', color: '#ffffff', margin: '0 0 8px' }}>
          {title}
        </h1>
        <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.9rem', color: 'rgba(203,213,225,0.9)', margin: 0 }}>
          {subtitle ?? 'Department of Computer Science and Engineering, GSTU'}
        </p>
      </div>
    </div>
  );
}
