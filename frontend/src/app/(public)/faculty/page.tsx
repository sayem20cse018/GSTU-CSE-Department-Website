import type { Metadata } from 'next';
import Link from 'next/link';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { fetchFacultyList } from '@/lib/faculty/data';
import {
  isValidFacultyRecord, sortBySeniority, groupByDesignation,
  getInitials, profileHref, AVATAR_GRADIENTS,
  type FacultyMember,
} from '@/lib/faculty/shared';

export const metadata: Metadata = {
  title: 'Faculty & Staff — GSTU CSE',
  description: 'Faculty members of the Department of Computer Science & Engineering, GSTU.',
};

// ── LARGE card: Dean / Chairman ───────────────────────────────────────────────
function LargeCard({ member, roleLabel }: { member: FacultyMember; roleLabel?: string }) {
  const href        = profileHref(member);
  const initials    = getInitials(member.name);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fl-large-card">
      {/* Photo — landscape ratio */}
      <div style={{ position: 'relative', aspectRatio: '4/3', background: '#1e293b', overflow: 'hidden' }}>
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}/>
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e3a5f' }}>
            <span style={{ fontSize: '3rem', fontWeight: 900, color: '#fff' }}>{initials}</span>
          </div>
        )}
      </div>
      {/* Info */}
      <div style={{ padding: '12px 14px 14px', textAlign: 'center', borderTop: '2px solid #006400' }}>
        <p className="fl-name-lg">{displayName}</p>
        {roleLabel && <p className="fl-role" style={{ fontWeight: 600 }}>{roleLabel}</p>}
        <p className="fl-role">{member.designation}</p>
        {showEmail && <p className="fl-email">{member.email}</p>}
      </div>
    </Link>
  );
}

// ── SMALL card: regular faculty (circular photo) ──────────────────────────────
function SmallCard({ member, index }: { member: FacultyMember; index: number }) {
  const href        = profileHref(member);
  const initials    = getInitials(member.name);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fl-small-card">
      {/* Circular photo */}
      <div className="fl-circle">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy"/>
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length] }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff' }}>{initials}</span>
          </div>
        )}
      </div>
      {/* Info */}
      <div style={{ flex: 1, width: '100%' }}>
        <p className="fl-name-sm">{displayName}</p>
        <p className="fl-role">{member.designation}</p>
        {showEmail && <p className="fl-email">{member.email}</p>}
      </div>
    </Link>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────
function SectionHeading({ label }: { label: string }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1e293b', margin: '0 0 8px', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
        {label}
      </h2>
      <div style={{ width: 60, height: 3, background: '#006400', margin: '0 auto', borderRadius: 2 }}/>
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
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '6rem 0' }}>
            No active faculty members found.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

            {/* Dean + Chairman — large cards, 2 per row, centered */}
            {leadership.length > 0 && (
              <section>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${Math.min(leadership.length, 2)}, minmax(0, 280px))`,
                  gap: '1.5rem',
                  justifyContent: 'center',
                }}>
                  {leadership.map(({ m, role }) => (
                    <LargeCard key={m.id} member={m} roleLabel={role} />
                  ))}
                </div>
              </section>
            )}

            {/* Regular faculty — by designation, 5 per row */}
            {groups.map(({ designation, members }) => (
              <section key={designation} id={designation.replace(/\s+/g, '-').toLowerCase()}>
                <SectionHeading label={designation} />
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(148px, 1fr))',
                  gap: '1rem',
                }}>
                  {members.map((m, i) => (
                    <SmallCard key={m.id} member={m} index={i} />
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
