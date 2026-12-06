'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { type FacultyMember, profileHref } from '@/lib/faculty/shared';

const RS = 'var(--font-roboto-slab), Georgia, serif';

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
      <div style={{ position: 'relative', width: '100%', paddingTop: '100%', background: '#111827', overflow: 'hidden', borderRadius: '8px 8px 0 0' }}>
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photo} alt={member.name} loading="lazy"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}/>
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e293b' }}>
            <PersonIcon size={72}/>
          </div>
        )}
      </div>
      <div style={{ padding: '12px 14px 14px', textAlign: 'center', borderTop: '2px solid #006400' }}>
        <p style={{ fontFamily: RS, fontWeight: 700, fontSize: '1.1rem', color: '#111827', margin: '0 0 3px', lineHeight: 1.3, wordBreak: 'break-word' }}>{name}</p>
        <p style={{ fontFamily: RS, fontWeight: 600, fontSize: '0.9rem', color: '#0d6efd', margin: '0 0 2px' }}>{roleLabel}</p>
        <p style={{ fontFamily: RS, fontWeight: 500, fontSize: '0.85rem', color: '#374151', margin: '0 0 2px' }}>{member.designation}</p>
        {showEmail && <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.78rem', color: '#6b7280', margin: 0, wordBreak: 'break-all' }}>{member.email}</p>}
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
      <p style={{ fontFamily: RS, fontWeight: 700, fontSize: '0.80rem', color: '#1a1a1a', margin: '0 0 2px', lineHeight: 1.35, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', width: '100%', textAlign: 'center' }}>{name}</p>
      <p style={{ fontFamily: RS, fontWeight: 500, fontSize: '0.72rem', color: '#374151', margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', textAlign: 'center' }}>{member.designation}</p>
      {showEmail && <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.65rem', color: '#6b7280', margin: '0 0 8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', textAlign: 'center' }}>{member.email}</p>}
      <span className="fl-circ-view" style={{ fontFamily: RS, fontWeight: 600 }}>View Profile</span>
    </Link>
  );
}

function SectionHead({ label }: { label: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ fontFamily: RS, fontWeight: 700, fontSize: '1.1rem', color: '#1a1a1a', margin: '0 0 4px', display: 'block', paddingBottom: 6, borderBottom: '3px solid #006400' }}>
        {label}
      </h2>
    </div>
  );
}

interface PageProps {
  leadership: { m: FacultyMember; role: string }[];
  groups: { designation: string; members: FacultyMember[] }[];
}

export default function FacultyClientPage({ leadership, groups }: PageProps) {
  const [query, setQuery] = useState('');
  const q = query.toLowerCase().trim();

  const filteredLeadership = useMemo(() =>
    q ? leadership.filter(({ m }) => m.name.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q)) : leadership,
  [leadership, q]);

  const filteredGroups = useMemo(() =>
    groups.map(g => ({ ...g, members: q ? g.members.filter(m => m.name.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q) || (m.email ?? '').toLowerCase().includes(q)) : g.members }))
      .filter(g => g.members.length > 0),
  [groups, q]);

  return (
    <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>

      {/* Hero banner */}
      <div style={{ background: 'linear-gradient(135deg,#f0f4f8 0%,#e8f0e9 50%,#f0f4f8 100%)', borderBottom: '1px solid #e2e8f0', padding: '28px 0 24px', position: 'relative', overflow: 'hidden' }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }} aria-hidden="true">
          <defs><pattern id="fp-dot" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#006400"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#fp-dot)"/>
        </svg>
        <div className="container-custom" style={{ maxWidth: 1100, position: 'relative', textAlign: 'center' }}>
          <h1 style={{ fontFamily: RS, fontWeight: 700, fontSize: 'clamp(1.8rem,5vw,2.8rem)', color: '#111827', margin: '0 0 6px', letterSpacing: '-0.02em' }}>Faculty &amp; Staff</h1>
          <p style={{ fontFamily: RS, fontWeight: 400, fontSize: '0.95rem', color: '#4b5563', margin: 0 }}>Department of Computer Science and Engineering, GSTU</p>
        </div>
      </div>

      {/* Search */}
      <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 480 }}>
            <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#9ca3af', pointerEvents: 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input type="text" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search faculty by name, designation or email..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 10, paddingBottom: 10, border: '1.5px solid #d1d5db', borderRadius: 8, fontSize: '0.88rem', fontFamily: RS, background: '#fff', color: '#111827', outline: 'none', boxSizing: 'border-box', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* Dean + Chairman */}
          {filteredLeadership.length > 0 && (
            <section>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(filteredLeadership.length, 2)}, minmax(0, 300px))`, gap: '1.25rem', justifyContent: 'center' }}>
                {filteredLeadership.map(({ m, role }) => <FeaturedCard key={m.id} member={m} roleLabel={role}/>)}
              </div>
            </section>
          )}

          {/* Faculty groups */}
          {filteredGroups.map(({ designation, members }) => (
            <section key={designation} id={designation.replace(/\s+/g, '-').toLowerCase()}>
              <SectionHead label={`${designation}s`} />
              <div className="faculty-bracu-grid">
                {members.map(m => <CircleCard key={m.id} member={m}/>)}
              </div>
            </section>
          ))}

          {q && filteredLeadership.length === 0 && filteredGroups.length === 0 && (
            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '3rem 0', fontFamily: RS }}>No faculty found for &ldquo;{query}&rdquo;</p>
          )}
        </div>
      </div>

      <style>{`
        .faculty-bracu-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap:.75rem; align-items:start; }
        @media(min-width:640px){.faculty-bracu-grid{grid-template-columns:repeat(3,minmax(0,1fr));}}
        @media(min-width:1024px){.faculty-bracu-grid{grid-template-columns:repeat(5,minmax(0,1fr));}}
      `}</style>
    </main>
  );
}
