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

      {/* â”€â”€ MAIN FOOTER â”€â”€ */}
      <div style={{ background: '#1a2332', borderTop: '4px solid #006400' }}>
        <div className="container-custom" style={{ paddingTop: '3rem', paddingBottom: '2.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>

            {/* Dept info */}
            <div style={{ gridColumn: 'span 1' }}>
              <p style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.95rem', color: '#4ade80', marginBottom: 6, lineHeight: 1.3 }}>
                {s.deptShortName || 'Dept. of CSE'}
              </p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.75rem', color: '#94a3b8', marginBottom: 12, lineHeight: 1.5 }}>
                {s.universityName}
              </p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#64748b', marginBottom: 8, lineHeight: 1.6 }}>{s.address}</p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#94a3b8', marginBottom: 4 }}>
                ðŸ“ž <a href={`tel:${s.phone}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{s.phone}</a>
              </p>
              <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#94a3b8' }}>
                âœ‰ <a href={`mailto:${s.email}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{s.email}</a>
              </p>
            </div>

            {/* About */}
            <div>
              <h3 style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.88rem', color: '#f1f5f9', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>About</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {LINKS.about.map(l => (
                  <li key={l.href}><Link href={l.href} style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>{l.label}</Link></li>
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

      {/* Copyright */}
      <div style={{ background: '#111827', borderTop: '1px solid rgba(255,255,255,0.08)', padding: '12px 0' }}>
        <div className="container-custom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#64748b', margin: 0 }}>
            &copy; {new Date().getFullYear()} {s.deptName}, {s.universityName}. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            {[{ label: 'Facebook', href: s.facebookUrl }, { label: 'LinkedIn', href: s.linkedinUrl }].filter(x => x.href).map(x => (
              <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.72rem', color: '#64748b', textDecoration: 'none' }}
               
               >
                {x.label}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}

