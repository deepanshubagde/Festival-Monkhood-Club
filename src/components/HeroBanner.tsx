import React, { useState } from 'react';
import { CAMPAIGN, prefetchCheckout, triggerHaptic } from '../config/campaign';
import { trackCtaClick } from '../config/analytics';
import { LotusDivider, LotusIcon } from './LotusMotif';

export const HeroBanner: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="hero-banner"
      className="relative pt-3 sm:pt-5 lg:pt-6 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10"
      aria-label="Monkhood Club New Year 2027 Special Offer"
    >
      {/* Rich Emerald & Champagne-Gold Ambient Halo Behind Hero */}
      <div
        className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[440px] sm:h-[620px] bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(220,188,118,0.22)_0%,rgba(18,74,60,0.38)_42%,transparent_76%)] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Spacious, Breathable & Clearly Highlighted Campaign Headline */}
      <div className="text-center max-w-4xl mx-auto mb-5 sm:mb-7 px-1">
        <h1 className="font-editorial font-bold flex flex-col items-center">
          <span className="text-[clamp(1.15rem,2.2vw,1.6rem)] font-semibold uppercase tracking-[0.22em] text-[#F5EFE0] leading-[1.3] mb-2">
            New Year.
          </span>

          <span className="relative inline-block text-[clamp(1.9rem,4vw,3.1rem)] font-bold uppercase tracking-[0.09em] highlight-gold leading-[1.18] mb-2.5 sm:mb-3 pb-1.5">
            New Intentions.
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-[#FFE494] to-transparent"
            />
          </span>

          <span className="text-[clamp(1.65rem,3.7vw,3.1rem)] font-bold uppercase tracking-[0.055em] heading-champagne leading-[1.18] text-balance max-w-3xl">
            A New Beginning Within.
          </span>
        </h1>

        <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] font-semibold leading-[1.55] text-[#FFF4D1] max-w-2xl mx-auto">
          Start Your Year with Mindfulness, Learning &amp; Inner Growth.
        </p>
        <p className="mt-2 text-[13.5px] sm:text-[15px] leading-[1.65] text-[#F5EFE2]/90 max-w-2xl mx-auto">
          Become a part of Monkhood Club and build a more mindful, meaningful and balanced lifestyle through daily practices, guided learning and a supportive community.
        </p>
      </div>

      {/* Ornate Double-Rimmed Golden Frame Around Exact Uploaded Banner */}
      <div className="relative max-w-5xl mx-auto">
        <div
          className="absolute -inset-6 sm:-inset-10 rounded-[36px] bg-[radial-gradient(ellipse_at_center,rgba(220,188,118,0.28)_0%,rgba(198,161,91,0.12)_50%,transparent_75%)] pointer-events-none -z-10"
          aria-hidden="true"
        />

        <a
          id="hero-banner-link"
          href={CAMPAIGN.checkoutUrl}
          target="_self"
          rel="noopener"
          aria-label="Join Monkhood Club Now — Yearly Membership ₹399"
          onClick={() => trackCtaClick('hero_banner')}
          onPointerEnter={() => prefetchCheckout()}
          onPointerDown={e => {
            e.currentTarget.setAttribute('data-active', 'true');
            triggerHaptic();
            prefetchCheckout();
          }}
          onPointerUp={e => e.currentTarget.removeAttribute('data-active')}
          onPointerCancel={e => e.currentTarget.removeAttribute('data-active')}
          onPointerLeave={e => e.currentTarget.removeAttribute('data-active')}
          className="group relative block rounded-[18px] sm:rounded-[30px] p-[3.5px] sm:p-[6px] bg-gradient-to-br from-[#F4E3B4] via-[#C6A15B] to-[#8F6B29] shadow-[0_20px_65px_rgba(0,0,0,0.9),0_0_50px_rgba(198,161,91,0.34)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
        >
          <div className="relative rounded-[14.5px] sm:rounded-[24px] overflow-hidden bg-[#06211A] ring-1 ring-inset ring-[#FAF0CE]/35 aspect-[1670/942]">
            {!imgFailed ? (
              <picture>
                <source
                  srcSet={`${CAMPAIGN.bannerWebpMobile} 840w, ${CAMPAIGN.bannerWebp} 1670w`}
                  sizes="(max-width: 640px) 100vw, 1024px"
                  type="image/webp"
                />
                <img
                  id="hero-banner-image"
                  src={CAMPAIGN.bannerWebpMobile}
                  alt={CAMPAIGN.bannerAlt}
                  width={1670}
                  height={942}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-contain block"
                />
              </picture>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0B3028] text-[#FFF9EF]">
                <p className="font-editorial text-3xl sm:text-5xl font-bold heading-champagne">
                  New Year 2027 Special Offer
                </p>
                <p className="mt-3 text-lg sm:text-2xl tabular-nums-lining">
                  Yearly Membership ·{' '}
                  <del className="opacity-70 mr-2">{CAMPAIGN.originalPrice}</del>
                  <strong className="price-399-highlight">{CAMPAIGN.offerPrice}</strong>
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-[#FFE494] font-semibold">
                  Save {CAMPAIGN.savingsAmount} · {CAMPAIGN.discountLabel}
                </p>
              </div>
            )}

            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/14 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none"
            />
          </div>
        </a>

        <div
          className="hidden sm:flex absolute -bottom-4 left-8 w-10 h-10 rounded-full bg-[#07231C] border border-[#F0DCA6]/80 items-center justify-center shadow-[0_0_20px_rgba(198,161,91,0.5)] pointer-events-none"
          aria-hidden="true"
        >
          <LotusIcon className="w-6 h-4 text-[#FFE494]" />
        </div>
        <div
          className="hidden sm:flex absolute -bottom-4 right-8 w-10 h-10 rounded-full bg-[#07231C] border border-[#F0DCA6]/80 items-center justify-center shadow-[0_0_20px_rgba(198,161,91,0.5)] pointer-events-none"
          aria-hidden="true"
        >
          <LotusIcon className="w-6 h-4 text-[#FFE494]" />
        </div>
      </div>

      {/* Ultra-Clear High-Contrast ₹399 Offer Strip & Primary CTA */}
      <div className="mt-6 sm:mt-9 text-center max-w-2xl mx-auto">
        <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-5 px-5 sm:px-9 py-4 rounded-3xl bg-[#041813]/96 border-2 border-[#E6BD68]/80 shadow-[0_18px_48px_rgba(0,0,0,0.85),0_0_38px_rgba(230,189,104,0.28)] mb-5 sm:mb-6">
          <div className="text-center sm:text-left">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#FFE494]">
              New Year 2027 Special Offer
            </p>
            <p className="text-xs sm:text-[13px] font-semibold text-[#F5EFE2]/92 mt-0.5 uppercase tracking-[0.1em]">
              Yearly Membership
            </p>
            <p className="text-[11.5px] sm:text-xs font-semibold text-[#FFE494]/95 mt-0.5 tabular-nums-lining">
              Save {CAMPAIGN.savingsAmount} | {CAMPAIGN.discountLabel}
            </p>
          </div>

          <span className="hidden sm:block w-px h-11 bg-[#C6A15B]/45" aria-hidden="true" />

          <div className="flex items-baseline gap-3 tabular-nums-lining">
            <del className="font-price text-2xl sm:text-3xl font-semibold text-[#C8D4C5] decoration-[#F06D54] decoration-[2.5px]">
              {CAMPAIGN.originalPrice}
            </del>
            <span className="font-price text-5xl sm:text-6xl font-bold price-399-highlight leading-none">
              {CAMPAIGN.offerPrice}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <a
            id="hero-primary-cta"
            href={CAMPAIGN.checkoutUrl}
            target="_self"
            rel="noopener"
            aria-label="Join Monkhood Club Now — Yearly Membership ₹399"
            onClick={() => trackCtaClick('hero_primary')}
            onPointerEnter={() => prefetchCheckout()}
            onPointerDown={e => {
              e.currentTarget.setAttribute('data-active', 'true');
              triggerHaptic();
              prefetchCheckout();
            }}
            onPointerUp={e => e.currentTarget.removeAttribute('data-active')}
            onPointerCancel={e => e.currentTarget.removeAttribute('data-active')}
            onPointerLeave={e => e.currentTarget.removeAttribute('data-active')}
            className="btn-gold-shimmer animate-gold-pulse inline-flex items-center justify-center text-center w-full sm:w-auto sm:min-w-[270px] px-7 sm:px-11 py-4 rounded-full text-[13px] sm:text-[15px] font-extrabold tracking-[0.1em] sm:tracking-[0.12em] uppercase leading-none min-h-[54px] sm:min-h-[56px] whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer pointer-events-none"
            />
            <span className="relative z-10 flex items-center justify-center w-full text-center">
              Join Monkhood Club Now
            </span>
          </a>

          <p className="mt-3 text-xs sm:text-[13px] text-[#FFE494]/95 font-bold tracking-[0.12em] uppercase">
            {CAMPAIGN.urgencyLabel}
          </p>
        </div>

        <LotusDivider tone="ivory" className="mt-7 sm:mt-8" />
      </div>
    </section>
  );
};
