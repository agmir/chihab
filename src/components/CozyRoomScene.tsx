import React from 'react';
import type {RoomThemeId} from '../types/habipal';

interface CozyRoomSceneProps {
  theme: RoomThemeId;
  activeDecor?: string[];
  children: React.ReactNode;
}

export const CozyRoomScene: React.FC<CozyRoomSceneProps> = ({
  theme,
  activeDecor = [],
  children,
}) => {
  const bgMap: Record<RoomThemeId, string> = {
    meadow: 'from-teal-50 via-emerald-50/70 to-sky-50 dark:from-slate-900 dark:via-teal-950/60 dark:to-slate-900',
    forest: 'from-emerald-100/80 via-green-50 to-teal-50 dark:from-slate-950 dark:via-emerald-950/70 dark:to-slate-900',
    savanna: 'from-amber-100/80 via-orange-50 to-yellow-50 dark:from-stone-950 dark:via-amber-950/60 dark:to-slate-900',
    loft: 'from-indigo-950 via-slate-900 to-slate-950 text-white',
    study: 'from-amber-50 via-stone-50 to-emerald-50/50 dark:from-stone-900 dark:via-slate-900 dark:to-stone-950',
    blossom: 'from-rose-50 via-pink-50/70 to-slate-50 dark:from-slate-900 dark:via-rose-950/40 dark:to-slate-900',
    twilight: 'from-amber-950/90 via-slate-900 to-indigo-950 text-white',
    lagoon: 'from-sky-100 via-cyan-50 to-teal-50 dark:from-slate-950 dark:via-sky-950/70 dark:to-teal-950/60',
  };

  const hasDecor = (id: string) => activeDecor.includes(id);

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-gradient-to-b ${bgMap[theme]} p-5`}>
      {/* Habitat Environment Inline SVG Backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {theme === 'meadow' && (
          <g>
            <circle cx="340" cy="46" r="24" fill="#FDE68A" opacity="0.65" />
            <path d="M 0 185 Q 110 155 210 182 Q 310 205 400 176 L 400 240 L 0 240 Z" fill="#A7F3D0" opacity="0.55" />
            <path d="M 0 202 Q 140 184 260 204 Q 340 215 400 196 L 400 240 L 0 240 Z" fill="#6EE7B7" opacity="0.45" />
            <circle cx="62" cy="195" r="4" fill="#FBBF24" opacity="0.7" />
            <circle cx="76" cy="204" r="3" fill="#FDA4AF" opacity="0.7" />
            <circle cx="332" cy="202" r="4" fill="#FDE047" opacity="0.7" />
          </g>
        )}

        {theme === 'forest' && (
          <g>
            <polygon points="36,192 58,112 80,192" fill="#15803D" opacity="0.28" />
            <polygon points="64,192 90,94 116,192" fill="#166534" opacity="0.22" />
            <polygon points="300,192 328,96 356,192" fill="#15803D" opacity="0.26" />
            <polygon points="338,192 362,120 386,192" fill="#166534" opacity="0.22" />
            <path d="M 0 188 Q 130 168 250 186 Q 330 198 400 180 L 400 240 L 0 240 Z" fill="#86EFAC" opacity="0.48" />
            <circle cx="322" cy="46" r="20" fill="#FEF08A" opacity="0.5" />
          </g>
        )}

        {theme === 'savanna' && (
          <g>
            <circle cx="332" cy="54" r="28" fill="#F59E0B" opacity="0.45" />
            <path d="M 52 184 L 52 122 M 52 134 Q 30 120 18 122 M 52 130 Q 72 118 88 120" stroke="#92400E" strokeWidth="3.5" opacity="0.35" strokeLinecap="round" />
            <ellipse cx="52" cy="116" rx="40" ry="11" fill="#65A30D" opacity="0.32" />
            <path d="M 0 184 Q 120 165 240 182 Q 330 194 400 178 L 400 240 L 0 240 Z" fill="#FDE68A" opacity="0.55" />
            <path d="M 0 202 Q 160 190 290 206 L 400 196 L 400 240 L 0 240 Z" fill="#FCD34D" opacity="0.4" />
          </g>
        )}

        {theme === 'loft' && (
          <g>
            <circle cx="72" cy="40" r="1.8" fill="#E0E7FF" opacity="0.8" />
            <circle cx="144" cy="28" r="1.4" fill="#E0E7FF" opacity="0.7" />
            <circle cx="290" cy="36" r="2" fill="#FDE68A" opacity="0.8" />
            <circle cx="352" cy="64" r="1.5" fill="#E0E7FF" opacity="0.7" />
            <path d="M 326 42 A 16 16 0 1 0 344 58 A 12 12 0 1 1 326 42 Z" fill="#FDE68A" opacity="0.85" />
            <rect x="0" y="192" width="400" height="48" fill="#1E293B" opacity="0.8" />
            <line x1="0" y1="192" x2="400" y2="192" stroke="#334155" strokeWidth="2" />
          </g>
        )}

        {theme === 'study' && (
          <g>
            <rect x="26" y="28" width="76" height="86" rx="10" fill="#E0F2FE" opacity="0.45" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="64" y1="28" x2="64" y2="114" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="26" y1="70" x2="102" y2="70" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="296" y="54" width="78" height="8" rx="4" fill="#D97706" opacity="0.35" />
            <circle cx="318" cy="44" r="7" fill="#0D9488" opacity="0.45" />
            <ellipse cx="348" cy="48" rx="10" ry="6" fill="#F59E0B" opacity="0.45" />
            <rect x="0" y="194" width="400" height="46" fill="#FDE68A" opacity="0.25" />
          </g>
        )}

        {theme === 'blossom' && (
          <g>
            <path d="M 0 190 Q 150 165 280 190 Q 350 202 400 185 L 400 240 L 0 240 Z" fill="#FBCFE8" opacity="0.4" />
            <ellipse cx="64" cy="48" rx="5" ry="3" transform="rotate(24 64 48)" fill="#FDA4AF" opacity="0.7" />
            <ellipse cx="148" cy="72" rx="4" ry="2.5" transform="rotate(-18 148 72)" fill="#F9A8D4" opacity="0.7" />
            <ellipse cx="318" cy="58" rx="5" ry="3" transform="rotate(32 318 58)" fill="#FDA4AF" opacity="0.7" />
            <ellipse cx="272" cy="96" rx="4" ry="2.5" transform="rotate(-28 272 96)" fill="#F9A8D4" opacity="0.6" />
          </g>
        )}

        {theme === 'twilight' && (
          <g>
            <circle cx="310" cy="78" r="28" fill="#F59E0B" opacity="0.45" />
            <circle cx="310" cy="78" r="44" fill="#FBBF24" opacity="0.16" />
            <circle cx="88" cy="42" r="2" fill="#FDE68A" opacity="0.75" />
            <circle cx="176" cy="34" r="1.6" fill="#E0E7FF" opacity="0.65" />
            <path d="M 0 192 Q 140 176 260 194 Q 340 204 400 188 L 400 240 L 0 240 Z" fill="#1E293B" opacity="0.78" />
          </g>
        )}

        {theme === 'lagoon' && (
          <g>
            <circle cx="334" cy="48" r="22" fill="#FEF08A" opacity="0.7" />
            <path d="M 0 172 Q 100 156 200 172 Q 300 186 400 168 L 400 240 L 0 240 Z" fill="#38BDF8" opacity="0.28" />
            <path d="M 0 192 Q 110 178 220 194 Q 320 206 400 188 L 400 240 L 0 240 Z" fill="#BAE6FD" opacity="0.48" />
            <ellipse cx="64" cy="208" rx="16" ry="5" fill="#FDE68A" opacity="0.7" />
          </g>
        )}

        {/* Customizable Habitat Decorations placed neatly around the companion */}
        {hasDecor('decor_lanterns') && (
          <g opacity="0.9">
            <path d="M 0 18 Q 100 44 200 24 Q 300 44 400 18" stroke="#F59E0B" strokeWidth="1.5" fill="none" opacity="0.6" />
            <circle cx="54" cy="28" r="4.5" fill="#FDE047" />
            <circle cx="128" cy="32" r="4" fill="#FBBF24" />
            <circle cx="272" cy="32" r="4" fill="#FBBF24" />
            <circle cx="346" cy="28" r="4.5" fill="#FDE047" />
          </g>
        )}

        {hasDecor('decor_hammock') && (
          <g opacity="0.85">
            <path d="M 284 72 Q 332 108 384 70" stroke="#0D9488" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M 284 72 Q 332 104 384 70" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        )}

        {hasDecor('decor_perch') && (
          <g opacity="0.88">
            <rect x="26" y="148" width="46" height="8" rx="3" fill="#B45309" />
            <rect x="44" y="156" width="10" height="44" rx="2" fill="#92400E" />
            <rect x="34" y="196" width="32" height="7" rx="3" fill="#78350F" />
          </g>
        )}

        {hasDecor('decor_fern') && (
          <g opacity="0.9">
            <rect x="328" y="176" width="24" height="22" rx="4" fill="#D97706" />
            <path d="M 340 176 Q 326 154 318 164 Q 330 176 340 176 Z" fill="#16A34A" />
            <path d="M 340 176 Q 340 148 344 150 Q 348 164 340 176 Z" fill="#22C55E" />
            <path d="M 340 176 Q 354 154 362 164 Q 350 176 340 176 Z" fill="#15803D" />
          </g>
        )}

        {hasDecor('decor_cushion') && (
          <g opacity="0.9">
            <ellipse cx="80" cy="204" rx="34" ry="11" fill="#14B8A6" />
            <ellipse cx="80" cy="201" rx="26" ry="7" fill="#5EEAD4" />
          </g>
        )}

        {hasDecor('decor_waterbowl') && (
          <g opacity="0.95">
            <path d="M 294 202 L 324 202 L 320 214 L 298 214 Z" fill="#0284C7" />
            <ellipse cx="309" cy="202" rx="15" ry="4" fill="#BAE6FD" />
          </g>
        )}

        {hasDecor('decor_toys') && (
          <g opacity="0.95">
            <circle cx="122" cy="212" r="9" fill="#EA580C" />
            <path d="M 115 208 Q 122 214 129 208" stroke="#FEF3C7" strokeWidth="1.8" fill="none" />
            <circle cx="272" cy="215" r="6" fill="#FBBF24" />
          </g>
        )}

        {hasDecor('decor_fountain') && (
          <g opacity="0.92">
            <ellipse cx="356" cy="206" rx="22" ry="7" fill="#94A3B8" />
            <ellipse cx="356" cy="204" rx="16" ry="4.5" fill="#38BDF8" />
            <path d="M 356 202 Q 350 184 344 196 M 356 202 Q 362 184 368 196" stroke="#7DD3FC" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        )}
      </svg>

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export const ConfettiBurst: React.FC<{active: boolean}> = ({active}) => {
  if (!active) return null;
  const pieces = [
    {left: '12%', color: '#14B8A6', delay: '0ms'},
    {left: '24%', color: '#F59E0B', delay: '60ms'},
    {left: '38%', color: '#38BDF8', delay: '120ms'},
    {left: '52%', color: '#FB7185', delay: '40ms'},
    {left: '66%', color: '#34D399', delay: '90ms'},
    {left: '78%', color: '#A78BFA', delay: '140ms'},
    {left: '88%', color: '#FBBF24', delay: '20ms'},
  ];

  return (
    <div className="pointer-events-none absolute inset-x-0 top-4 z-20 overflow-hidden h-36" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          style={{left: p.left, backgroundColor: p.color, animationDelay: p.delay}}
          className="absolute top-0 h-2.5 w-2.5 rounded-sm animate-confetti"
        />
      ))}
    </div>
  );
};
