import React from 'react';

interface AngeloLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const AngeloLogo: React.FC<AngeloLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textColor = variant === 'light' ? 'text-white' : 'text-slate-950';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="angelo-midnight" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#071126" />
            <stop offset="100%" stopColor="#0D1D3D" />
          </linearGradient>
          <linearGradient id="angelo-silver" x1="12" y1="8" x2="36" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="angelo-electric" x1="16" y1="22" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="10"
          fill="url(#angelo-midnight)"
          stroke="#334155"
          strokeWidth="1.5"
        />
        {/* Left structural pillar of the A */}
        <path
          d="M24 9L11.5 38H17.8L24 23.2L24 9Z"
          fill="url(#angelo-silver)"
        />
        {/* Right precision facet of the A */}
        <path
          d="M24 9L36.5 38H30.2L24 23.2V9Z"
          fill="#FFFFFF"
        />
        {/* Electric blue architectural crossbar / vector bridge */}
        <path
          d="M16.5 29.5L24 25.5L31.5 29.5L29.6 33.8L24 30.8L18.4 33.8L16.5 29.5Z"
          fill="url(#angelo-electric)"
        />
        {/* Apex precision node */}
        <polygon points="24,9 26.2,14 21.8,14" fill="#3B82F6" />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-tight text-sm sm:text-base md:text-[17px] whitespace-nowrap shrink-0 ${textColor}`}
        >
          ANGELO WEB
        </span>
      )}
    </span>
  );
};
