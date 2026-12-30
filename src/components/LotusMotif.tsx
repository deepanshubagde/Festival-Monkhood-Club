import React from 'react';

interface LotusDividerProps {
  tone?: 'gold' | 'forest' | 'ivory';
  className?: string;
}

export const LotusIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-4' }) => (
  <svg
    viewBox="0 0 48 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 3C21 9 20.5 15 24 22C27.5 15 27 9 24 3Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M24 22C18.5 19.5 15 14 14 7.5C18.2 9.5 21.5 14 24 22Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M24 22C29.5 19.5 33 14 34 7.5C29.8 9.5 26.5 14 24 22Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M24 22.5C16.5 23 10.5 20.5 6 15.5C11.5 14.5 17 16.8 24 22.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M24 22.5C31.5 23 37.5 20.5 42 15.5C36.5 14.5 31 16.8 24 22.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M14 25H34" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const LotusDivider: React.FC<LotusDividerProps> = ({
  tone = 'gold',
  className = '',
}) => {
  const colorClass =
    tone === 'ivory'
      ? 'text-[#DFC48A]'
      : tone === 'forest'
        ? 'text-[#123C32]'
        : 'text-[#C6A15B]';
  const lineClass =
    tone === 'ivory'
      ? 'bg-[#C6A15B]/45'
      : tone === 'forest'
        ? 'bg-[#123C32]/25'
        : 'bg-[#C6A15B]/45';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-20 ${lineClass}`} />
      <LotusIcon className="w-7 h-5 flex-shrink-0" />
      <span className={`h-px w-12 sm:w-20 ${lineClass}`} />
    </div>
  );
};
