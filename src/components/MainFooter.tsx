import React from 'react';
import { CAMPAIGN } from '../config/campaign';
import { LotusIcon } from './LotusMotif';

export const MainFooter: React.FC = () => {
  return (
    <footer
      id="main-footer"
      className="relative z-10 border-t border-[#C6A15B]/35 bg-[#03110E]/92 backdrop-blur-md py-12 sm:py-14 pb-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto text-center space-y-3.5">
        <div className="flex items-center justify-center gap-3">
          <LotusIcon className="w-6 h-4 text-[#C6A15B]" />
          <p className="font-editorial text-2xl sm:text-3xl font-bold gold-text-gradient">
            Monkhood Club
          </p>
          <LotusIcon className="w-6 h-4 text-[#C6A15B]" />
        </div>

        <p className="text-sm text-[#F0DCA6]/88 tracking-[0.08em]">
          {CAMPAIGN.tagline}
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-[13px] text-[#A9B8A5]"
        >
          <a href="#pricing-section" className="hover:text-[#F0DCA6] transition-colors">
            Yearly Membership
          </a>
          <a href="#access-guide-section" className="hover:text-[#F0DCA6] transition-colors">
            How to Access
          </a>
          <a href="#app-showcase-section" className="hover:text-[#F0DCA6] transition-colors">
            App
          </a>
          <a href="#help-section" className="hover:text-[#F0DCA6] transition-colors">
            Support
          </a>
        </nav>

        <p className="pt-4 border-t border-[#C6A15B]/20 text-[11.5px] text-[#A9B8A5]/85 tracking-wide">
          © 2027 Monkhood Club. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};
