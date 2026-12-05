import Link from 'next/link';
import { fetchFacultyList } from '@/lib/faculty/data';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import {
  isValidFacultyRecord, sortBySeniority, profileHref,
  type FacultyMember,
} from '@/lib/faculty/shared';

/** Person silhouette SVG — no text/initials */
function PersonIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" style={{ width: 44, height: 44 }}>
      <circle cx="30" cy="20" r="12" fill="#cbd5e1"/>
      <path d="M6 54c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#cbd5e1"/>
    </svg>
  );
}

// ── Regular card — matches faculty page design ─────────────────────────────────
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
            {/* 5-col grid — matches faculty page */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: '0.875rem',
            }}>
              {preview.map(member => (
                <RegularCard key={member.id} member={member} />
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
