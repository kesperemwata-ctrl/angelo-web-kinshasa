import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'ANGELO WEB',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-midnight-900 via-midnight-800 to-slate-900 text-silver-200 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-12 h-12 mb-3 text-electric-400"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="56" height="56" rx="12" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
          <path d="M32 14L17 48H24.5L32 30.5L39.5 48H47L32 14Z" fill="currentColor" fillOpacity="0.85" />
          <path d="M22 38L32 33L42 38" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="font-display text-sm font-medium tracking-wide text-center text-silver-300">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
