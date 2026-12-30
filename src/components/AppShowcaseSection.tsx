import React, { useState, useEffect, useCallback } from 'react';
import {
  Smartphone,
  Laptop,
  ChevronLeft,
  ChevronRight,
  Home,
  Compass,
  BookOpen,
  MessageSquare,
} from 'lucide-react';
import { CAMPAIGN, prefetchCheckout, triggerHaptic } from '../config/campaign';

interface AppTab {
  id: string;
  title: string;
  subtitle: string;
  tabName: string;
  fallbackFile: string;
}

const tabs: AppTab[] = [
  {
    id: 'feed',
    title: 'Sangha Community Feed & Live Zoom Sessions',
    subtitle: 'Weekly Sunday live gatherings and monthly course releases in one calm space',
    tabName: 'Feed',
    fallbackFile: '/assets/1-Ifh3S0Q1.jpeg',
  },
  {
    id: 'courses-1',
    title: 'Mindful Transformation & Meditation Vault',
    subtitle: 'Featuring Rahul Dongre & Deepanshu Bagde masterclasses',
    tabName: 'Courses (Vol. 1)',
    fallbackFile: '/assets/2-CTUCHkOa.jpeg',
  },
  {
    id: 'courses-2',
    title: 'Sunday Live Vault & Jataka Wisdom',
    subtitle: 'Recorded 10 AM sessions & Dr. Jasbir Chawala wisdom series',
    tabName: 'Courses (Vol. 2)',
    fallbackFile: '/assets/3-MQObgK1L.jpeg',
  },
  {
    id: 'courses-3',
    title: 'Psychosomatic Healing & Mindful Mastery',
    subtitle: 'Deepanshu Bagde & Dr. Sujit Bodhi ancient healing series',
    tabName: 'Courses (Vol. 3)',
    fallbackFile: '/assets/4-CCaxXfLy.jpeg',
  },
  {
    id: 'messages',
    title: 'Real-Time Communities & Live Rooms',
    subtitle: 'Connected sangha rooms with live broadcast updates and discussions',
    tabName: 'Messages',
    fallbackFile: '/assets/5-C2OjgkJp.jpeg',
  },
];

export const AppShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const count = tabs.length;

  useEffect(() => {
    tabs.forEach(tab => {
      const img = new Image();
      img.src = tab.fallbackFile;
    });
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + count) % count);
  }, [count]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const diff = touchStartX - touchEndX;
    if (diff > 40) goNext();
    if (diff < -40) goPrev();
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % count);
    }, 7000);
    return () => clearInterval(timer);
  }, [count]);

  const currentTab = tabs[activeIndex];

  return (
    <section
      id="app-showcase-section"
      className="section-scrim backdrop-blur-[2px] relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden scroll-mt-20"
      aria-label="Monkhood Club Mobile App Showcase"
    >
      <div className="max-w-6xl mx-auto relative">
        {/* Warm Gold & Teal Aura Behind Phone Frame */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[640px] bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.18)_0%,rgba(14,74,66,0.28)_50%,transparent_75%)] blur-[100px] pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#FFE494] mb-3">
            <Smartphone className="w-4 h-4 text-[#FFE494]" />
            <span>Android, iOS &amp; Web</span>
            <Laptop className="w-4 h-4 text-[#FFE494]" />
          </p>
          <h2 className="font-editorial text-[clamp(2.1rem,4vw,3.35rem)] font-bold leading-[1.12] heading-champagne text-balance">
            Get the Monkhood Club App
          </h2>
          <p className="mt-3.5 text-[15.5px] sm:text-base text-[#F5EFE2] max-w-xl mx-auto leading-[1.68] font-medium">
            Access your digital sangha, live Sunday community sessions, meditation vault, and mastercourses across Android, iOS, and Web.
          </p>
        </div>

      {/* Interactive Tab Selector */}
      <div
        className="flex items-center justify-center flex-wrap gap-2 mb-8"
        role="tablist"
        aria-label="App screens"
      >
        {tabs.map((tab, idx) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeIndex === idx}
            onClick={() => setActiveIndex(idx)}
            className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-all min-h-[38px] ${
              activeIndex === idx
                ? 'btn-gold-shimmer'
                : 'bg-[#092720]/90 border border-[#C6A15B]/40 text-[#F7F1E5]/82 hover:border-[#F0DCA6]/75 hover:text-[#FAF0CE]'
            }`}
          >
            {tab.tabName}
          </button>
        ))}
      </div>

      {/* Smartphone Mockup & Carousel Arrows */}
      <div className="relative flex items-center justify-center my-4 px-2 sm:px-14">
        <button
          id="carousel-prev-btn"
          type="button"
          onClick={goPrev}
          aria-label="Previous App Screen"
          className="absolute left-0 sm:left-4 md:left-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#092720]/92 border border-[#C6A15B]/65 hover:border-[#FAF0CE] text-[#F0DCA6] flex items-center justify-center backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.8),0_0_22px_rgba(198,161,91,0.3)] cursor-pointer transition-transform hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          id="carousel-next-btn"
          type="button"
          onClick={goNext}
          aria-label="Next App Screen"
          className="absolute right-0 sm:right-4 md:right-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#092720]/92 border border-[#C6A15B]/65 hover:border-[#FAF0CE] text-[#F0DCA6] flex items-center justify-center backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.8),0_0_22px_rgba(198,161,91,0.3)] cursor-pointer transition-transform hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Gold-Rimmed Hardware Frame */}
        <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[340px] select-none">
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="rounded-[44px] sm:rounded-[50px] p-[4px] bg-gradient-to-b from-[#F4E3B4] via-[#C6A15B] to-[#6E5120] emerald-card-glow-featured"
          >
            <div className="rounded-[40px] sm:rounded-[46px] p-[5px] bg-[#041511]">
              <div className="relative rounded-[35px] sm:rounded-[41px] overflow-hidden bg-[#041511] aspect-[9/19.5] flex flex-col">
                {/* Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-[90px] h-[22px] bg-black rounded-full pointer-events-none" />

                {!imageErrors[activeIndex] ? (
                  <img
                    src={currentTab.fallbackFile}
                    alt={currentTab.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageErrors(prev => ({ ...prev, [activeIndex]: true }))}
                    className="w-full h-full object-cover object-top block"
                  />
                ) : (
                  <div className="bg-[#0B3028] text-[#F7F1E5] flex flex-col h-full">
                    <div className="px-4 pt-10 pb-3 border-b border-[#C6A15B]/30">
                      <h3 className="font-editorial text-2xl font-bold gold-text-gradient">
                        {currentTab.tabName}
                      </h3>
                    </div>
                    <div className="p-4 flex-1">
                      <div className="p-4 rounded-2xl bg-[#123C32]/70 border border-[#C6A15B]/40">
                        <p className="text-sm font-semibold text-[#FAF0CE] mb-1">
                          {currentTab.title}
                        </p>
                        <p className="text-xs text-[#F7F1E5]/78 leading-relaxed">
                          {currentTab.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-[#C6A15B]/25 px-4 py-3 flex items-center justify-around text-[11px] text-[#A9B8A5]">
                      <div className="flex flex-col items-center text-[#F0DCA6] font-semibold">
                        <Home className="w-4 h-4 mb-0.5" />
                        <span>Feed</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Compass className="w-4 h-4 mb-0.5" />
                        <span>Sessions</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <BookOpen className="w-4 h-4 mb-0.5" />
                        <span>Courses</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <MessageSquare className="w-4 h-4 mb-0.5" />
                        <span>Sangha</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-[4px] bg-white/65 rounded-full z-20 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Caption, Carousel Dots & App Access CTA */}
      <div className="mt-7 text-center max-w-lg mx-auto">
        <p className="text-xs sm:text-[13px] font-bold text-[#FFE494] tracking-[0.14em] uppercase mb-1.5 tabular-nums-lining">
          Screen {activeIndex + 1} of {count} · {currentTab.tabName}
        </p>
        <h3 className="font-editorial text-2xl sm:text-[27px] font-bold text-[#FFFDF7] leading-snug">
          {currentTab.title}
        </h3>
        <p className="mt-1.5 text-sm sm:text-[15px] text-[#F5EFE2]/92 leading-relaxed">
          {currentTab.subtitle}
        </p>

        <div className="flex items-center justify-center gap-2 mt-5 mb-7">
          {tabs.map((_, idx) => (
            <button
              key={idx}
              id={`carousel-dot-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'w-7 bg-gradient-to-r from-[#FAF0CE] to-[#C6A15B] shadow-[0_0_12px_rgba(240,220,166,0.75)]'
                  : 'w-2 bg-[#C6A15B]/45 hover:bg-[#C6A15B]/75'
              }`}
            />
          ))}
        </div>

        <a
          id="app-showcase-join-btn"
          href={CAMPAIGN.checkoutUrl}
          target="_self"
          rel="noopener"
          aria-label="Claim Your Offer — Get Instant Monkhood Club App Access for ₹399"
          onPointerEnter={() => prefetchCheckout()}
          onPointerDown={e => {
            e.currentTarget.setAttribute('data-active', 'true');
            triggerHaptic();
            prefetchCheckout();
          }}
          onPointerUp={e => e.currentTarget.removeAttribute('data-active')}
          onPointerCancel={e => e.currentTarget.removeAttribute('data-active')}
          onPointerLeave={e => e.currentTarget.removeAttribute('data-active')}
          className="btn-gold-shimmer animate-gold-pulse inline-flex items-center justify-center text-center w-full sm:w-auto sm:min-w-[260px] px-9 sm:px-12 py-4 rounded-full text-sm sm:text-[15px] font-extrabold tracking-[0.12em] uppercase leading-none min-h-[54px] whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer pointer-events-none"
          />
          <span className="relative z-10 flex items-center justify-center w-full text-center">
            Claim Your Offer
          </span>
        </a>
        <p className="mt-3 text-xs sm:text-[13px] text-[#F5EFE2]/86 tabular-nums-lining">
          Instant app access sent on WhatsApp &amp; Email after {CAMPAIGN.offerPrice} yearly enrollment
        </p>
      </div>
      </div>
    </section>
  );
};
