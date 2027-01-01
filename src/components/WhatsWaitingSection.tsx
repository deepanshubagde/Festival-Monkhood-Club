import React from 'react';
import {
  Sun,
  BookOpen,
  Video,
  Users,
  GraduationCap,
  Smartphone,
} from 'lucide-react';
import { CAMPAIGN, prefetchCheckout, triggerHaptic } from '../config/campaign';
import { trackCtaClick } from '../config/analytics';
import { LotusDivider } from './LotusMotif';

interface BenefitCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const waitingBenefits: BenefitCard[] = [
  {
    icon: Sun,
    title: 'Daily Live Morning Sessions',
    description:
      'Start your day with mindfulness, reflection and meaningful practices through our daily live morning sessions.',
  },
  {
    icon: BookOpen,
    title: 'New Courses Every Month',
    description:
      'Explore new learning experiences and courses designed to support your wellbeing and personal growth.',
  },
  {
    icon: Video,
    title: 'Sunday Live Sessions',
    description:
      'Participate in weekly live sessions exploring inner growth, wisdom, mindfulness and practical life lessons.',
  },
  {
    icon: Users,
    title: 'A Supportive Community',
    description:
      'Connect with like-minded individuals who are interested in learning, growing and building a more mindful lifestyle.',
  },
  {
    icon: GraduationCap,
    title: 'Access to Courses',
    description:
      'Explore courses covering mindfulness, wellbeing, personal development and inner transformation.',
  },
  {
    icon: Smartphone,
    title: 'Dedicated Community App',
    description:
      'Stay connected with the Monkhood Club community, participate in activities and access your learning experience.',
  },
];

export const WhatsWaitingSection: React.FC = () => {
  return (
    <section
      id="whats-waiting-section"
      className="section-scrim py-12 sm:py-16 lg:py-18 px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20"
      aria-label="What is waiting for you inside Monkhood Club"
    >
      <div className="max-w-6xl mx-auto">
        {/* Benefit Cards Heading */}
        <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#FFE494] mb-2.5">
            Inside the Membership
          </p>
          <h2 className="font-editorial text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.14] heading-champagne uppercase text-balance">
            What&apos;s Waiting for You Inside Monkhood Club?
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#F5EFE2]/90 leading-[1.65] max-w-xl mx-auto">
            A calm, practical space built around daily mindfulness, meaningful learning and supportive community.
          </p>
        </div>

        {/* 6 Clean, Easy-to-Scan Value Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-14">
          {waitingBenefits.map(item => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl sm:rounded-3xl p-5 sm:p-6 emerald-card-surface border border-[#E6BD68]/45 hover:border-[#FFE494]/80 emerald-card-glow transition-colors duration-200 flex flex-col"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#124539] border border-[#E6BD68]/75 flex items-center justify-center mb-4 shadow-[0_0_18px_rgba(230,189,104,0.22)]">
                  <Icon className="w-5 h-5 text-[#FFE494]" />
                </div>
                <h3 className="font-editorial text-[22px] sm:text-2xl font-bold text-[#FFFDF7] leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[14.5px] text-[#F5EFE2]/88 leading-[1.65]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Calm Emotional Value Block */}
        <div className="max-w-3xl mx-auto rounded-[26px] p-[1.5px] bg-gradient-to-r from-[#C6A15B]/55 via-[#FFF3C4]/80 to-[#C6A15B]/55 emerald-card-glow">
          <div className="rounded-[24.5px] px-6 py-8 sm:px-10 sm:py-10 emerald-card-surface text-center">
            <h3 className="font-editorial text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.18] highlight-gold uppercase text-balance mb-4">
              This Year, Make Your Inner Growth a Priority.
            </h3>
            <div className="space-y-3 text-[15px] sm:text-base text-[#F5EFE2]/92 leading-[1.7] max-w-2xl mx-auto mb-7">
              <p>
                We often make new plans and resolutions every year, but staying consistent can be challenging.
              </p>
              <p>
                Monkhood Club gives you a space to learn, practise mindfulness, explore meaningful wisdom and connect with a community that supports your journey.
              </p>
              <p className="text-[#FFF4D1] font-medium">
                Small daily practices can become meaningful changes over time.
              </p>
            </div>

            <a
              id="benefits-primary-cta"
              href={CAMPAIGN.checkoutUrl}
              target="_self"
              rel="noopener"
              aria-label="Join Monkhood Club Now — Yearly Membership ₹399"
              onClick={() => trackCtaClick('benefits_section')}
              onPointerEnter={() => prefetchCheckout()}
              onPointerDown={() => {
                triggerHaptic();
                prefetchCheckout();
              }}
              className="btn-gold-shimmer inline-flex items-center justify-center text-center w-full sm:w-auto sm:min-w-[270px] px-8 sm:px-11 py-4 rounded-full text-sm sm:text-[15px] font-extrabold tracking-[0.11em] uppercase leading-none min-h-[54px] whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-shimmer pointer-events-none"
              />
              <span className="relative z-10 flex items-center justify-center w-full text-center">
                Join Monkhood Club Now
              </span>
            </a>

            <p className="mt-3 text-xs sm:text-[13px] text-[#FFE494]/90 font-semibold tracking-[0.1em] uppercase">
              {CAMPAIGN.urgencyLabel}
            </p>
          </div>
        </div>

        <LotusDivider tone="ivory" className="mt-10 sm:mt-12" />
      </div>
    </section>
  );
};
