import Link from 'next/link';
import { fetchFacultyList } from '@/lib/faculty/data';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { isValidFacultyRecord, sortBySeniority, profileHref, type FacultyMember } from '@/lib/faculty/shared';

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
      <p className="fl-circ-name">{name}</p>
      <p className="fl-circ-desig">{member.designation}</p>
      {showEmail && <p className="fl-circ-email">{member.email}</p>}
      <span className="fl-circ-view">View Profile</span>
    </Link>
  );
}

export default async function FacultyPreview() {
  const result = await fetchFacultyList(3600);

  // Get chairman first, then top faculty up to 5 total
  const chairman = result.ok
    ? result.members.find(f =>
        isValidFacultyRecord(f) && f.staffType === 'chairman' &&
        f.isCurrentChairman === true && f.isActive !== false,
      )
    : undefined;

  const facultyList = result.ok
    ? sortBySeniority(
        result.members.filter(f =>
          isValidFacultyRecord(f) && f.staffType === 'faculty' &&
          f.employmentStatus !== 'on_leave' && f.isActive !== false,
        ),
      )
    : [];

  // Build preview: chairman first, then fill up to 5
  const preview: FacultyMember[] = [];
  if (chairman) preview.push(chairman);
  for (const f of facultyList) {
    if (preview.length >= 5) break;
    if (!preview.find(p => p.id === f.id)) preview.push(f);
  }

  return (
    <section className="section-py bg-white">
      <div className="container-custom">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-wide whitespace-nowrap"
            style={{ color: '#006400', fontFamily: 'var(--font-inter)' }}>
            Faculty Members
          </h2>
          <div className="flex-1 h-[2px]" style={{ background: '#006400' }} aria-hidden="true"/>
        </div>

        {!result.ok ? (
          <FacultyLoadError compact title="Couldn't load faculty" message="Please try again in a moment." />
        ) : preview.length === 0 ? (
          <p className="text-center text-slate-400 py-8">Faculty profiles will appear here once added.</p>
        ) : (
          <>
            <div className="faculty-bracu-grid">
              {preview.map(m => <CircleCard key={m.id} member={m} />)}
            </div>
            <div className="mt-10 flex justify-center">
              <Link href="/faculty"
                className="inline-flex items-center gap-2 px-7 py-2.5 rounded-lg text-sm font-bold text-white transition hover:opacity-90"
                style={{ background: '#006400' }}>
                View All Faculty Members →
              </Link>
            </div>
          </>
        )}
      </div>
      <style>{`
        .faculty-bracu-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; align-items: start; }
        @media (min-width: 640px) { .faculty-bracu-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (min-width: 1024px) { .faculty-bracu-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
      `}</style>
    </section>
  );
}
