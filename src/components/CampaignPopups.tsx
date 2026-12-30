import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { MEMBER_POPUP_ENTRIES } from '../data/verifiedMembers';

function shuffleIndices(length: number, avoidFirst?: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (length > 1 && avoidFirst !== undefined && arr[0] === avoidFirst) {
    const swapIdx = 1 + Math.floor(Math.random() * (length - 1));
    [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
  }
  return arr;
}

export const CampaignPopups: React.FC = () => {
  const pool = MEMBER_POPUP_ENTRIES;
  const orderRef = useRef<number[]>([]);
  const cursorRef = useRef(0);

  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || pool.length === 0) return;

    // Show the first screenshot-matching entry ("Priya PS") first, then shuffle without consecutive repeats
    const restShuffled = shuffleIndices(pool.length - 1).map(i => i + 1);
    orderRef.current = pool.length > 1 ? [0, ...restShuffled] : [0];
    cursorRef.current = 0;

    const pickNextIndex = (prevIdx?: number): number => {
      if (pool.length === 1) return 0;

      if (cursorRef.current >= orderRef.current.length) {
        orderRef.current = shuffleIndices(pool.length, prevIdx);
        cursorRef.current = 0;
      }

      let candidate = orderRef.current[cursorRef.current];
      cursorRef.current += 1;

      if (
        prevIdx !== undefined &&
        (candidate === prevIdx || pool[candidate].quote === pool[prevIdx].quote)
      ) {
        for (let offset = 0; offset < pool.length; offset++) {
          const alt = (candidate + offset + 1) % pool.length;
          if (alt !== prevIdx && pool[alt].quote !== pool[prevIdx].quote) {
            candidate = alt;
            break;
          }
        }
      }

      return candidate;
    };

    let currentIdx = pickNextIndex();
    setActiveIndex(currentIdx);

    let hideTimeout: number | undefined;
    let nextTimeout: number | undefined;
    let swapTimeout: number | undefined;

    const scheduleShow = (delay: number) => {
      nextTimeout = window.setTimeout(() => {
        setIsVisible(true);
        hideTimeout = window.setTimeout(() => {
          setIsVisible(false);
          const nextIdx = pickNextIndex(currentIdx);
          currentIdx = nextIdx;
          swapTimeout = window.setTimeout(() => setActiveIndex(nextIdx), 320);
          scheduleShow(9500);
        }, 5500);
      }, delay);
    };

    scheduleShow(3500);

    return () => {
      if (hideTimeout) window.clearTimeout(hideTimeout);
      if (nextTimeout) window.clearTimeout(nextTimeout);
      if (swapTimeout) window.clearTimeout(swapTimeout);
    };
  }, [dismissed, pool]);

  if (dismissed || pool.length === 0) return null;

  const current = pool[activeIndex] ?? pool[0];

  return (
    <aside
      id="member-registration-toast"
      aria-live="polite"
      aria-label={`${current.firstName} ${current.action} ${current.quote}`}
      className={`fixed bottom-[88px] sm:bottom-[92px] left-3 sm:left-5 z-40 w-[calc(100vw-24px)] max-w-[335px] sm:max-w-[390px] transition-all duration-300 ease-out ${
        isVisible
          ? 'opacity-100 translate-x-0 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-x-2 translate-y-2 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-3.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-[20px] bg-[#041813]/97 border-[1.5px] border-[#E6BD68] shadow-[0_14px_38px_rgba(0,0,0,0.9),0_0_24px_rgba(230,189,104,0.3)] backdrop-blur-xl">
        {/* Glowing Gold Initials Circle */}
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#FFE07D] via-[#F6C445] to-[#DC9E18] ring-[1.5px] ring-[#FFF8E1]/95 text-[#051813] text-[15px] sm:text-base font-extrabold tracking-tight flex items-center justify-center flex-shrink-0 shadow-[0_0_18px_rgba(246,196,69,0.5)]">
          {current.initials}
        </div>

        {/* Name + Action & Italic Quoted Comment */}
        <div className="flex-1 min-w-0">
          <p className="text-[14px] sm:text-[15px] leading-tight truncate">
            <span className="font-extrabold text-[#FFE07D]">{current.firstName}</span>{' '}
            <span className="font-semibold text-[#FFFDF7]">{current.action}</span>
          </p>
          <p className="text-[12px] sm:text-[13px] font-semibold italic text-[#FFE484] leading-snug mt-0.5 line-clamp-2">
            <span aria-hidden="true" className="not-italic mr-1">
              {current.emoji}
            </span>
            &ldquo;{current.quote}&rdquo;
            <span aria-hidden="true" className="not-italic ml-1">
              {current.emoji}
            </span>
          </p>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss notification"
          className="text-[#E6BD68]/75 hover:text-[#FFF4D1] p-1 rounded-full transition-colors cursor-pointer flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
