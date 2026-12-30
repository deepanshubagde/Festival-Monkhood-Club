import React from 'react';

// Minimalist geometric hanging golden pendant (New Year mindfulness ornament)
const HangingGoldPendant: React.FC<{
  cordHeight: number;
  left: string;
  delay?: string;
  size?: 'sm' | 'md';
}> = ({ cordHeight, left, delay = '0s', size = 'md' }) => {
  const s = size === 'sm' ? 16 : 22;
  return (
    <div
      className="absolute top-0 flex flex-col items-center pointer-events-none animate-orb-float"
      style={{ left, animationDelay: delay }}
      aria-hidden="true"
    >
      <div
        className="w-px bg-gradient-to-b from-[#C6A15B]/80 via-[#F0DCA6]/60 to-[#C6A15B]/90"
        style={{ height: `${cordHeight}px` }}
      />
      <div className="relative flex items-center justify-center">
        <div
          className="absolute rounded-full bg-[#F0DCA6]/38 blur-md"
          style={{ width: s * 1.8, height: s * 1.8 }}
        />
        <svg
          width={s}
          height={s * 1.25}
          viewBox="0 0 24 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative"
        >
          <path
            d="M12 2L20 12L12 26L4 12L12 2Z"
            fill="url(#pendantFill)"
            stroke="#FAF0CE"
            strokeWidth="1"
          />
          <circle cx="12" cy="13" r="3.2" fill="#FFF9E6" />
          <defs>
            <radialGradient id="pendantFill" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#FFF9E6" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#E6C77E" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#123C32" stopOpacity="0.88" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

// Golden string-light bulbs along draped catenary curves
const drapedBulbs = [
  { x: 35, y: 12 }, { x: 95, y: 30 }, { x: 160, y: 40 }, { x: 230, y: 44 }, { x: 300, y: 39 }, { x: 370, y: 27 }, { x: 430, y: 13 },
  { x: 500, y: 22 }, { x: 575, y: 36 }, { x: 655, y: 45 }, { x: 720, y: 47 }, { x: 785, y: 45 }, { x: 865, y: 36 }, { x: 940, y: 22 },
  { x: 1010, y: 13 }, { x: 1070, y: 27 }, { x: 1140, y: 39 }, { x: 1210, y: 44 }, { x: 1280, y: 40 }, { x: 1345, y: 30 }, { x: 1405, y: 12 },
];

export const TopNavbar: React.FC = () => {
  return (
    <div className="relative z-40 w-full pt-[46px] sm:pt-[44px]">
      {/* Fixed Shiny Urgency Announcement Bar at Very Top (Always Visible) */}
      <div
        id="top-urgency-bar"
        role="region"
        aria-label="New Year 2027 Special Offer urgency announcement"
        className="fixed top-0 inset-x-0 z-50 w-full overflow-hidden bg-gradient-to-r from-[#041511] via-[#134A3E] to-[#041511] border-b border-[#E6BD68]/85 py-2 sm:py-2.5 px-3 text-center shadow-[0_8px_30px_-6px_rgba(0,0,0,0.92),0_2px_22px_-4px_rgba(230,189,104,0.45)]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF3C4]/38 to-transparent animate-shimmer pointer-events-none"
        />
        <p className="relative text-[10px] sm:text-xs md:text-[12.5px] font-extrabold tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#FFF6D6] champagne-glow-text leading-tight">
          <span aria-hidden="true">✨ </span>
          <span className="text-[#FFE494]">NEW YEAR 2027</span>
          <span className="hidden sm:inline"> SPECIAL OFFER</span>
          {' '}– 20% OFF
          <span className="hidden sm:inline text-[#E6BD68]/80 mx-2">|</span>
          <span className="block sm:inline text-[#FFE082] mt-0.5 sm:mt-0">
            LIMITED SEATS · LIMITED TIME ONLY!
          </span>
        </p>
      </div>

      {/* Delicate Draped Golden String Lights & Hanging Champagne-Gold Pendants */}
      <div
        className="relative w-full h-12 sm:h-16 lg:h-20 overflow-hidden pointer-events-none -mb-6 sm:-mb-10 lg:-mb-12 select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 82"
          preserveAspectRatio="none"
          className="w-full h-full animate-garland-sway"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="nyBulbHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF9E6" stopOpacity="1" />
              <stop offset="35%" stopColor="#F0DCA6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#C6A15B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path
            d="M-10,4 Q225,68 460,4 Q720,74 980,4 Q1215,68 1450,4"
            stroke="#C6A15B"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          <path
            d="M-10,2 Q225,42 460,6 Q720,46 980,6 Q1215,42 1450,2"
            stroke="#F0DCA6"
            strokeWidth="0.8"
            strokeOpacity="0.38"
          />

          {drapedBulbs.map((b, idx) => (
            <g
              key={idx}
              className="animate-twinkle"
              style={{ animationDelay: `${(idx % 5) * 0.55}s` }}
            >
              <circle cx={b.x} cy={b.y} r="13" fill="url(#nyBulbHalo)" />
              <circle cx={b.x} cy={b.y} r="2.6" fill="#FFFDF5" />
            </g>
          ))}
        </svg>

        <HangingGoldPendant cordHeight={18} left="5%" delay="0s" size="sm" />
        <HangingGoldPendant cordHeight={32} left="15%" delay="0.9s" size="md" />
        <div className="hidden md:block">
          <HangingGoldPendant cordHeight={24} left="30%" delay="1.4s" size="sm" />
          <HangingGoldPendant cordHeight={24} left="70%" delay="0.5s" size="sm" />
        </div>
        <HangingGoldPendant cordHeight={32} left="85%" delay="1.1s" size="md" />
        <HangingGoldPendant cordHeight={18} left="95%" delay="0.3s" size="sm" />
      </div>
    </div>
  );
};
