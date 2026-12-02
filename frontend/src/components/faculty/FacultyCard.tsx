/**
 * GSTU CSE — Faculty Profile Card
 * Exact reference image:
 *  - Thick dark green outer border (#006400), rounded 24px
 *  - Green swirl/leaf shape at top-left corner
 *  - Green swirl/leaf shape at bottom-right corner (mirror)
 *  - Photo: rounded inner frame with thin green ring, face clean
 *  - Bottom: Name bold dark green (centered), Designation, Email, View Profile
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

/** Top-left green swirl — matches reference image corner decoration */
function SwirlTopLeft() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 110"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        top: -2,
        left: -2,
        width: 110,
        height: 110,
        zIndex: 5,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {/* Outer large leaf */}
      <path
        d="M0 0 Q0 60 55 110 Q20 80 0 0Z"
        fill="#22c55e"
        opacity="0.85"
      />
      {/* Inner smaller leaf */}
      <path
        d="M0 0 Q0 38 38 76 Q14 50 0 0Z"
        fill="#16a34a"
        opacity="0.9"
      />
      {/* Bright highlight */}
      <path
        d="M0 0 Q0 20 20 40 Q8 24 0 0Z"
        fill="#4ade80"
        opacity="0.7"
      />
    </svg>
  );
}

/** Bottom-right green swirl — mirror of top-left */
function SwirlBottomRight({ cardH }: { cardH?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 110"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        bottom: -2,
        right: -2,
        width: 110,
        height: 110,
        zIndex: 5,
        pointerEvents: 'none',
        overflow: 'visible',
        transform: 'rotate(180deg)',
      }}
    >
      <path d="M0 0 Q0 60 55 110 Q20 80 0 0Z" fill="#22c55e" opacity="0.85"/>
      <path d="M0 0 Q0 38 38 76 Q14 50 0 0Z" fill="#16a34a" opacity="0.9"/>
      <path d="M0 0 Q0 20 20 40 Q8 24 0 0Z" fill="#4ade80" opacity="0.7"/>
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

      {/* Corner swirl decorations */}
      <SwirlTopLeft />
      <SwirlBottomRight />

      {/* Photo — inner frame with thin green ring, face clean */}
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

      {/* Info — centered */}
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
