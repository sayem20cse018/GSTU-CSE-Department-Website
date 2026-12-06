import type { Metadata } from 'next';
import FacultyLoadError from '@/components/faculty/FacultyLoadError';
import { fetchFacultyList } from '@/lib/faculty/data';
import { isValidFacultyRecord, sortBySeniority, groupByDesignation } from '@/lib/faculty/shared';
import FacultyClientPage from './FacultyClientPage';

export const metadata: Metadata = {
  title: 'Faculty & Staff — GSTU CSE',
  description: 'Faculty members of the Department of Computer Science & Engineering, GSTU.',
};

export default async function FacultyPage() {
  const result = await fetchFacultyList(false);
  if (!result.ok) {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: '3rem' }}>
        <div className="container-custom" style={{ maxWidth: 1100, paddingTop: '1.5rem' }}>
          <FacultyLoadError title="Couldn't load faculty" message="Server is warming up. Please refresh." />
        </div>
      </main>
    );
  }

  const all = result.members;
  const deans = all.filter(m => isValidFacultyRecord(m) && m.staffType === 'dean' && m.isActive !== false);
  const shownIds = new Set(deans.map(m => m.id));
  const chairmen = all.filter(m =>
    isValidFacultyRecord(m) && m.staffType === 'chairman' && m.isActive !== false &&
    m.isCurrentChairman === true && m.leadershipRole !== 'former_chairman' && !shownIds.has(m.id),
  );
  chairmen.forEach(m => shownIds.add(m.id));
  const activeFaculty = sortBySeniority(
    all.filter(m => isValidFacultyRecord(m) && m.staffType === 'faculty' && m.employmentStatus !== 'on_leave' && m.isActive !== false && !shownIds.has(m.id)),
  );
  const groups = groupByDesignation(activeFaculty);
  const leadership = [...deans.map(m => ({ m, role: 'Dean' })), ...chairmen.map(m => ({ m, role: 'Head of Dept.' }))];

  return <FacultyClientPage leadership={leadership} groups={groups} />;
}
