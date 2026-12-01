import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AudienceSection } from '@/features/marketing/AudienceSection';
import { CopilotShowcase } from '@/features/marketing/CopilotShowcase';
import { DisciplinesSection } from '@/features/marketing/DisciplinesSection';
import { FeaturesSection } from '@/features/marketing/FeaturesSection';
import { FinalCTA } from '@/features/marketing/FinalCTA';
import { HeroSection } from '@/features/marketing/HeroSection';
import { InstitutionSection } from '@/features/marketing/InstitutionSection';
import { PricingSection } from '@/features/marketing/PricingSection';
import { WorkflowSection } from '@/features/marketing/WorkflowSection';
import { MarketingLayout } from '@/layouts/MarketingLayout';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <MarketingLayout>
      <HeroSection />
      <AudienceSection />
      <DisciplinesSection />
      <FeaturesSection />
      <CopilotShowcase />
      <WorkflowSection />
      <InstitutionSection />
      <PricingSection />
      <FinalCTA />
    </MarketingLayout>
  );
}
