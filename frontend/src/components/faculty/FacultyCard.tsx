/**
 * GSTU CSE — Faculty Profile Card
 * Pure Server Component — hover via CSS .fc-card in globals.css
 * Design: white card, portrait photo, name/desig/email, green corners, View Profile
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

      {/* Top-left green corner triangle */}
      <div aria-hidden="true" className="fc-corner-tl" />

      {/* Bottom-right green corner triangle */}
      <div aria-hidden="true" className="fc-corner-br" />

      {/* PHOTO */}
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

      {/* INFO — no icons */}
      <div className="fc-info">
        <p className="fc-name">{displayName}</p>
        <p className="fc-desig">
          {roleLabel ? `${roleLabel} · ${member.designation}` : member.designation}
        </p>
        {showEmail && (
          <p className="fc-email">{member.email}</p>
        )}
        <div className="fc-btn">View Profile</div>
      </div>

    </Link>
  );
}
