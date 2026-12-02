/**
 * GSTU CSE — Faculty Profile Card
 * Design matches reference image:
 *  - White card, rounded corners, subtle green border
 *  - Portrait photo (no overlay, nothing on face)
 *  - Bottom: Name (bold), Designation, Email — NO icons
 *  - Green corner accents (top-left, bottom-right)
 *  - "View Profile" button
 */
import Link from 'next/link';
import { getInitials, profileHref, AVATAR_GRADIENTS, type FacultyMember } from '@/lib/faculty/shared';

interface Props {
  member: FacultyMember;
  index: number;
  badge?: string;
  badgeColor?: string;
  roleLabel?: string;
}

export default function FacultyCard({ member, index, badge, badgeColor, roleLabel }: Props) {
  const initials    = getInitials(member.name);
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} style={{ display: 'block', textDecoration: 'none' }}>
      <article style={{
        background: '#fff',
        borderRadius: '12px',
        border: '1.5px solid #d1fae5',
        boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        position: 'relative',
      }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 10px rgba(0,0,0,0.07)';
        }}
      >

        {/* ── Top-left green corner accent ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, left: 0,
          width: 0, height: 0,
          borderStyle: 'solid',
          borderWidth: '28px 28px 0 0',
          borderColor: '#16a34a transparent transparent transparent',
          zIndex: 2,
        }} />

        {/* ── Bottom-right green corner accent ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: 0, right: 0,
          width: 0, height: 0,
          borderStyle: 'solid',
          borderWidth: '0 0 28px 28px',
          borderColor: 'transparent transparent #16a34a transparent',
          zIndex: 2,
        }} />

        {/* ── PHOTO ── */}
        <div style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '3 / 3.5',
          overflow: 'hidden',
          background: '#f1f5f9',
          flexShrink: 0,
        }}>
          {member.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.photo}
              alt={member.name}
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'center top',
                display: 'block',
              }}
              loading="lazy"
            />
          ) : (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length],
            }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', userSelect: 'none' }}>
                {initials}
              </span>
            </div>
          )}

          {/* Optional status badge */}
          {badge && (
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '3px 0', textAlign: 'center',
              fontSize: '8px', fontWeight: 900, color: '#fff',
              letterSpacing: '.08em', textTransform: 'uppercase',
              background: (badgeColor ?? '#d97706') + 'ee',
            }}>{badge}</div>
          )}
        </div>

        {/* ── INFO — no icons, clean ── */}
        <div style={{
          padding: '10px 12px 12px',
          borderTop: '2px solid #dcfce7',
          display: 'flex', flexDirection: 'column',
          gap: 3, flex: 1,
        }}>

          {/* Name — bold, one line */}
          <p style={{
            fontSize: '0.78rem',
            fontWeight: 800,
            color: '#14532d',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            lineHeight: 1.3,
            margin: 0,
          }}>
            {displayName}
          </p>

          {/* Designation */}
          <p style={{
            fontSize: '0.70rem',
            fontWeight: 500,
            color: '#16a34a',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            lineHeight: 1.3,
            margin: 0,
          }}>
            {roleLabel ? `${roleLabel} · ${member.designation}` : member.designation}
          </p>

          {/* Email — one line, no icon */}
          {showEmail && (
            <p style={{
              fontSize: '0.63rem',
              color: '#6b7280',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              lineHeight: 1.3,
              margin: 0,
            }}>
              {member.email}
            </p>
          )}

          {/* View Profile button */}
          <div style={{
            marginTop: 'auto',
            paddingTop: '8px',
          }}>
            <span style={{
              display: 'block',
              textAlign: 'center',
              padding: '5px 0',
              borderRadius: '6px',
              fontSize: '0.68rem',
              fontWeight: 700,
              color: '#fff',
              background: 'linear-gradient(135deg, #15803d, #16a34a)',
              letterSpacing: '0.02em',
            }}>
              View Profile
            </span>
          </div>
        </div>

      </article>
    </Link>
  );
}
