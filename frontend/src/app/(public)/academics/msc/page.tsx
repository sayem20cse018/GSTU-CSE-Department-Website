import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';
import AcademicProgramPage from '@/components/academics/AcademicProgramPage';

export const metadata: Metadata = { title: 'MSc in CSE — GSTU CSE Academics' };
export const dynamic = 'force-dynamic';

export default async function MScPage() {
  return (
    <>
      <SectionHero
        tag="Graduate"
        title="Master of Science in CSE"
        description="2-Year Postgraduate Program in Computer Science and Engineering"
        icon="🏛️"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Academics', href: '/academics' },
          { label: 'MSc in CSE' },
        ]}
      />
      <AcademicProgramPage degree="MSc" />
    </>
  );
}
