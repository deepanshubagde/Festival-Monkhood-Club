import React, { useEffect } from 'react';
import { TopNavbar } from './components/TopNavbar';
import { AmbientBackground } from './components/AmbientBackground';
import { HeroBanner } from './components/HeroBanner';
import { WhatsWaitingSection } from './components/WhatsWaitingSection';
import { PricingSection } from './components/PricingSection';
import { AccessGuideSection } from './components/AccessGuideSection';
import { AppShowcaseSection } from './components/AppShowcaseSection';
import { BenefitsSection } from './components/BenefitsSection';
import { HelpSection } from './components/HelpSection';
import { MainFooter } from './components/MainFooter';
import { CampaignPopups } from './components/CampaignPopups';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { trackLandingPageView } from './config/analytics';

export default function App() {
  useEffect(() => {
    trackLandingPageView();
  }, []);
  return (
    <div
      id="top"
      className="min-h-screen bg-[#051813] text-[#F7F1E5] antialiased relative overflow-x-clip selection:bg-[#C6A15B]/40 selection:text-[#FFF9EF]"
    >
      {/* Lightweight Midnight-Emerald & Sacred Lotus Mandala Atmosphere */}
      <AmbientBackground />

      {/* Fixed Shiny Urgency Top Bar + Draped Golden String Lights */}
      <TopNavbar />

      {/* Streamlined, High-Converting Campaign Flow */}
      <main className="relative z-10">
        {/* Hero Section with Highlighted Headline & Promotional Banner */}
        <HeroBanner />

        {/* Value Cards & Emotional Inner-Growth Section */}
        <WhatsWaitingSection />

        {/* Yearly Membership Offer & Prominent ₹399 Pricing */}
        <PricingSection />

        {/* Simple Onboarding — Moved Upward Immediately After Offer */}
        <AccessGuideSection />

        {/* Interactive Monkhood Club App Showcase */}
        <AppShowcaseSection />

        {/* Compact Highlights & Final Conversion Callout */}
        <BenefitsSection />

        {/* Support Card */}
        <HelpSection />
      </main>

      <MainFooter />
      <CampaignPopups />

      {/* Permanently Fixed Bottom Checkout Bar (Always Visible) */}
      <StickyMobileCTA />
    </div>
  );
}
