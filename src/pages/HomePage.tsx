import { AboutSection } from '@/components/home/AboutSection';
import { Hero } from '@/components/home/Hero';
import { ResumeSection } from '@/components/home/ResumeSection';
import { Services } from '@/components/home/Services';
// import { Testimonials } from '@/components/home/Testimonials';
import { WorkSection } from '@/components/home/WorkSection';
import { BaseLayout } from '@/layouts/BaseLayout';

export function HomePage() {
  return (
    <BaseLayout>
      <Hero />
      <WorkSection />
      <AboutSection />
      <ResumeSection />
      <Services />
      {/* <Testimonials /> */}
    </BaseLayout>
  );
}
