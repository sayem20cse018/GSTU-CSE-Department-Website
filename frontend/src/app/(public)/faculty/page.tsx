import type { Metadata } from 'next';
import Link from 'next/link';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { fetchFacultyList } from '@/lib/faculty/data';
import {
  isValidFacultyRecord, sortBySeniority, groupByDesignation,
  profileHref, type FacultyMember,
} from '@/lib/faculty/shared';

export const metadata: Metadata = {
  title: 'Faculty & Staff — GSTU CSE',
  description: 'Faculty members of the Department of Computer Science & Engineering, GSTU.',
};

function PersonIcon({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" style={{ width: size, height: size }}>
      <circle cx="30" cy="20" r="12" fill="#94a3b8"/>
      <path d="M6 54c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#94a3b8"/>
    </svg>
  );
}

function FeaturedCard({ member, roleLabel }: { member: FacultyMember; roleLabel: string }) {
  const href = profileHref(member);
  const name = `${member.title ? member.title + ' ' : ''}${member.name}`;
  const showEmail = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  return (
    <Link href={href} className="fl-feat">
      <div className="fl-feat-photo">
        {member.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={member.photo} alt={member.name} loading="lazy"/>
          : <div className="fl-feat-avatar"><PersonIcon size={64}/></div>
        }
      </div>
      <div className="fl-feat-info">
        <p className="fl-feat-name">{name}</p>
        <p className="fl-feat-role">{roleLabel}</p>
        <p className="fl-feat-desig">{member.designation}</p>
        {showEmail && <p className="fl-feat-email">{member.email}</p>}
      </div>
    </Link>
  );
}

function CircleCard({ member, badge }: { member: FacultyMember; badge?: string }) {
  const href = profileHref(member);
  const name = `${member.title ? member.title + ' ' : ''}${member.name}`;
  const showEmail = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  return (
    <Link href={href} className="fl-circ">
      <div className="fl-circ-img">
        {member.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={member.photo} alt={member.name} loading="lazy"/>
          : <div className="fl-circ-avatar"><PersonIcon size={44}/></div>
        }
      </div>
      {badge && <span className="fl-circ-badge">{badge}</span>}
      <p className="fl-circ-name">{name}</p>
      <p className="fl-circ-desig">{member.designation}</p>
      {showEmail && <p className="fl-circ-email">{member.email}</p>}
      <span className="fl-circ-view">View Profile</span>
    </Link>
  );
}

function SectionHead({ label }: { label: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 className="fl-heading">{label}</h2>
    </div>
  );
}

export default async function FacultyPage() {
  const result = await fetchFacultyList(false);
  if (!result.ok) {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
        <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '1.5rem' }}>
          <FacultyLoadError title="Couldn't load faculty" message="Server is warming up. Please refresh." />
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

  return (
    <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
      <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* Dean + Chairman — featured, 2 per row centered */}
          {leadership.length > 0 && (
            <section>
              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${Math.min(leadership.length, 2)}, minmax(0, 300px))`,
                gap: '1rem',
                justifyContent: 'center',
              }}>
                {leadership.map(({ m, role }) => (
                  <FeaturedCard key={m.id} member={m} roleLabel={role} />
                ))}
              </div>
            </section>
          )}

          {/* Faculty groups — 5 per row */}
          {groups.map(({ designation, members }) => (
            <section key={designation} id={designation.replace(/\s+/g, '-').toLowerCase()}>
              <SectionHead label={`${designation}s`} />
              <div className="faculty-bracu-grid">
                {members.map(m => <CircleCard key={m.id} member={m} />)}
              </div>
            </section>
          ))}

        </div>
      </div>

      <style>{`
        .faculty-bracu-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
          align-items: start;
        }
        @media (min-width: 640px) {
          .faculty-bracu-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (min-width: 1024px) {
          .faculty-bracu-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
        }
      `}</style>
    </main>
  );
}
