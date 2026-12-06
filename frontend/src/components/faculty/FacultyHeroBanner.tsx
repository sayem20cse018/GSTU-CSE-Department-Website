/**
 * Hero banner for faculty section pages — delegates to the shared SectionHero.
 */
import SectionHero from '@/components/academics/SectionHero';

export default function FacultyHeroBanner({
  title = 'Faculty & Staff',
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <SectionHero
      tag="GSTU · Department of CSE"
      title={title}
      description={subtitle ?? 'Department of Computer Science and Engineering, GSTU'}
      icon="👨‍🏫"
    />
  );
}
