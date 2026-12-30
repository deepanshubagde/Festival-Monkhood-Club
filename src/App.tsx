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
      {/* Continuous Midnight-Emerald, Gold Bokeh & Sacred Lotus Mandala Atmosphere */}
      <AmbientBackground />

      {/* Sticky Illuminated Announcement Bar + Draped Golden String Lights (Header removed) */}
      <TopNavbar />

      {/* Main Campaign Flow */}
      <main className="relative z-10">
        {/* Hero Section with Highlighted Headline & Exact Uploaded New Year 2027 Banner */}
        <HeroBanner />

        {/* Discover the Monkhood Club Experience — 7 Actual Membership Features */}
        <ExperienceSection />

        {/* Single Ornate Yearly Membership Card (₹499 crossed out, ₹399 Offer Price) */}
        <PricingSection />

        {/* 3-Step Illuminated Onboarding Guide */}
        <AccessGuideSection />

        {/* Interactive Gold-Rimmed Monkhood Club App Showcase */}
        <AppShowcaseSection />

        {/* Membership Highlights & Shimmering Final Conversion CTA */}
        <BenefitsSection />

        {/* Support Card (Preserved Phone & Email) */}
        <HelpSection />
      </main>

      {/* Midnight-Emerald Editorial Footer */}
      <MainFooter />

      {/* Compact Glowing Mobile Sticky Checkout Bar */}
      <StickyMobileCTA />

      {/* Fixed Bottom-Right New Year 2027 Promotional Notifications */}
      <CampaignPopups />
    </div>
  );
}
