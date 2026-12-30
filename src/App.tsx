import React, { lazy, Suspense } from 'react';
import { TopNavbar } from './components/TopNavbar';
import { AmbientBackground } from './components/AmbientBackground';
import { HeroBanner } from './components/HeroBanner';
import { StickyMobileCTA } from './components/StickyMobileCTA';

// Code-split below-the-fold sections & delayed pop-ups so first load on iPhone/Android opens instantly
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then(m => ({ default: m.ExperienceSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then(m => ({ default: m.PricingSection }))
);
const AccessGuideSection = lazy(() =>
  import('./components/AccessGuideSection').then(m => ({ default: m.AccessGuideSection }))
);
const AppShowcaseSection = lazy(() =>
  import('./components/AppShowcaseSection').then(m => ({ default: m.AppShowcaseSection }))
);
const BenefitsSection = lazy(() =>
  import('./components/BenefitsSection').then(m => ({ default: m.BenefitsSection }))
);
const HelpSection = lazy(() =>
  import('./components/HelpSection').then(m => ({ default: m.HelpSection }))
);
const MainFooter = lazy(() =>
  import('./components/MainFooter').then(m => ({ default: m.MainFooter }))
);
const CampaignPopups = lazy(() =>
  import('./components/CampaignPopups').then(m => ({ default: m.CampaignPopups }))
);

export default function App() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#051813] text-[#F7F1E5] antialiased relative overflow-x-clip selection:bg-[#C6A15B]/40 selection:text-[#FFF9EF]"
    >
      {/* Lightweight Midnight-Emerald & Sacred Lotus Mandala Atmosphere */}
      <AmbientBackground />

      {/* Fixed Shiny Urgency Top Bar + Draped Golden String Lights */}
      <TopNavbar />

      {/* Main Campaign Flow */}
      <main className="relative z-10">
        {/* Eager Above-the-Fold Hero Section (Instant First Paint) */}
        <HeroBanner />

        <Suspense fallback={<div className="min-h-[400px]" aria-hidden="true" />}>
          <ExperienceSection />
          <PricingSection />
          <AccessGuideSection />
          <AppShowcaseSection />
          <BenefitsSection />
          <HelpSection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <MainFooter />
        <CampaignPopups />
      </Suspense>

      {/* Permanently Fixed Bottom Checkout Bar (Always Visible) */}
      <StickyMobileCTA />
    </div>
  );
}
