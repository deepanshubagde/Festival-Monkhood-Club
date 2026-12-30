import React from 'react';
import { TopNavbar } from './components/TopNavbar';
import { AmbientBackground } from './components/AmbientBackground';
import { HeroBanner } from './components/HeroBanner';
import { ExperienceSection } from './components/ExperienceSection';
import { PricingSection } from './components/PricingSection';
import { AccessGuideSection } from './components/AccessGuideSection';
import { AppShowcaseSection } from './components/AppShowcaseSection';
import { BenefitsSection } from './components/BenefitsSection';
import { HelpSection } from './components/HelpSection';
import { MainFooter } from './components/MainFooter';
import { CampaignPopups } from './components/CampaignPopups';
import { StickyMobileCTA } from './components/StickyMobileCTA';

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
        <HeroBanner />
        <ExperienceSection />
        <PricingSection />
        <AccessGuideSection />
        <AppShowcaseSection />
        <BenefitsSection />
        <HelpSection />
      </main>

      <MainFooter />
      <CampaignPopups />

      {/* Permanently Fixed Bottom Checkout Bar (Always Visible) */}
      <StickyMobileCTA />
    </div>
  );
}
