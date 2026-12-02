/**
 * GSTU CSE — Faculty Profile Card
 * Exact reference image recreation:
 *  - Thick green rounded border (4px)
 *  - Left side: 2 green parallelogram chevrons
 *  - Right side: 2 green parallelogram chevrons (mirror)
 *  - Photo: full portrait, completely clean
 *  - Bottom white: Name bold, Designation, Email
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

      {/* PHOTO area */}
      <div className="fc-photo">

        {/* ── LEFT side chevrons ── */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 120"
          style={{
            position: 'absolute', left: 0, top: '50%',
            transform: 'translateY(-50%)',
            width: 36, height: '55%',
            zIndex: 3, pointerEvents: 'none',
          }}
        >
          {/* Big chevron */}
          <polygon points="36,0 10,30 36,60" fill="#16a34a" opacity="1"/>
          {/* Small chevron below */}
          <polygon points="36,65 16,88 36,110" fill="#16a34a" opacity="0.7"/>
        </svg>

        {/* ── RIGHT side chevrons ── */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 120"
          style={{
            position: 'absolute', right: 0, top: '50%',
            transform: 'translateY(-50%) scaleX(-1)',
            width: 36, height: '55%',
            zIndex: 3, pointerEvents: 'none',
          }}
        >
          {/* Big chevron */}
          <polygon points="36,0 10,30 36,60" fill="#16a34a" opacity="1"/>
          {/* Small chevron below */}
          <polygon points="36,65 16,88 36,110" fill="#16a34a" opacity="0.7"/>
        </svg>

        {/* PHOTO — z:1, face completely clean */}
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

      {/* INFO bottom */}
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
