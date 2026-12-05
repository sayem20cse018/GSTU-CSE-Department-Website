import type { Metadata } from 'next';
import Link from 'next/link';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { fetchFacultyList } from '@/lib/faculty/data';
import {
  isValidFacultyRecord, sortBySeniority, groupByDesignation,
  profileHref,
  type FacultyMember,
} from '@/lib/faculty/shared';

export const metadata: Metadata = {
  title: 'Faculty & Staff — GSTU CSE',
  description: 'Faculty members of the Department of Computer Science & Engineering, GSTU.',
};

/** Person silhouette SVG — no text/initials */
function PersonIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" style={{ width: 44, height: 44 }}>
      <circle cx="30" cy="20" r="12" fill="#cbd5e1"/>
      <path d="M6 54c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#cbd5e1"/>
    </svg>
  );
}

// ── Featured card: Dean / Chairman — horizontal layout ────────────────────────
function FeaturedCard({ member, roleLabel }: { member: FacultyMember; roleLabel: string }) {
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fl-featured">
      {/* Left: portrait photo */}
      <div className="fl-featured-photo">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy" />
        ) : (
          <div className="fl-reg-avatar">
            <PersonIcon />
          </div>
        )}
      </div>
      {/* Right: info */}
      <div className="fl-featured-info">
        <p className="fl-featured-name">{displayName}</p>
        <span className="fl-featured-badge">{roleLabel}</span>
        <p className="fl-featured-desig">{member.designation}</p>
        {showEmail && <p className="fl-featured-email">{member.email}</p>}
      </div>
    </Link>
  );
}

// ── Regular card: all other faculty — vertical layout ─────────────────────────
function RegularCard({ member }: { member: FacultyMember }) {
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fl-reg-card">
      <div className="fl-reg-photo">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy" />
        ) : (
          <div className="fl-reg-avatar">
            <PersonIcon />
          </div>
        )}
      </div>
      <div className="fl-reg-info">
        <p className="fl-reg-name">{displayName}</p>
        <p className="fl-reg-desig">{member.designation}</p>
        {showEmail && <p className="fl-reg-email">{member.email}</p>}
      </div>
    </Link>
  );
}

// ── Section heading — left aligned, green underline bar ───────────────────────
function SectionHeading({ label }: { label: string }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2 style={{
        fontSize: '1.1rem', fontWeight: 800, color: '#1e293b',
        margin: '0 0 6px',
        fontFamily: 'var(--font-inter), system-ui, sans-serif',
      }}>
        {label}
      </h2>
      <div style={{ width: 48, height: 3, background: '#006400', borderRadius: 2 }} />
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default async function ActiveFacultyPage() {
  const result = await fetchFacultyList(false);

  if (!result.ok) {
    return (
      <main className="bg-white min-h-screen pb-16">
        <div className="container-custom max-w-5xl pt-10">
          <FacultyLoadError title="Couldn't load faculty" message="The server is warming up. Please wait a moment and refresh the page." />
        </div>
      </main>
    );
  }

  const all = result.members;

  const deans = all.filter(m => isValidFacultyRecord(m) && m.staffType === 'dean' && m.isActive !== false);
  const shownIds = new Set(deans.map(m => m.id));

  const chairmen = all.filter(m =>
    isValidFacultyRecord(m) && m.staffType === 'chairman' && m.isActive !== false &&
    m.isCurrentChairman === true && m.leadershipRole !== 'former_chairman' && !shownIds.has(m.id),
  );
  chairmen.forEach(m => shownIds.add(m.id));

  const activeFaculty = sortBySeniority(
    all.filter(m =>
      isValidFacultyRecord(m) && m.staffType === 'faculty' &&
      m.employmentStatus !== 'on_leave' && m.isActive !== false && !shownIds.has(m.id),
    ),
  );

  const groups = groupByDesignation(activeFaculty);
  const leadership = [
    ...deans.map(m => ({ m, role: 'Dean' })),
    ...chairmen.map(m => ({ m, role: 'Head of Dept.' })),
  ];
  const hasAny = leadership.length + activeFaculty.length > 0;

  return (
    <main style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '4rem' }}>
      <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '2rem' }}>

        {!hasAny ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '6rem 0' }}>No active faculty members found.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

            {/* Dean + Chairman — FeaturedCard, 2 per row, centered, max-width 600px */}
            {leadership.length > 0 && (
              <section>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${Math.min(leadership.length, 2)}, minmax(0, 1fr))`,
                  gap: '1rem',
                  maxWidth: 600,
                }}>
                  {leadership.map(({ m, role }) => (
                    <FeaturedCard key={m.id} member={m} roleLabel={role} />
                  ))}
                </div>
              </section>
            )}

            {/* Regular faculty groups — 5-col desktop, 3-col tablet, 2-col mobile */}
            {groups.map(({ designation, members }) => (
              <section key={designation} id={designation.replace(/\s+/g, '-').toLowerCase()}>
                <SectionHeading label={designation} />
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.875rem',
                }}
                  className="faculty-grid"
                >
                  {members.map((m) => (
                    <RegularCard key={m.id} member={m} />
                  ))}
                </div>
              </section>
            ))}

          </div>
        )}
      </div>

      {/* Responsive grid breakpoints */}
      <style>{`
        .faculty-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        @media (min-width: 640px) {
          .faculty-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .faculty-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
          }
        }
      `}</style>
    </main>
  );
}
