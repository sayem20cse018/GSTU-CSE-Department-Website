/**
 * GSTU CSE — Faculty Profile Card
 * Exact reference image:
 *  - White card, thick green rounded border
 *  - LEFT: green parallelogram shapes overlap the left border edge
 *  - RIGHT: same shapes, mirrored, overlap the right border edge
 *  - Photo: clean portrait, nothing on face
 *  - Bottom white area: Name bold, Designation, Email, View Profile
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
    <Link href={href} className="fc-card" aria-label={`View profile of ${member.name}`}>

      {/* ══ LEFT side green shapes — overlap the border ══ */}
      <svg
        aria-hidden="true"
        viewBox="0 0 44 160"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          left: -6,
          top: '50%',
          transform: 'translateY(-55%)',
          width: 44,
          height: '62%',
          zIndex: 10,
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        {/* Big parallelogram top */}
        <polygon points="0,0 44,18 44,82 0,64" fill="#16a34a"/>
        {/* Small arrow/chevron bottom */}
        <polygon points="0,90 44,104 44,135 0,121" fill="#16a34a" opacity="0.85"/>
        {/* Small accent */}
        <polygon points="0,140 44,150 44,160 0,155" fill="#16a34a" opacity="0.5"/>
      </svg>

      {/* ══ RIGHT side green shapes — mirror ══ */}
      <svg
        aria-hidden="true"
        viewBox="0 0 44 160"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          right: -6,
          top: '50%',
          transform: 'translateY(-55%) scaleX(-1)',
          width: 44,
          height: '62%',
          zIndex: 10,
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        {/* Big parallelogram top */}
        <polygon points="0,0 44,18 44,82 0,64" fill="#16a34a"/>
        {/* Small arrow/chevron bottom */}
        <polygon points="0,90 44,104 44,135 0,121" fill="#16a34a" opacity="0.85"/>
        {/* Small accent */}
        <polygon points="0,140 44,150 44,160 0,155" fill="#16a34a" opacity="0.5"/>
      </svg>

      {/* ══ PHOTO ══ */}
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

      {/* ══ INFO ══ */}
      <div className="fc-info">
        <p className="fc-name">{displayName}</p>
        <p className="fc-desig">
          {roleLabel ? `${roleLabel} · ${member.designation}` : member.designation}
        </p>
        {showEmail && <p className="fc-email">{member.email}</p>}
        <div className="fc-btn">View Profile</div>
      </div>

    </Link>
  );
}
