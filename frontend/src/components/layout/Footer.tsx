import Link from 'next/link';
import { fetchSettings, SETTINGS_FALLBACK } from '@/lib/api/settings';

const RS = 'var(--font-roboto-slab), Georgia, serif';

const LINKS = {
  about:    [{ label: 'Vision & Mission', href: '/about/vision' }, { label: 'History', href: '/about/history' }, { label: 'About Department', href: '/about' }, { label: "Chairman's Message", href: '/about/chairman' }],
  academic: [{ label: 'BSc Program', href: '/academics/bsc' }, { label: 'MSc Program', href: '/academics/msc' }, { label: 'MPhil / PhD', href: '/academics/mphil' }, { label: 'Course Catalog', href: '/academics/courses' }, { label: 'Resources', href: '/academics/resources' }],
  research: [{ label: 'Research Areas', href: '/research' }, { label: 'Publications', href: '/research/publications' }, { label: 'Year Book', href: '/research/yearbook' }],
  student:  [{ label: 'Student Portal', href: '/student/login' }, { label: 'Scholarships', href: '/students/scholarships' }, { label: 'Internship', href: '/students/internship' }, { label: 'Clubs', href: '/clubs' }],
};

export default async function Footer() {
  const s = await fetchSettings().catch(() => SETTINGS_FALLBACK);

  return (
    <footer aria-label="Site footer" style={{ fontFamily: RS }}>

      {/* ── MAIN FOOTER ── */}
      <div style={{ background: '#1a2332', borderTop: '4px solid #006400' }}>
        <div className="container-custom" style={{ paddingTop: '3rem', paddingBottom: '2.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>

            {/* Dept info — logo + name + contact */}
            <div style={{ gridColumn: 'span 1' }}>
              {/* Logo — always from admin upload */}
              {s.deptLogo && (
                <div style={{ marginBottom: 12 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.deptLogo}
                    alt={s.deptShortName}
                    style={{ width: 56, height: 56, objectFit: 'contain' }}
                  />
                </div>
              )}
              <p style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.95rem', color: '#4ade80', marginBottom: 6, lineHeight: 1.3 }}>
                {s.deptShortName || 'Dept. of CSE'}
              </p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.75rem', color: '#94a3b8', marginBottom: 12, lineHeight: 1.5 }}>
                {s.universityName}
              </p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#64748b', marginBottom: 8, lineHeight: 1.6 }}>{s.address}</p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#94a3b8', marginBottom: 4 }}>
                📞 <a href={`tel:${s.phone}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{s.phone}</a>
              </p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#94a3b8' }}>
                ✉ <a href={`mailto:${s.email}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{s.email}</a>
              </p>
            </div>

            {/* About */}
            <div>
              <h3 style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.88rem', color: '#f1f5f9', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>About</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {LINKS.about.map(l => (
                  <li key={l.href}><Link href={l.href} style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'none' }}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Academics */}
            <div>
              <h3 style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.88rem', color: '#f1f5f9', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Academics</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {LINKS.academic.map(l => (
                  <li key={l.href}><Link href={l.href} style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'none' }}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Research */}
            <div>
              <h3 style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.88rem', color: '#f1f5f9', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Research</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {LINKS.research.map(l => (
                  <li key={l.href}><Link href={l.href} style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'none' }}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Students */}
            <div>
              <h3 style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.88rem', color: '#f1f5f9', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Students</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {LINKS.student.map(l => (
                  <li key={l.href}><Link href={l.href} style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'none' }}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright — centered, Facebook only */}
      <div style={{ background: '#111827', borderTop: '1px solid rgba(255,255,255,0.08)', padding: '14px 0' }}>
        <div className="container-custom" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          {s.facebookUrl && (
            <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: RS, fontSize: '0.72rem', color: '#64748b', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <svg style={{ width: 14, height: 14 }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </a>
          )}
          <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#64748b', margin: 0, textAlign: 'center' }}>
            &copy; {new Date().getFullYear()} {s.deptName}, {s.universityName}. All rights reserved.
          </p>
        </div>
      </div>

    </footer>
  );
}
