import type { Metadata } from 'next';
import Link from 'next/link';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import FacultyHeroBanner from '@/components/faculty/FacultyHeroBanner';
import { fetchFacultyList } from '@/lib/faculty/data';
import { isValidFacultyRecord, sortBySeniority, groupByDesignation, profileHref, type FacultyMember } from '@/lib/faculty/shared';

export const maxDuration = 25;
export const metadata: Metadata = { title: 'Faculty on Leave — GSTU CSE' };

function PersonIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" style={{ width: 44, height: 44 }}>
      <circle cx="30" cy="20" r="12" fill="#94a3b8"/>
      <path d="M6 54c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#94a3b8"/>
    </svg>
  );
}

function CircleCard({ member }: { member: FacultyMember }) {
  const href = profileHref(member);
  const name = `${member.title ? member.title + ' ' : ''}${member.name}`;
  const showEmail = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  return (
    <Link href={href} className="fl-circ">
      <div className="fl-circ-img">
        {member.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={member.photo} alt={member.name} loading="lazy"/>
          : <div className="fl-circ-avatar"><PersonIcon /></div>
        }
      </div>
      <span className="fl-circ-badge">On Leave</span>
      <p className="fl-circ-name">{name}</p>
      <p className="fl-circ-desig">{member.designation}</p>
      {showEmail && <p className="fl-circ-email">{member.email}</p>}
      <span className="fl-circ-view">View Profile</span>
    </Link>
  );
}

export default async function FacultyOnLeavePage() {
  const result = await fetchFacultyList(false);
  if (!result.ok) {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
        <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '1.5rem' }}>
          <FacultyLoadError title="Couldn't load faculty records" />
        </div>
      </main>
    );
  }

  const members = sortBySeniority(
    result.members.filter(m =>
      isValidFacultyRecord(m) && m.staffType === 'faculty' && m.employmentStatus === 'on_leave',
    ),
  );
  const groups = groupByDesignation(members);

  return (
    <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
      <FacultyHeroBanner title="Faculty on Leave" subtitle="Faculty members currently on study or other leave" />
      <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '1.5rem' }}>
        {members.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '6rem 0' }}>
            No faculty members are currently on leave.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {groups.map(({ designation, members: list }) => (
              <section key={designation} id={designation.replace(/\s+/g, '-').toLowerCase()}>
                <div style={{ marginBottom: 16 }}>
                  <h2 className="fl-heading">{designation}</h2>
                </div>
                <div className="faculty-bracu-grid">
                  {list.map(m => <CircleCard key={m.id} member={m} />)}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
      <style>{`
        .faculty-bracu-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; align-items: start; }
        @media (min-width: 640px) { .faculty-bracu-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (min-width: 1024px) { .faculty-bracu-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
      `}</style>
    </main>
  );
}
