import type { Metadata } from 'next';
import Link from 'next/link';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { fetchFacultyList } from '@/lib/faculty/data';
import {
  profileHref, sortBySeniority,
  isValidFacultyRecord, type FacultyMember,
} from '@/lib/faculty/shared';

export const maxDuration = 25;
export const metadata: Metadata = { title: 'Officers & Staff — GSTU CSE' };

/** Person silhouette SVG — no text/initials */
function PersonIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" style={{ width: 44, height: 44 }}>
      <circle cx="30" cy="20" r="12" fill="#cbd5e1"/>
      <path d="M6 54c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#cbd5e1"/>
    </svg>
  );
}

// ── Regular card — same design as faculty page ─────────────────────────────────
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

function SectionHeading({ label, count }: { label: string; count: number }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2 style={{
        fontSize: '1.1rem', fontWeight: 800, color: '#1e293b',
        margin: '0 0 6px',
        fontFamily: 'var(--font-inter), system-ui, sans-serif',
      }}>
        {label}
        <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#94a3b8', marginLeft: 8 }}>
          ({count})
        </span>
      </h2>
      <div style={{ width: 48, height: 3, background: '#006400', borderRadius: 2 }} />
    </div>
  );
}

export default async function OfficerStaffPage() {
  const result = await fetchFacultyList(false);

  if (!result.ok) {
    return (
      <main className="bg-white min-h-screen pt-28 pb-16">
        <div className="container-custom max-w-7xl">
          <FacultyLoadError title="Couldn't load staff records" />
        </div>
      </main>
    );
  }

  const officers = sortBySeniority(
    result.members.filter(m => isValidFacultyRecord(m) && m.staffType === 'officer' && m.isActive !== false),
  );
  const staff = sortBySeniority(
    result.members.filter(m => isValidFacultyRecord(m) && m.staffType === 'staff' && m.isActive !== false),
  );

  return (
    <main style={{ background: '#f8fafc', minHeight: '100vh', paddingTop: '7rem', paddingBottom: '4rem' }}>
      <div className="container-custom" style={{ maxWidth: 1280 }}>

        {officers.length === 0 && staff.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '6rem 0' }}>No staff or officer records found.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>

            {officers.length > 0 && (
              <section>
                <SectionHeading label="Officers" count={officers.length} />
                <div style={{ display: 'grid', gap: '0.875rem' }} className="staff-grid">
                  {officers.map((m) => <RegularCard key={m.id} member={m} />)}
                </div>
              </section>
            )}

            {staff.length > 0 && (
              <section>
                <SectionHeading label="Staff" count={staff.length} />
                <div style={{ display: 'grid', gap: '0.875rem' }} className="staff-grid">
                  {staff.map((m) => <RegularCard key={m.id} member={m} />)}
                </div>
              </section>
            )}

          </div>
        )}
      </div>

      {/* Responsive grid breakpoints */}
      <style>{`
        .staff-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        @media (min-width: 640px) {
          .staff-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .staff-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
          }
        }
      `}</style>
    </main>
  );
}
