import React from 'react';
import { Smartphone, Mail, Users, ArrowRight } from 'lucide-react';

interface Step {
  number: string;
  title: string;
  description: string;
  actionText: string;
  icon: React.ComponentType<{ className?: string }>;
  kicker: string;
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Activate Your Membership',
    description:
      'Click on "Claim Your New Year Offer" to complete your secure ₹399 yearly registration (UPI, Cards, Net Banking, etc.).',
    actionText: 'Instant Membership Setup',
    icon: Smartphone,
    kicker: 'Step 1 · Instant Setup',
  },
  {
    number: '02',
    title: 'Check WhatsApp & Email',
    description:
      'You will receive an instant confirmation message on your registered WhatsApp and Email with the App Download link.',
    actionText: 'Get App Download Link',
    icon: Mail,
    kicker: 'Step 2 · Email & WhatsApp',
  },
  {
    number: '03',
    title: 'Join Private Community',
    description:
      'Join the private WhatsApp community where you will get direct messages and daily live sangha session updates.',
    actionText: 'Access Sangha Circle',
    icon: Users,
    kicker: 'Step 3 · Direct Access',
  },
];

export const AccessGuideSection: React.FC = () => {
  return (
    <section
      id="access-guide-section"
      className="section-scrim backdrop-blur-[2px] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20"
      aria-label="How to Access Monkhood Club"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#FFE494] mb-3">
            Simple Onboarding
          </p>
          <h2 className="font-editorial text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.12] heading-champagne text-balance">
            How to Access Monkhood Club
          </h2>
          <p className="mt-3.5 text-[15.5px] sm:text-base text-[#F5EFE2] leading-[1.68] font-medium">
            Follow these 3 simple steps right after activating your yearly membership to step into your daily digital sangha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                id={`access-step-card-${idx + 1}`}
                className="group rounded-3xl p-6 sm:p-8 emerald-card-surface border border-[#E6BD68]/60 hover:border-[#FFF4D1]/90 emerald-card-glow transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-[#124539] border border-[#E6BD68] flex items-center justify-center shadow-[0_0_24px_rgba(230,189,104,0.34)] group-hover:scale-105 transition-transform">
                      <Icon className="w-6.5 h-6.5 text-[#FFF4D1]" />
                    </div>
                    <span className="font-editorial text-4xl font-bold text-[#FFE494]/85 group-hover:text-[#FFF6D6] transition-colors tabular-nums-lining">
                      {step.number}
                    </span>
                  </div>

                  <p className="text-[11.5px] font-bold tracking-[0.16em] uppercase text-[#FFE494] mb-1.5">
                    {step.kicker}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#FFFDF7] mb-2.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] text-[#F5EFE2]/92 leading-[1.68] mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6BD68]/35 flex items-center justify-between text-xs sm:text-[13px] font-bold text-[#FFE494]">
                  <span>{step.actionText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
