import type { Metadata } from 'next';
import Link from 'next/link';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { fetchFacultyList } from '@/lib/faculty/data';
import {
  isValidFacultyRecord, sortBySeniority, groupByDesignation,
  getInitials, profileHref,
  type FacultyMember,
} from '@/lib/faculty/shared';

export const metadata: Metadata = {
  title: 'Faculty & Staff — GSTU CSE',
  description: 'Faculty members of the Department of Computer Science & Engineering, GSTU.',
};

/** Person silhouette SVG for no-photo */
function PersonIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 56, height: 56 }}>
      <circle cx="40" cy="28" r="16" fill="#94a3b8"/>
      <path d="M8 72c0-17.673 14.327-32 32-32s32 14.327 32 32" fill="#94a3b8"/>
    </svg>
  );
}

// ── LARGE card: Dean / Chairman ───────────────────────────────────────────────
function LargeCard({ member, roleLabel }: { member: FacultyMember; roleLabel?: string }) {
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fl-large-card">
      {/* Photo — fixed height, full cover */}
      <div style={{ position: 'relative', height: 220, background: '#f1f5f9', overflow: 'hidden' }}>
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}/>
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e2e8f0' }}>
            <PersonIcon />
          </div>
        )}
      </div>
      {/* Info */}
      <div style={{ padding: '10px 12px 12px', textAlign: 'center', borderTop: '2px solid #006400' }}>
        <p className="fl-name-lg">{displayName}</p>
        {roleLabel && <p className="fl-role" style={{ fontWeight: 600 }}>{roleLabel}</p>}
        <p className="fl-role">{member.designation}</p>
        {showEmail && <p className="fl-email">{member.email}</p>}
      </div>
    </Link>
  );
}

// ── SMALL card: regular faculty ───────────────────────────────────────────────
function SmallCard({ member }: { member: FacultyMember }) {
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fl-small-card">
      <div className="fl-circle">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy"/>
        ) : (
          <div className="fl-circle-avatar"><PersonIcon /></div>
        )}
      </div>
      <div style={{ width: '100%' }}>
        <p className="fl-name-sm">{displayName}</p>
        <p className="fl-role">{member.designation}</p>
        {showEmail && <p className="fl-email">{member.email}</p>}
      </div>
    </Link>
  );
}

// ── Section heading — LEFT aligned ────────────────────────────────────────────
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
      <div style={{ width: 48, height: 3, background: '#006400', borderRadius: 2 }}/>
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

            {/* Dean + Chairman — large cards, centered, max 2 per row */}
            {leadership.length > 0 && (
              <section>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${Math.min(leadership.length, 2)}, minmax(0, 260px))`,
                  gap: '1.25rem',
                  justifyContent: 'center',
                }}>
                  {leadership.map(({ m, role }) => (
                    <LargeCard key={m.id} member={m} roleLabel={role} />
                  ))}
                </div>
              </section>
            )}

            {/* Regular faculty — 5 per row fixed */}
            {groups.map(({ designation, members }) => (
              <section key={designation} id={designation.replace(/\s+/g, '-').toLowerCase()}>
                <SectionHeading label={designation} />
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: '0.875rem',
                }}>
                  {members.map((m) => (
                    <SmallCard key={m.id} member={m} />
                  ))}
                </div>
              </section>
            ))}

          </div>
        )}
      </div>
    </main>
  );
}
