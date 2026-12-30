import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { CAMPAIGN } from '../config/campaign';
import { LotusIcon } from './LotusMotif';

export const HelpSection: React.FC = () => {
  return (
    <section
      id="help-section"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto relative z-10 scroll-mt-20"
      aria-label="Need Help or Support"
    >
      <div
        id="help-card"
        className="rounded-3xl p-7 sm:p-9 emerald-card-surface border border-[#C6A15B]/50 emerald-card-glow text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <LotusIcon className="w-5 h-3.5 text-[#F0DCA6]" />
          <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#F0DCA6] uppercase">
            Need Help With Your Membership?
          </h3>
          <LotusIcon className="w-5 h-3.5 text-[#F0DCA6]" />
        </div>

        <p className="text-sm text-[#F7F1E5]/78 mb-6 max-w-md mx-auto leading-relaxed">
          Our Monkhood Club support team is here to assist you smoothly as you begin your 2027 journey.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-sm">
          <a
            id="help-call-link"
            href={CAMPAIGN.supportPhoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C6A15B]/12 border border-[#C6A15B]/45 hover:border-[#FAF0CE] text-[#FFF9EF] font-medium transition-colors min-h-[44px]"
          >
            <Phone className="w-4 h-4 text-[#F0DCA6]" />
            <span className="tabular-nums-lining">{CAMPAIGN.supportPhoneDisplay}</span>
          </a>

          <a
            id="help-email-link"
            href={`mailto:${CAMPAIGN.supportEmail}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C6A15B]/12 border border-[#C6A15B]/45 hover:border-[#FAF0CE] text-[#FFF9EF] font-medium transition-colors min-h-[44px]"
          >
            <Mail className="w-4 h-4 text-[#F0DCA6]" />
            <span>{CAMPAIGN.supportEmail}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
