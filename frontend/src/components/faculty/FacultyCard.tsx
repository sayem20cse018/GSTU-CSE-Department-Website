/**
 * GSTU CSE — Faculty Profile Card
 * Exact reference image recreation:
 *  - Double green border (outer thick + inner thin via box-shadow)
 *  - Left & Right: green parallelogram ribbon decorations overlapping border
 *  - Portrait photo top 72–75%, object-fit cover
 *  - Bottom: Name bold, Designation, Email — left aligned, no icons, no lines
 *  - View Profile green button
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

/** Left side decoration — two parallelogram ribbons with a white gap */
function DecoLeft() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 180"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        left: -8,
        top: '15%',
        width: 24,
        height: '55%',
        zIndex: 10,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {/* Top ribbon — large parallelogram */}
      <polygon points="0,0 24,10 24,100 0,90" fill="#008A24"/>
      {/* White gap — 8px */}
      {/* Bottom ribbon — smaller parallelogram */}
      <polygon points="0,108 24,116 24,160 0,152" fill="#008A24" opacity="0.80"/>
    </svg>
  );
}

/** Right side decoration — exact mirror of left */
function DecoRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 180"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        right: -8,
        top: '15%',
        width: 24,
        height: '55%',
        zIndex: 10,
        pointerEvents: 'none',
        overflow: 'visible',
        transform: 'scaleX(-1)',
      }}
    >
      {/* Top ribbon */}
      <polygon points="0,0 24,10 24,100 0,90" fill="#008A24"/>
      {/* Bottom ribbon */}
      <polygon points="0,108 24,116 24,160 0,152" fill="#008A24" opacity="0.80"/>
    </svg>
  );
}

export default function FacultyCard({ member, index, badge, badgeColor, roleLabel }: Props) {
  const initials    = getInitials(member.name);
  const href        = profileHref(member);
  const showEmail   = !!(member.email?.includes('@') && !/^faculty-\d+@/i.test(member.email ?? ''));
  const displayName = `${member.title ? member.title + ' ' : ''}${member.name}`;

  return (
    /* Extra padding wrapper so side decorations don't get clipped by grid */
    <div style={{ padding: '0 10px' }}>
      <Link href={href} className="fc-card" aria-label={`View profile of ${member.name}`}>

        {/* Side decorations */}
        <DecoLeft />
        <DecoRight />

        {/* Photo */}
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

        {/* Info */}
        <div className="fc-info">
          <p className="fc-name">{displayName}</p>
          <p className="fc-desig">
            {roleLabel ? `${roleLabel} · ${member.designation}` : member.designation}
          </p>
          {showEmail && <p className="fc-email">{member.email}</p>}
          <div className="fc-btn">View Profile</div>
        </div>

      </Link>
    </div>
  );
}
