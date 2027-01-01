import React from 'react';
import { Smartphone, Mail, Users, ArrowRight } from 'lucide-react';

interface Step {
  number: string;
  kicker: string;
  title: string;
  description: string;
  actionText: string;
  icon: React.ComponentType<{ className?: string }>;
  isSetupStep?: boolean;
}

const steps: Step[] = [
  {
    number: '01',
    kicker: 'Step 1 · Instant Membership Setup',
    title: 'Activate Your Membership',
    description:
      'Complete your secure ₹399 yearly registration using UPI, Cards, or Net Banking.',
    actionText: 'Claim Your Membership Here',
    icon: Smartphone,
    isSetupStep: true,
  },
  {
    number: '02',
    kicker: 'Step 2 · Email & WhatsApp',
    title: 'Check WhatsApp & Email',
    description:
      'Get instant confirmation with your app download link right on WhatsApp and Email.',
    actionText: 'Receive App Download Link',
    icon: Mail,
  },
  {
    number: '03',
    kicker: 'Step 3 · Direct Access',
    title: 'Join Private Community',
    description:
      'Enter the private WhatsApp sangha for daily live session links and updates.',
    actionText: 'Access Sangha Circle',
    icon: Users,
  },
];

export const AccessGuideSection: React.FC = () => {
  return (
    <section
      id="access-guide-section"
      className="section-scrim py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20"
      aria-label="How to Access Monkhood Club"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#FFE494] mb-2.5">
            Simple Onboarding
          </p>
          <h2 className="font-editorial text-[clamp(2rem,3.9vw,3.1rem)] font-bold leading-[1.12] heading-champagne uppercase text-balance">
            How to Access Monkhood Club
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#F5EFE2] leading-[1.6] font-medium">
            Your journey to a more mindful and meaningful life begins in just a few simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                id={`access-step-card-${idx + 1}`}
                className={`group rounded-3xl p-5 sm:p-7 emerald-card-surface border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 emerald-card-glow ${
                  step.isSetupStep
                    ? 'border-[#E6BD68]/85 ring-1 ring-[#D95338]/25'
                    : 'border-[#E6BD68]/55 hover:border-[#FFF4D1]/85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#124539] border border-[#E6BD68] flex items-center justify-center shadow-[0_0_20px_rgba(230,189,104,0.3)] group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6 text-[#FFF4D1]" />
                    </div>
                    <span className="font-editorial text-4xl font-bold text-[#FFE494]/85 group-hover:text-[#FFF6D6] transition-colors tabular-nums-lining">
                      {step.number}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#FFE494] mb-1">
                    {step.kicker}
                  </p>
                  <h3 className="font-editorial text-2xl font-bold text-[#FFFDF7] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[14px] sm:text-[14.5px] text-[#F5EFE2]/92 leading-[1.6] mb-5">
                    {step.description}
                  </p>
                </div>

                {step.isSetupStep ? (
                  <a
                    id="instant-setup-claim-link"
                    href="#pricing-section"
                    className="inline-flex items-center justify-center text-center w-full px-4 py-3 rounded-full bg-gradient-to-r from-[#C8432F] via-[#DC563A] to-[#B63623] border border-[#FFE494]/80 text-[#FFFDF7] text-[11.5px] sm:text-xs font-extrabold tracking-[0.09em] uppercase leading-none min-h-[44px] shadow-[0_8px_22px_-6px_rgba(220,86,58,0.58)] hover:brightness-110 active:translate-y-px transition-all whitespace-nowrap"
                  >
                    {step.actionText}
                  </a>
                ) : (
                  <div className="pt-3.5 border-t border-[#E6BD68]/35 flex items-center justify-between text-xs sm:text-[13px] font-bold text-[#FFE494]">
                    <span>{step.actionText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
