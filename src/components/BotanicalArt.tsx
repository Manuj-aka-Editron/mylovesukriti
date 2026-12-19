import React from 'react';

/**
 * Vintage botanical plate illustration of a Tulip (Tulipa)
 */
export const TulipIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 220 290" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Botanical illustration of a Tulip">
    <rect x="14" y="14" width="192" height="262" stroke="#765B46" strokeOpacity="0.22" strokeWidth="0.75" />
    <rect x="18" y="18" width="184" height="254" stroke="#765B46" strokeOpacity="0.1" strokeWidth="0.5" />
    {/* Bulb & roots */}
    <path d="M110 252 C104 247, 101 238, 106 232 C110 228, 114 229, 116 233 C119 240, 116 248, 110 252 Z" fill="#765B46" fillOpacity="0.16" stroke="#765B46" strokeWidth="0.9" />
    <path d="M107 252 Q103 260 99 263 M110 252 Q110 261 111 265 M113 252 Q117 259 121 262" stroke="#765B46" strokeWidth="0.75" strokeOpacity="0.55" strokeLinecap="round" />
    {/* Stem */}
    <path d="M110 234 C108 195, 114 155, 111 108" stroke="#89947A" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M110 234 C108 195, 114 155, 111 108" stroke="#30251F" strokeWidth="0.75" strokeOpacity="0.45" strokeLinecap="round" />
    {/* Sweeping leaves */}
    <path d="M109 230 C82 208, 63 172, 69 130 C77 150, 93 185, 109 214 Z" fill="#89947A" fillOpacity="0.34" stroke="#30251F" strokeWidth="1" strokeOpacity="0.6" strokeLinejoin="round" />
    <path d="M111 224 C138 202, 155 166, 148 124 C140 148, 126 178, 111 208 Z" fill="#89947A" fillOpacity="0.25" stroke="#30251F" strokeWidth="1" strokeOpacity="0.6" strokeLinejoin="round" />
    {/* Petals */}
    <path d="M111 110 C94 94, 92 58, 111 40 C130 58, 128 94, 111 110 Z" fill="#C58F8A" fillOpacity="0.35" stroke="#765B46" strokeWidth="1" />
    <path d="M110 111 C84 108, 72 74, 86 46 C96 56, 105 80, 110 111 Z" fill="#E8C6C1" fillOpacity="0.65" stroke="#30251F" strokeWidth="1.05" strokeOpacity="0.7" strokeLinejoin="round" />
    <path d="M112 111 C138 108, 150 74, 136 46 C126 56, 117 80, 112 111 Z" fill="#E8C6C1" fillOpacity="0.55" stroke="#30251F" strokeWidth="1.05" strokeOpacity="0.7" strokeLinejoin="round" />
    <path d="M111 112 C92 104, 90 65, 111 44 C132 65, 130 104, 111 112 Z" fill="#F4EBDD" fillOpacity="0.7" stroke="#765B46" strokeWidth="1.15" />
    <path d="M111 112 C92 104, 90 65, 111 44 C132 65, 130 104, 111 112 Z" fill="#C58F8A" fillOpacity="0.32" />
    <path d="M111 50 L111 108" stroke="#765B46" strokeWidth="0.65" strokeOpacity="0.5" />
    <text x="110" y="268" textAnchor="middle" fill="#765B46" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9" letterSpacing="1.4">
      Fig. I — Tulipa
    </text>
  </svg>
);

/**
 * Vintage botanical plate illustration of a Lily (Lilium)
 */
export const LilyIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 220 290" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Botanical illustration of a Lily">
    <rect x="14" y="14" width="192" height="262" stroke="#765B46" strokeOpacity="0.22" strokeWidth="0.75" />
    <rect x="18" y="18" width="184" height="254" stroke="#765B46" strokeOpacity="0.1" strokeWidth="0.5" />
    {/* Stem */}
    <path d="M110 254 C112 212, 106 170, 112 122" stroke="#89947A" strokeWidth="3" strokeLinecap="round" />
    <path d="M110 254 C112 212, 106 170, 112 122" stroke="#30251F" strokeWidth="0.7" strokeOpacity="0.45" strokeLinecap="round" />
    {/* Leaves */}
    <path d="M110 224 C88 216, 68 200, 60 180 C78 186, 96 200, 110 216 Z" fill="#89947A" fillOpacity="0.34" stroke="#30251F" strokeWidth="0.95" strokeOpacity="0.6" />
    <path d="M110 194 C132 184, 152 170, 162 150 C144 158, 126 170, 110 186 Z" fill="#89947A" fillOpacity="0.28" stroke="#30251F" strokeWidth="0.95" strokeOpacity="0.6" />
    {/* Unopened bud */}
    <path d="M111 142 C124 130, 138 118, 146 108" stroke="#89947A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M145 110 C149 94, 160 84, 166 80 C165 92, 158 104, 147 111 Z" fill="#89947A" fillOpacity="0.36" stroke="#30251F" strokeWidth="0.9" strokeOpacity="0.6" />
    {/* Six recurved petals */}
    <path d="M112 104 C98 80, 98 48, 112 34 C126 48, 126 80, 112 104 Z" fill="#F4EBDD" stroke="#30251F" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M108 106 C84 98, 56 78, 48 60 C68 58, 92 74, 109 102 Z" fill="#F4EBDD" stroke="#30251F" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M116 106 C140 98, 168 78, 176 60 C156 58, 132 74, 115 102 Z" fill="#F4EBDD" stroke="#30251F" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M108 110 C82 118, 60 134, 56 150 C76 148, 96 132, 110 112 Z" fill="#F4EBDD" stroke="#30251F" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M116 110 C142 118, 164 134, 168 150 C148 148, 128 132, 114 112 Z" fill="#F4EBDD" stroke="#30251F" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M112 111 C100 128, 100 152, 112 164 C124 152, 124 128, 112 111 Z" fill="#F4EBDD" stroke="#30251F" strokeWidth="1" strokeOpacity="0.7" />
    {/* Champagne & rose throat */}
    <circle cx="112" cy="107" r="14" fill="#D5B47A" fillOpacity="0.22" />
    {/* Stamens */}
    <path d="M112 107 C102 92, 94 82, 86 78 M112 107 C122 92, 130 82, 138 78 M112 107 C108 88, 108 74, 109 64 M112 107 C116 88, 118 76, 121 66" stroke="#89947A" strokeWidth="0.9" strokeLinecap="round" />
    <ellipse cx="85" cy="77" rx="3.2" ry="1.6" transform="rotate(-25 85 77)" fill="#D5B47A" stroke="#765B46" strokeWidth="0.5" />
    <ellipse cx="139" cy="77" rx="3.2" ry="1.6" transform="rotate(25 139 77)" fill="#D5B47A" stroke="#765B46" strokeWidth="0.5" />
    <ellipse cx="109" cy="63" rx="3" ry="1.5" transform="rotate(-10 109 63)" fill="#D5B47A" stroke="#765B46" strokeWidth="0.5" />
    <ellipse cx="121" cy="65" rx="3" ry="1.5" transform="rotate(15 121 65)" fill="#D5B47A" stroke="#765B46" strokeWidth="0.5" />
    <text x="110" y="268" textAnchor="middle" fill="#765B46" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9" letterSpacing="1.4">
      Fig. II — Lilium
    </text>
  </svg>
);

/**
 * Vintage botanical plate illustration of a Peony (Paeonia)
 */
export const PeonyIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 220 290" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Botanical illustration of a Peony">
    <rect x="14" y="14" width="192" height="262" stroke="#765B46" strokeOpacity="0.22" strokeWidth="0.75" />
    <rect x="18" y="18" width="184" height="254" stroke="#765B46" strokeOpacity="0.1" strokeWidth="0.5" />
    {/* Stem */}
    <path d="M110 254 C108 214, 114 176, 110 132" stroke="#89947A" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M110 254 C108 214, 114 176, 110 132" stroke="#30251F" strokeWidth="0.7" strokeOpacity="0.45" strokeLinecap="round" />
    {/* Compound peony leaves */}
    <path d="M109 218 C85 212, 66 196, 62 178 C79 182, 96 194, 109 208 Z" fill="#89947A" fillOpacity="0.34" stroke="#30251F" strokeWidth="0.95" strokeOpacity="0.6" />
    <path d="M111 196 C134 190, 154 174, 160 156 C142 162, 126 174, 111 188 Z" fill="#89947A" fillOpacity="0.28" stroke="#30251F" strokeWidth="0.95" strokeOpacity="0.6" />
    <path d="M109 170 C90 164, 76 150, 72 136 C86 140, 99 150, 109 162 Z" fill="#89947A" fillOpacity="0.24" stroke="#30251F" strokeWidth="0.9" strokeOpacity="0.6" />
    {/* Layered lush peony petals */}
    <circle cx="110" cy="96" r="44" fill="#E8C6C1" fillOpacity="0.55" stroke="#765B46" strokeWidth="1" />
    <path d="M70 100 C66 74, 86 52, 110 54 C134 52, 154 74, 150 100 C148 124, 130 136, 110 136 C90 136, 72 124, 70 100 Z" fill="#F4EBDD" fillOpacity="0.55" stroke="#765B46" strokeWidth="1" />
    <path d="M80 96 C78 76, 94 62, 110 64 C126 62, 142 76, 140 96 C138 114, 124 124, 110 124 C96 124, 82 114, 80 96 Z" fill="#C58F8A" fillOpacity="0.38" stroke="#765B46" strokeWidth="0.95" />
    <path d="M90 95 C90 80, 100 72, 110 74 C120 72, 130 80, 130 95 C129 108, 120 114, 110 114 C100 114, 91 108, 90 95 Z" fill="#E8C6C1" fillOpacity="0.7" stroke="#765B46" strokeWidth="0.9" />
    <path d="M98 94 C99 85, 105 80, 110 82 C115 80, 121 85, 122 94 C121 101, 116 105, 110 105 C104 105, 99 101, 98 94 Z" fill="#F4EBDD" fillOpacity="0.85" stroke="#765B46" strokeWidth="0.85" />
    {/* Golden center */}
    <circle cx="110" cy="94" r="6" fill="#D5B47A" fillOpacity="0.75" />
    <circle cx="107" cy="92" r="1.3" fill="#765B46" />
    <circle cx="113" cy="93" r="1.3" fill="#765B46" />
    <circle cx="110" cy="97" r="1.3" fill="#765B46" />
    <text x="110" y="268" textAnchor="middle" fill="#765B46" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9" letterSpacing="1.4">
      Fig. III — Paeonia
    </text>
  </svg>
);

export const OrnamentalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
    <div className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#765B46]/35" />
    <svg width="34" height="18" viewBox="0 0 34 18" fill="none">
      <path d="M2 9 Q17 9 32 9" stroke="#765B46" strokeWidth="0.8" strokeOpacity="0.6" />
      <path d="M11 9 C9 5, 12 3, 15 6 C13 8.5, 11 9, 11 9 Z" fill="#89947A" fillOpacity="0.55" />
      <path d="M23 9 C25 13, 22 15, 19 12 C21 9.5, 23 9, 23 9 Z" fill="#89947A" fillOpacity="0.55" />
      <circle cx="17" cy="9" r="2" fill="#C58F8A" />
    </svg>
    <div className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#765B46]/35" />
  </div>
);
