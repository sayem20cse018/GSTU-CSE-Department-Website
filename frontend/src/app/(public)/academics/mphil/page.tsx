import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';
import AcademicProgramPage from '@/components/academics/AcademicProgramPage';

export const metadata: Metadata = { title: 'MPhil in CSE — GSTU CSE' };
export const dynamic = 'force-dynamic';

export default async function MPhilPage() {
  return (
    <>
      <SectionHero
        tag="Research"
        title="Master of Philosophy in CSE"
        description="Research-Based Postgraduate Program"
        icon="🔬"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Academics', href: '/academics' },
          { label: 'MPhil' },
        ]}
      />
      <AcademicProgramPage degree="MPhil" />
    </>
  );
}
