import Link from 'next/link';
import { fetchFacultyList } from '@/lib/faculty/data';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import {
  isValidFacultyRecord, sortBySeniority, profileHref,
  type FacultyMember,
} from '@/lib/faculty/shared';

/** Person silhouette for no-photo */
function PersonIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: 48, height: 48 }}>
      <circle cx="40" cy="28" r="16" fill="#94a3b8"/>
      <path d="M8 72c0-17.673 14.327-32 32-32s32 14.327 32 32" fill="#94a3b8"/>
    </svg>
  );
}

function PreviewCard({ member }: { member: FacultyMember }) {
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

export default async function FacultyPreview() {
  const result = await fetchFacultyList(3600);

  const preview = result.ok
    ? sortBySeniority(
        result.members.filter(f =>
          isValidFacultyRecord(f) &&
          f.staffType === 'faculty' &&
          f.employmentStatus !== 'on_leave' &&
          f.isActive !== false,
        ),
      ).slice(0, 5)
    : [];

  return (
    <section className="section-py bg-white">
      <div className="container-custom">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-wide whitespace-nowrap"
            style={{ color: '#006400', fontFamily: 'var(--font-inter)' }}>
            Faculty Members
          </h2>
          <div className="flex-1 h-[2px]" style={{ background: '#006400' }} aria-hidden="true"/>
        </div>

        {!result.ok ? (
          <FacultyLoadError compact title="Couldn't load faculty"
            message="We had trouble reaching the server. Please try again in a moment." />
        ) : preview.length === 0 ? (
          <p className="text-center text-slate-400 py-8">Faculty profiles will appear here once added.</p>
        ) : (
          <>
            {/* 5 cards per row — same style as faculty page */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '0.875rem',
            }}>
              {preview.map(member => (
                <PreviewCard key={member.id} member={member} />
              ))}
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
    </section>
  );
}
