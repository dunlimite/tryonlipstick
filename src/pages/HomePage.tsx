import { useState } from 'react';
import { AppScreenshotsSection } from '../components/AppScreenshotsSection';
import { EducationalGuideSection } from '../components/EducationalGuideSection';
import { FaqSection } from '../components/FaqSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { HeroSection } from '../components/HeroSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { LipstickShadesSection } from '../components/LipstickShadesSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { siteConfig } from '../config/site';
import { LIPSTICK_SHADES, type LipstickShade } from '../data/lipstickData';
import { useDocumentSeo } from '../hooks/useDocumentSeo';

export function HomePage() {
  const [selectedShade, setSelectedShade] = useState<LipstickShade>(LIPSTICK_SHADES[0]);

  useDocumentSeo({
    title: siteConfig.defaultSeo.title,
    description: siteConfig.defaultSeo.description,
    path: '/',
  });

  return (
    <>
      <HeroSection
        selectedShade={selectedShade}
        onSelectShade={setSelectedShade}
      />
      <FeaturesSection />
      <HowItWorksSection />
      <LipstickShadesSection
        selectedShadeId={selectedShade.id}
        onTryShade={setSelectedShade}
      />
      <WhyChooseSection />
      <AppScreenshotsSection />
      <EducationalGuideSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
