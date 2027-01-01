import React from 'react';
import {
  Sun,
  Users,
  BookOpen,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  Video,
  MessageCircle,
} from 'lucide-react';
import { CAMPAIGN, prefetchCheckout, triggerHaptic } from '../config/campaign';
import { trackCtaClick } from '../config/analytics';
import { LotusDivider } from './LotusMotif';

const benefitsList = [
  { icon: Sun, label: 'Daily Guided Meditation' },
  { icon: Users, label: 'Supportive Digital Sangha' },
  { icon: BookOpen, label: 'Recorded Learning Library' },
  { icon: GraduationCap, label: 'Learn at Your Own Pace' },
  { icon: TrendingUp, label: 'Continuous Personal Growth' },
  { icon: ShieldCheck, label: 'Habit-Building Challenges' },
  { icon: Video, label: 'Weekly Sunday Live Sessions' },
  { icon: MessageCircle, label: 'Community Discussions Feed' },
];

export const BenefitsSection: React.FC = () => {
  return (
    <section
      id="benefits-section"
      className="section-scrim relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 z-10 scroll-mt-20"
      aria-label="Membership Highlights and Final Invitation"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#FFE494] mb-2">
            Your Digital Sangha Experience
          </p>
          <h2 className="font-editorial text-[clamp(1.9rem,3.8vw,3rem)] font-bold leading-[1.14] heading-champagne uppercase text-balance">
            A Community Built Around Learning &amp; Inner Growth
          </h2>
        </div>

        {/* Luminous Emerald & Gold Benefit Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 mb-10 sm:mb-12">
          {benefitsList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                id={`benefit-item-${idx}`}
                className="group flex items-center gap-3 px-4 py-3.5 rounded-2xl emerald-card-surface border border-[#E6BD68]/55 hover:border-[#FFF4D1]/90 emerald-card-glow transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-8.5 h-8.5 rounded-xl bg-[#124539] border border-[#E6BD68]/70 flex items-center justify-center flex-shrink-0 shadow-[0_0_16px_rgba(230,189,104,0.25)]">
                  <Icon className="w-4 h-4 text-[#FFE494]" />
                </div>
                <span className="text-[13px] sm:text-[13.5px] font-semibold text-[#FFFDF7] leading-snug">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        <LotusDivider tone="ivory" className="mb-8 sm:mb-10" />

        {/* Rich Final Conversion Callout */}
        <div className="rounded-[28px] p-[2px] bg-gradient-to-r from-[#C6A15B]/75 via-[#FFF4D1]/95 to-[#C6A15B]/75 emerald-card-glow-featured max-w-3xl mx-auto">
          <div className="rounded-[26px] px-6 py-10 sm:px-12 sm:py-13 emerald-card-surface text-center">
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#FFE494] mb-4">
              {CAMPAIGN.urgencyLabel}
            </p>
            <h3 className="font-editorial text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-[1.18] tracking-[0.01em] text-[#FFF9EF] mb-5 text-balance">
              <span className="block mb-1.5">Step Into 2027 With</span>
              <span className="highlight-gold uppercase tracking-[0.04em]">
                Clarity, Peace and Purpose
              </span>
            </h3>

            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2.5 rounded-2xl bg-[#03130F]/95 border border-[#E6BD68]/50 mb-7 tabular-nums-lining">
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#F5EFE2]/90">
                Yearly Membership
              </span>
              <span className="text-[#C6A15B]/60" aria-hidden="true">·</span>
              <del className="text-base sm:text-lg font-semibold text-[#C6CFC3] decoration-[#F06D54] decoration-2">
                {CAMPAIGN.originalPrice}
              </del>
              <strong className="font-price text-3xl sm:text-4xl font-bold price-399-highlight leading-none">
                {CAMPAIGN.offerPrice}
              </strong>
              <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#06211A] bg-gradient-to-r from-[#FFF3C4] to-[#E0B961] px-2.5 py-0.5 rounded-full">
                You Save {CAMPAIGN.savingsAmount} · {CAMPAIGN.discountLabel}
              </span>
            </div>

            <div>
              <a
                id="benefits-join-yearly-btn"
                href={CAMPAIGN.checkoutUrl}
                target="_self"
                rel="noopener"
                aria-label="Join Monkhood Club Now — Yearly Membership ₹399"
                onClick={() => trackCtaClick('final_cta')}
                onPointerEnter={() => prefetchCheckout()}
                onPointerDown={e => {
                  e.currentTarget.setAttribute('data-active', 'true');
                  triggerHaptic();
                  prefetchCheckout();
                }}
                onPointerUp={e => e.currentTarget.removeAttribute('data-active')}
                onPointerCancel={e => e.currentTarget.removeAttribute('data-active')}
                onPointerLeave={e => e.currentTarget.removeAttribute('data-active')}
                className="btn-gold-shimmer animate-gold-pulse inline-flex items-center justify-center text-center w-full sm:w-auto sm:min-w-[280px] px-7 sm:px-11 py-4 rounded-full text-[13px] sm:text-[15px] font-extrabold tracking-[0.1em] sm:tracking-[0.12em] uppercase leading-none min-h-[58px] whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer pointer-events-none"
                />
                <span className="relative z-10 flex items-center justify-center w-full text-center">
                  Join Monkhood Club Now
                </span>
              </a>
            </div>

            <p className="mt-4 text-xs sm:text-[13px] text-[#F5EFE2]/80 font-medium">
              {CAMPAIGN.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
