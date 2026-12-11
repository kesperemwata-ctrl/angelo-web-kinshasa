import React from 'react';

interface ServiceBlueprintSvgProps {
  slug: string;
}

export const ServiceBlueprintSvg: React.FC<ServiceBlueprintSvgProps> = ({ slug }) => {
  return (
    <div className="w-full h-full min-h-[220px] bg-midnight-950 rounded-xl border border-midnight-700 p-6 flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-h-[210px]"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E3A8A" strokeOpacity="0.22" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="420" height="220" rx="8" fill={`url(#grid-${slug})`} />

        {/* Architectural Nodes & Data Flow */}
        <rect x="28" y="42" width="108" height="56" rx="8" fill="#0D1D3D" stroke="#475569" strokeWidth="1.2" />
        <rect x="40" y="56" width="52" height="6" rx="3" fill="#CBD5E1" />
        <rect x="40" y="70" width="80" height="5" rx="2.5" fill="#64748B" />
        <rect x="40" y="81" width="60" height="5" rx="2.5" fill="#3B82F6" />

        <rect x="156" y="82" width="108" height="56" rx="8" fill="#0D1D3D" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="168" y="96" width="64" height="6" rx="3" fill="#FFFFFF" />
        <rect x="168" y="110" width="84" height="5" rx="2.5" fill="#94A3B8" />
        <rect x="168" y="121" width="48" height="5" rx="2.5" fill="#3B82F6" />

        <rect x="284" y="34" width="108" height="56" rx="8" fill="#0D1D3D" stroke="#475569" strokeWidth="1.2" />
        <rect x="296" y="48" width="56" height="6" rx="3" fill="#CBD5E1" />
        <rect x="296" y="62" width="82" height="5" rx="2.5" fill="#64748B" />
        <rect x="296" y="73" width="66" height="5" rx="2.5" fill="#3B82F6" />

        <rect x="284" y="130" width="108" height="56" rx="8" fill="#0D1D3D" stroke="#475569" strokeWidth="1.2" />
        <rect x="296" y="144" width="70" height="6" rx="3" fill="#CBD5E1" />
        <rect x="296" y="158" width="80" height="5" rx="2.5" fill="#64748B" />
        <rect x="296" y="169" width="50" height="5" rx="2.5" fill="#3B82F6" />

        {/* Connecting vectors */}
        <path d="M136 70 H146 V110 H156" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M264 110 H274 V62 H284" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M264 110 H274 V158 H284" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />

        {/* Security Shield Marker */}
        <path
          d="M82 142L98 148V162C98 172 91 180 82 184C73 180 66 172 66 162V148L82 142Z"
          fill="#071126"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <path d="M76 162L80 166L89 157" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
