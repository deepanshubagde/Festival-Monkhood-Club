import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { CAMPAIGN, prefetchCheckout, triggerHaptic } from '../config/campaign';
import { trackCtaClick } from '../config/analytics';
import { LotusDivider, LotusIcon } from './LotusMotif';

const yearlyFeatures = [
  'Daily Monk Morning Sangha Sessions',
  'Sunday Weekly Live Community Sessions',
  'Premium Recorded Courses',
  'Live Guest Expert Sessions',
  'Session Recordings',
  'Community Access',
  'Mindfulness & Meditation Library',
  "Buddha's Wisdom for Modern Life",
  'New Course Every Month',
  'Early Access to Every New Course',
  'Priority Registration for Offline Events',
  'Members-only Surprise Sessions',
  'VIP Community Badge',
  'Gamification',
  'Monthly Challenges',
];

export const PricingSection: React.FC = () => {

  return (
    <section
      id="pricing-section"
      className="relative py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10 scroll-mt-20"
      aria-label="Monkhood Club Yearly Membership — New Year 2027 Special Offer"
    >
      {/* Glowing Emerald & Gold Radial Halo Behind Pricing Sanctuary */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[620px] bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(198,161,91,0.2)_0%,rgba(14,74,66,0.34)_44%,transparent_76%)] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 px-2">
        <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#FFE494] mb-2">
          New Year 2027 Special Offer
        </p>
        <h2 className="font-editorial text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] heading-champagne uppercase text-balance">
          Your New Year Membership Offer
        </h2>
        <p className="mt-2.5 text-[14.5px] sm:text-base text-[#F5EFE2]/92 leading-[1.6]">
          One simple yearly plan with 365 days of guided practice, live sessions, courses and community support.
        </p>
      </div>

      {/* Single Ornate Yearly Membership Sanctuary Card */}
      <div className="relative max-w-3xl mx-auto">
        <div
          id="yearly-membership-card"
          className="relative rounded-[28px] sm:rounded-[34px] p-[3px] bg-gradient-to-b from-[#FAF0CE] via-[#C6A15B] to-[#6E5120] emerald-card-glow-featured"
        >
          {/* Floating Lotus Offer Header Medallion */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 rounded-full bg-gradient-to-r from-[#F4E3B4] via-[#DCBC76] to-[#F4E3B4] text-[#06211A] font-extrabold text-[9.5px] sm:text-xs tracking-[0.08em] sm:tracking-[0.14em] uppercase shadow-[0_0_25px_rgba(220,188,118,0.65)] border border-[#FFF9E6] whitespace-nowrap">
              <LotusIcon className="w-3.5 h-2.5 sm:w-4 sm:h-3 text-[#06211A]" />
              <span>{CAMPAIGN.discountLabel} · New Year Offer</span>
            </span>
          </div>

          <div className="rounded-[25px] sm:rounded-[31px] p-6 sm:p-10 lg:p-12 emerald-card-surface">
            {/* Plan Title & Ultra-Prominent Price Display */}
            <div className="text-center pt-5 pb-8 border-b border-[#C6A15B]/40">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFE494] mb-1.5">
                Yearly Membership
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl font-bold tracking-wide text-[#FFF9EF]">
                Monkhood Club – Yearly Membership
              </h3>
              <p className="mt-2 text-sm text-[#D4E0D1]">
                Full 365-day access to every live session, course, and sangha circle.
              </p>

              {/* High-Contrast Price Recess Box */}
              <div className="mt-7 mb-2 inline-flex flex-col items-center justify-center rounded-2xl bg-[#03130F] border-2 border-[#E6BD68]/80 px-8 sm:px-14 py-6 sm:py-7 shadow-[inset_0_2px_20px_rgba(0,0,0,0.8),0_0_38px_rgba(230,189,104,0.28)]">
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#FFE494] mb-2">
                  New Year 2027 Offer Price
                </span>

                <div className="flex items-baseline justify-center gap-4 sm:gap-5 flex-wrap tabular-nums-lining">
                  <del className="font-price text-3xl sm:text-4xl font-semibold text-[#C8D4C5] decoration-[#F06D54] decoration-[3px]">
                    {CAMPAIGN.originalPrice}
                  </del>
                  <span className="font-price text-[4.25rem] sm:text-[5.75rem] lg:text-[6.25rem] font-bold price-399-highlight leading-[0.95] tracking-tight">
                    {CAMPAIGN.offerPrice}
                  </span>
                  <span className="text-base sm:text-lg text-[#F5EFE2] font-semibold">
                    / year
                  </span>
                </div>

                <p className="mt-3.5 text-[11.5px] sm:text-[13px] font-bold tracking-[0.1em] sm:tracking-[0.12em] uppercase text-[#06211A] bg-[#FFE494] px-4 py-1 rounded-full tabular-nums-lining">
                  You Save {CAMPAIGN.savingsAmount} · {CAMPAIGN.discountLabel}
                </p>

                <p className="mt-3 text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-[#FFE494]">
                  {CAMPAIGN.urgencyLabel}
                </p>
              </div>

              <p className="mt-4 text-[13px] sm:text-sm text-[#F5EFE2]/88 max-w-md mx-auto leading-relaxed">
                This yearly membership includes all Monkhood Club membership benefits, live sessions, community access and courses listed below.
              </p>
            </div>

            {/* Genuine Yearly Features List */}
            <div className="py-8">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#F0DCA6]/90 text-center mb-6">
                Everything Included in Your Membership
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                {yearlyFeatures.map(feature => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-[14px] sm:text-[15px] text-[#F7F1E5]/92"
                  >
                    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F0DCA6]/35 to-[#C6A15B]/20 border border-[#F0DCA6]/65 flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(198,161,91,0.35)]">
                      <Check className="w-3 h-3 text-[#FAF0CE] stroke-[3]" />
                    </span>
                    <span className="font-medium leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Single Primary Checkout CTA */}
            <div className="pt-6 border-t border-[#C6A15B]/35 text-center max-w-lg mx-auto">
              <a
                id="yearly-checkout-btn"
                href={CAMPAIGN.checkoutUrl}
                target="_self"
                rel="noopener"
                aria-label="Get Your Membership Now — Yearly Membership ₹399"
                onClick={() => trackCtaClick('pricing_section')}
                onPointerEnter={() => prefetchCheckout()}
                onPointerDown={e => {
                  e.currentTarget.setAttribute('data-active', 'true');
                  triggerHaptic();
                  prefetchCheckout();
                }}
                onPointerUp={e => e.currentTarget.removeAttribute('data-active')}
                onPointerCancel={e => e.currentTarget.removeAttribute('data-active')}
                onPointerLeave={e => e.currentTarget.removeAttribute('data-active')}
                className="btn-gold-shimmer animate-gold-pulse w-full inline-flex items-center justify-center text-center py-4 px-6 sm:px-8 rounded-full text-[13px] sm:text-[15px] font-extrabold tracking-[0.1em] sm:tracking-[0.12em] uppercase leading-none min-h-[56px] whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer pointer-events-none"
                />
                <span className="relative z-10 flex items-center justify-center w-full text-center">
                  Get Your Membership Now
                </span>
              </a>

              <p className="mt-3 text-xs sm:text-[13px] font-bold tracking-[0.12em] uppercase text-[#FFE494]">
                {CAMPAIGN.urgencyLabel}
              </p>

              <div className="mt-2.5 flex items-center justify-center gap-2 text-xs sm:text-[13px] text-[#C8D4C5]">
                <ShieldCheck className="w-4 h-4 text-[#F0DCA6] flex-shrink-0" />
                <span>Secure checkout via UPI, Cards &amp; Net Banking · Instant access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LotusDivider tone="ivory" className="mt-8 sm:mt-10" />
    </section>
  );
};
