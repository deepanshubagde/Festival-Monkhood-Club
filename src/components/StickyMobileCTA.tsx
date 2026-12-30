import React from 'react';
import { CAMPAIGN, prefetchCheckout, triggerHaptic } from '../config/campaign';

export const StickyMobileCTA: React.FC = () => {
  return (
    <div
      id="sticky-offer-cta"
      className="fixed bottom-0 inset-x-0 z-50 bg-gradient-to-r from-[#041812] via-[#062219] to-[#041812] border-t border-[#E6BD68]/85 shadow-[0_-12px_36px_rgba(0,0,0,0.82)] px-4 sm:px-6 lg:px-8 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]"
      role="region"
      aria-label="New Year 2027 Offer sticky checkout bar"
    >
      <div className="flex items-center justify-between gap-3 sm:gap-6 max-w-5xl mx-auto">
        <div className="min-w-0 leading-tight">
          <p className="text-[12.5px] sm:text-[15px] font-extrabold tracking-[0.08em] sm:tracking-[0.11em] uppercase truncate tabular-nums-lining">
            <span className="text-[#FFFDF7]">NEW YEAR OFFER – </span>
            <span className="text-[#FFE484]">{CAMPAIGN.offerPrice}</span>
          </p>
          <p className="mt-1 text-[11px] sm:text-[13px] font-bold tracking-[0.09em] sm:tracking-[0.11em] uppercase truncate tabular-nums-lining">
            <span className="text-[#DFC483]">YEARLY PLAN</span>
            <span className="text-[#DFC483]/60 mx-1.5" aria-hidden="true">·</span>
            <del className="text-[#C8CFC6] decoration-[#F06D54] decoration-2 font-semibold">
              {CAMPAIGN.originalPrice}
            </del>
          </p>
        </div>

        <a
          id="sticky-offer-join-btn"
          href={CAMPAIGN.checkoutUrl}
          target="_self"
          rel="noopener"
          aria-label="Claim Your Offer — Yearly Membership ₹399"
          onPointerEnter={() => prefetchCheckout()}
          onPointerDown={() => {
            triggerHaptic();
            prefetchCheckout();
          }}
          className="btn-gold-shimmer animate-gold-pulse inline-flex items-center justify-center text-center px-5 sm:px-9 py-3 sm:py-3.5 rounded-full text-[11.5px] sm:text-[13px] font-extrabold tracking-[0.11em] uppercase leading-none whitespace-nowrap shrink-0 min-h-[46px] sm:min-h-[50px] border-2 border-[#FFF8E1]/95"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer pointer-events-none"
          />
          <span className="relative z-10 flex items-center justify-center w-full text-center">
            CLAIM YOUR OFFER
          </span>
        </a>
      </div>
    </div>
  );
};
