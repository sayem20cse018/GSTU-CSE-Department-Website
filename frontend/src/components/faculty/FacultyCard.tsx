/**
 * GSTU CSE — Faculty Profile Card
 * Exact reference image (latest):
 *  - Thick dark-green outer border #006400, rounded 20px
 *  - Left side: 3 green parallelogram shapes with white gaps
 *  - Right side: exact mirror
 *  - Photo: single thin green separator line at bottom only, clean face
 *  - Bottom: Name bold dark-green (centered), Designation, Email+icon, View Profile full-width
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

/**
 * Left side decoration — 3 parallelogram blocks with white gaps between them.
 * Positioned to overlap the left border of the card.
 */
function DecoLeft() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        left: -6,
        top: '10%',
        width: 28,
        height: '65%',
        zIndex: 10,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {/* Top block — largest */}
      <polygon points="0,0 28,8 28,72 0,64" fill="#006400"/>
      {/* Gap: 10px */}
      {/* Middle block */}
      <polygon points="0,82 28,88 28,130 0,124" fill="#006400"/>
      {/* Gap: 8px */}
      {/* Bottom block — smallest */}
      <polygon points="0,138 28,143 28,170 0,165" fill="#006400" opacity="0.75"/>
    </svg>
  );
}

/** Right side — exact mirror of left */
function DecoRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        right: -6,
        top: '10%',
        width: 28,
        height: '65%',
        zIndex: 10,
        pointerEvents: 'none',
        overflow: 'visible',
        transform: 'scaleX(-1)',
      }}
    >
      <polygon points="0,0 28,8 28,72 0,64" fill="#006400"/>
      <polygon points="0,82 28,88 28,130 0,124" fill="#006400"/>
      <polygon points="0,138 28,143 28,170 0,165" fill="#006400" opacity="0.75"/>
    </svg>
  );
}

export default function FacultyCard({ member, index, badge, badgeColor, roleLabel }: Props) {
  const initials    = getInitials(member.name);
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    <Link href={href} className="fc-card" aria-label={`View profile of ${member.name}`}>

      {/* Side decorations */}
      <DecoLeft />
      <DecoRight />

      {/* Photo — clean, single green separator at bottom */}
      <div className="fc-photo">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt={member.name}
            className="fc-photo__img"
            loading="lazy"
          />
        ) : (
          <div
            className="fc-photo__avatar"
            style={{ background: AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length] }}
          >
            <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', userSelect: 'none' }}>
              {initials}
            </span>
          </div>
        )}
        {badge && (
          <div className="fc-badge" style={{ background: (badgeColor ?? '#d97706') + 'ee' }}>
            {badge}
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="fc-info">
        {/* Name */}
        <p className="fc-name">{displayName}</p>

        {/* Designation + roleLabel */}
        <p className="fc-desig">
          {roleLabel ? `${roleLabel} · ${member.designation}` : member.designation}
        </p>

        {/* Email with envelope icon */}
        {showEmail && (
          <div className="fc-email">
            {/* envelope icon */}
            <svg width="12" height="10" viewBox="0 0 24 20" fill="none" stroke="#006400" strokeWidth="2" style={{ flexShrink: 0 }}>
              <rect x="1" y="1" width="22" height="18" rx="3" ry="3"/>
              <polyline points="1,1 12,13 23,1"/>
            </svg>
            <span>{member.email}</span>
          </div>
        )}

        {/* View Profile — full width */}
        <div className="fc-btn">View Profile</div>
      </div>

    </Link>
  );
}
