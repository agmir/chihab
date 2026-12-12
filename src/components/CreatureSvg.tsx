import React from 'react';
import type {CreatureMood, CreatureSpecies, EvolutionStage} from '../types/habipal';

interface CreatureSvgProps {
  species: CreatureSpecies;
  stage: EvolutionStage;
  mood?: CreatureMood;
  equippedHat?: string | null;
  equippedGlasses?: string | null;
  equippedNeck?: string | null;
  bouncing?: boolean;
  size?: number;
  className?: string;
}

const PALETTES: Record<
  CreatureSpecies,
  {primary: string; secondary: string; belly: string; accent: string; stroke: string}
> = {
  cat: {primary: '#F8FAFC', secondary: '#E2E8F0', belly: '#FFFFFF', accent: '#FB7185', stroke: '#334155'},
  dog: {primary: '#FBBF24', secondary: '#D97706', belly: '#FEF3C7', accent: '#0D9488', stroke: '#78350F'},
  lion: {primary: '#FCD34D', secondary: '#D97706', belly: '#FEF9C3', accent: '#B45309', stroke: '#78350F'},
  tiger: {primary: '#FB923C', secondary: '#EA580C', belly: '#FFF7ED', accent: '#1E293B', stroke: '#7C2D12'},
  wolf: {primary: '#94A3B8', secondary: '#475569', belly: '#F1F5F9', accent: '#38BDF8', stroke: '#1E293B'},
  eagle: {primary: '#92400E', secondary: '#78350F', belly: '#FEF3C7', accent: '#F59E0B', stroke: '#451A03'},
  shark: {primary: '#38BDF8', secondary: '#0284C7', belly: '#F0F9FF', accent: '#0D9488', stroke: '#0C4A6E'},
  mouse: {primary: '#CBD5E1', secondary: '#94A3B8', belly: '#F8FAFC', accent: '#FDA4AF', stroke: '#334155'},
  monkey: {primary: '#B45309', secondary: '#78350F', belly: '#FDE68A', accent: '#F59E0B', stroke: '#451A03'},
  apple: {primary: '#EF4444', secondary: '#B91C1C', belly: '#FCA5A5', accent: '#22C55E', stroke: '#7F1D1D'},
  sprout: {primary: '#86EFAC', secondary: '#22C55E', belly: '#DCFCE7', accent: '#10B981', stroke: '#14532D'},
  dragon: {primary: '#34D399', secondary: '#059669', belly: '#FEF3C7', accent: '#F59E0B', stroke: '#064E3B'},
  fox: {primary: '#FB923C', secondary: '#EA580C', belly: '#FFF7ED', accent: '#FDE047', stroke: '#7C2D12'},
  robot: {primary: '#94A3B8', secondary: '#475569', belly: '#E2E8F0', accent: '#14B8A6', stroke: '#1E293B'},
  owl: {primary: '#A78BFA', secondary: '#7C3AED', belly: '#EDE9FE', accent: '#FBBF24', stroke: '#3B0764'},
  whale: {primary: '#38BDF8', secondary: '#0284C7', belly: '#E0F2FE', accent: '#F472B6', stroke: '#0C4A6E'},
  panda: {primary: '#F8FAFC', secondary: '#1E293B', belly: '#FFFFFF', accent: '#22C55E', stroke: '#0F172A'},
  rabbit: {primary: '#FDE68A', secondary: '#F59E0B', belly: '#FFFBEB', accent: '#FB7185', stroke: '#78350F'},
  penguin: {primary: '#334155', secondary: '#1E293B', belly: '#F8FAFC', accent: '#FB923C', stroke: '#0F172A'},
  bear: {primary: '#D97706', secondary: '#92400E', belly: '#FDE68A', accent: '#FBBF24', stroke: '#451A03'},
  duck: {primary: '#FDE047', secondary: '#EAB308', belly: '#FEF9C3', accent: '#EA580C', stroke: '#713F12'},
};

function FaceExpressions({
  mood,
  cx = 100,
  cy = 102,
  eyeSpread = 22,
}: {
  mood: CreatureMood;
  cx?: number;
  cy?: number;
  eyeSpread?: number;
}) {
  const leftX = cx - eyeSpread;
  const rightX = cx + eyeSpread;

  return (
    <g>
      {mood !== 'sad' && (
        <>
          <ellipse cx={leftX - 10} cy={cy + 12} rx="8" ry="4.5" fill="#FDA4AF" opacity={mood === 'happy' ? 0.75 : 0.45} />
          <ellipse cx={rightX + 10} cy={cy + 12} rx="8" ry="4.5" fill="#FDA4AF" opacity={mood === 'happy' ? 0.75 : 0.45} />
        </>
      )}

      {mood === 'sleepy' ? (
        <g stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d={`M ${leftX - 7} ${cy} Q ${leftX} ${cy + 6} ${leftX + 7} ${cy}`} />
          <path d={`M ${rightX - 7} ${cy} Q ${rightX} ${cy + 6} ${rightX + 7} ${cy}`} />
        </g>
      ) : mood === 'happy' ? (
        <g className="animate-pal-blink">
          <ellipse cx={leftX} cy={cy} rx="6.5" ry="8" fill="#0F172A" />
          <ellipse cx={rightX} cy={cy} rx="6.5" ry="8" fill="#0F172A" />
          <circle cx={leftX - 2} cy={cy - 2.5} r="2.3" fill="#FFFFFF" />
          <circle cx={rightX - 2} cy={cy - 2.5} r="2.3" fill="#FFFFFF" />
          <circle cx={leftX + 2} cy={cy + 2.5} r="1.1" fill="#FFFFFF" opacity="0.8" />
          <circle cx={rightX + 2} cy={cy + 2.5} r="1.1" fill="#FFFFFF" opacity="0.8" />
        </g>
      ) : mood === 'sad' ? (
        <g>
          <ellipse cx={leftX} cy={cy + 1} rx="5.5" ry="6.5" fill="#1E293B" />
          <ellipse cx={rightX} cy={cy + 1} rx="5.5" ry="6.5" fill="#1E293B" />
          <circle cx={leftX - 1.5} cy={cy - 1} r="2" fill="#FFFFFF" />
          <circle cx={rightX - 1.5} cy={cy - 1} r="2" fill="#FFFFFF" />
          <path d={`M ${leftX - 8} ${cy - 9} L ${leftX + 5} ${cy - 12}`} stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M ${rightX + 8} ${cy - 9} L ${rightX - 5} ${cy - 12}`} stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ) : (
        <g className="animate-pal-blink">
          <ellipse cx={leftX} cy={cy} rx="6" ry="7.2" fill="#0F172A" />
          <ellipse cx={rightX} cy={cy} rx="6" ry="7.2" fill="#0F172A" />
          <circle cx={leftX - 1.8} cy={cy - 2.2} r="2" fill="#FFFFFF" />
          <circle cx={rightX - 1.8} cy={cy - 2.2} r="2" fill="#FFFFFF" />
        </g>
      )}

      {mood === 'happy' ? (
        <path d={`M ${cx - 9} ${cy + 11} Q ${cx} ${cy + 21} ${cx + 9} ${cy + 11}`} stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : mood === 'sad' ? (
        <path d={`M ${cx - 6} ${cy + 16} Q ${cx} ${cy + 12} ${cx + 6} ${cy + 16}`} stroke="#334155" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      ) : mood === 'sleepy' ? (
        <ellipse cx={cx} cy={cy + 14} rx="4" ry="3" fill="#334155" opacity="0.7" />
      ) : (
        <path d={`M ${cx - 6} ${cy + 12} Q ${cx} ${cy + 17} ${cx + 6} ${cy + 12}`} stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      )}
    </g>
  );
}

function AccessoriesLayer({
  hat,
  glasses,
  neck,
  headY = 66,
  eyeY = 102,
  neckY = 136,
}: {
  hat?: string | null;
  glasses?: string | null;
  neck?: string | null;
  headY?: number;
  eyeY?: number;
  neckY?: number;
}) {
  return (
    <g>
      {neck === 'acc_collar' && (
        <g transform={`translate(100, ${neckY + 2})`}>
          <path d="M -30 -4 Q 0 9 30 -4 L 27 5 Q 0 16 -27 5 Z" fill="#0D9488" stroke="#115E59" strokeWidth="2" />
          <circle cx="0" cy="11" r="6" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
        </g>
      )}
      {neck === 'acc_scarf' && (
        <g transform={`translate(100, ${neckY})`}>
          <path d="M -32 -4 Q 0 10 32 -4 L 28 8 Q 0 19 -28 8 Z" fill="#0D9488" stroke="#115E59" strokeWidth="2" />
          <path d="M 10 4 L 22 28 L 8 30 L 0 8 Z" fill="#14B8A6" stroke="#115E59" strokeWidth="2" />
        </g>
      )}
      {neck === 'acc_bowtie' && (
        <g transform={`translate(100, ${neckY + 4})`}>
          <polygon points="0,0 -18,-9 -18,9" fill="#E11D48" stroke="#881337" strokeWidth="1.8" />
          <polygon points="0,0 18,-9 18,9" fill="#E11D48" stroke="#881337" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="5" fill="#FB7185" stroke="#881337" strokeWidth="1.8" />
        </g>
      )}

      {glasses === 'acc_glasses' && (
        <g transform={`translate(100, ${eyeY})`} stroke="#0F172A" strokeWidth="2.8" fill="rgba(255,255,255,0.22)">
          <circle cx="-22" cy="0" r="13" />
          <circle cx="22" cy="0" r="13" />
          <line x1="-9" y1="-1" x2="9" y2="-1" />
        </g>
      )}
      {glasses === 'acc_sunglasses' && (
        <g transform={`translate(100, ${eyeY})`}>
          <rect x="-37" y="-10" width="29" height="19" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="8" y="-10" width="29" height="19" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <line x1="-8" y1="-2" x2="8" y2="-2" stroke="#334155" strokeWidth="3" />
          <line x1="-32" y1="-5" x2="-24" y2="3" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <line x1="13" y1="-5" x2="21" y2="3" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </g>
      )}

      {hat === 'acc_sunhat' && (
        <g transform={`translate(100, ${headY})`}>
          <ellipse cx="0" cy="4" rx="44" ry="11" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" />
          <path d="M -24 2 Q -22 -22 0 -22 Q 22 -22 24 2 Z" fill="#FCD34D" stroke="#B45309" strokeWidth="2.2" />
          <path d="M -23 -2 Q 0 3 23 -2" stroke="#0D9488" strokeWidth="4.5" fill="none" />
        </g>
      )}
      {hat === 'acc_beanie' && (
        <g transform={`translate(100, ${headY})`}>
          <path d="M -29 6 Q -28 -24 0 -24 Q 28 -24 29 6 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="2.2" />
          <rect x="-31" y="0" width="62" height="12" rx="6" fill="#F43F5E" stroke="#9F1239" strokeWidth="2.2" />
          <circle cx="0" cy="-26" r="7" fill="#FFE4E6" stroke="#9F1239" strokeWidth="2" />
        </g>
      )}
      {hat === 'acc_crown' && (
        <g transform={`translate(100, ${headY - 2})`}>
          <path d="M -24 4 L -28 -18 L -10 -6 L 0 -23 L 10 -6 L 28 -18 L 24 4 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="0" cy="-12" r="3" fill="#0D9488" />
          <circle cx="-16" cy="-5" r="2.2" fill="#E11D48" />
          <circle cx="16" cy="-5" r="2.2" fill="#E11D48" />
        </g>
      )}
    </g>
  );
}

export const CreatureSvg: React.FC<CreatureSvgProps> = ({
  species,
  stage,
  mood = 'happy',
  equippedHat,
  equippedGlasses,
  equippedNeck,
  bouncing = false,
  size = 188,
  className = '',
}) => {
  const pal = PALETTES[species] ?? PALETTES.sprout;
  // Clear visible physical growth from small Stage 1 (0.58) up to full-grown Stage 5 (1.08)
  const bodyScale =
    stage === 1 ? 0.58 : stage === 2 ? 0.72 : stage === 3 ? 0.85 : stage === 4 ? 0.97 : 1.08;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label={`${species} stage ${stage} ${mood}`}
      className={`select-none ${bouncing ? 'animate-pal-bounce' : 'animate-pal-breathe'} ${className}`}
    >
      {/* Stage 5 radiant guardian halo */}
      {stage >= 5 && (
        <g className="animate-pal-float" opacity="0.9">
          <circle cx="100" cy="105" r="78" stroke="#5EEAD4" strokeWidth="2.5" strokeDasharray="6 8" opacity="0.65" />
          <path d="M 32 54 L 35 61 L 42 64 L 35 67 L 32 74 L 29 67 L 22 64 L 29 61 Z" fill="#FBBF24" />
          <path d="M 168 48 L 171 54 L 177 57 L 171 60 L 168 66 L 165 60 L 159 57 L 165 54 Z" fill="#5EEAD4" />
        </g>
      )}

      {/* Stage 4 floating orbs */}
      {stage === 4 && (
        <g className="animate-pal-float" opacity="0.75">
          <circle cx="34" cy="70" r="4.5" fill={pal.accent} />
          <circle cx="166" cy="72" r="4.5" fill={pal.accent} />
        </g>
      )}

      {/* Soft ground shadow scales with growth */}
      <ellipse cx="100" cy="168" rx={42 * bodyScale} ry="9" fill="#0F172A" opacity="0.12" />

      {/* Main creature group scaled from bottom anchor so Stage 1 looks small and grows upward */}
      <g transform={`translate(100, 164) scale(${bodyScale}) translate(-100, -164)`}>
        {/* SPROUT */}
        {species === 'sprout' && (
          <g>
            {stage >= 3 && (
              <>
                <path d="M 52 126 Q 34 114 42 98 Q 58 106 58 124 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
                <path d="M 148 126 Q 166 114 158 98 Q 142 106 142 124 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
              </>
            )}
            <path d="M 54 134 C 50 86 68 64 100 64 C 132 64 150 86 146 134 C 144 154 128 160 100 160 C 72 160 56 154 54 134 Z" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="28" ry="18" fill={pal.belly} opacity="0.7" />
            <path d="M 100 64 C 98 46 84 36 74 42 C 74 56 88 64 100 64 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            {stage >= 2 && (
              <path d="M 100 64 C 102 44 118 32 128 40 C 128 56 112 64 100 64 Z" fill={pal.accent} stroke={pal.stroke} strokeWidth="2.5" />
            )}
            {stage >= 4 && (
              <circle cx="100" cy="40" r="8" fill="#FDE047" stroke={pal.stroke} strokeWidth="2.2" />
            )}
            {stage >= 5 && (
              <g>
                <circle cx="82" cy="54" r="5" fill="#FDA4AF" stroke={pal.stroke} strokeWidth="1.8" />
                <circle cx="118" cy="54" r="5" fill="#FDA4AF" stroke={pal.stroke} strokeWidth="1.8" />
              </g>
            )}
            <FaceExpressions mood={mood} cy={104} />
          </g>
        )}

        {/* CLOUD CAT */}
        {species === 'cat' && (
          <g>
            <path
              d={stage >= 3 ? 'M 140 136 C 174 132 178 96 156 96 C 146 96 146 114 156 114' : 'M 138 140 Q 166 132 160 108'}
              stroke={pal.stroke}
              strokeWidth={stage >= 4 ? '11' : '8'}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={stage >= 3 ? 'M 140 136 C 174 132 178 96 156 96 C 146 96 146 114 156 114' : 'M 138 140 Q 166 132 160 108'}
              stroke={pal.primary}
              strokeWidth={stage >= 4 ? '6.5' : '4.5'}
              strokeLinecap="round"
              fill="none"
            />
            <polygon points="62,78 56,42 84,62" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="138,78 144,42 116,62" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="64,72 60,50 78,63" fill={pal.accent} opacity="0.65" />
            <polygon points="136,72 140,50 122,63" fill={pal.accent} opacity="0.65" />
            <ellipse cx="100" cy="116" rx="46" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="132" rx="26" ry="20" fill={pal.secondary} opacity="0.45" />
            {stage >= 2 && (
              <g stroke={pal.stroke} strokeWidth="2" strokeLinecap="round" opacity="0.6">
                <line x1="58" y1="106" x2="42" y2="102" />
                <line x1="58" y1="112" x2="41" y2="114" />
                <line x1="142" y1="106" x2="158" y2="102" />
                <line x1="142" y1="112" x2="159" y2="114" />
              </g>
            )}
            {stage >= 3 && (
              <path d="M 94 75 L 100 84 L 106 75" stroke={pal.accent} strokeWidth="3" strokeLinecap="round" fill="none" />
            )}
            <FaceExpressions mood={mood} cy={104} />
          </g>
        )}

        {/* SUNNY DOG */}
        {species === 'dog' && (
          <g>
            {/* Wagging tail */}
            <path d="M 138 136 Q 168 126 164 102" stroke={pal.stroke} strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M 138 136 Q 168 126 164 102" stroke={pal.primary} strokeWidth="5.5" strokeLinecap="round" fill="none" />
            {/* Floppy puppy ears */}
            <ellipse cx="56" cy="96" rx="13" ry="24" transform="rotate(14 56 96)" fill={pal.secondary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="144" cy="96" rx="13" ry="24" transform="rotate(-14 144 96)" fill={pal.secondary} stroke={pal.stroke} strokeWidth="3" />
            {/* Body */}
            <ellipse cx="100" cy="116" rx="46" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="28" ry="20" fill={pal.belly} />
            {/* Cute ear spot */}
            <ellipse cx="78" cy="98" rx="14" ry="12" fill={pal.belly} opacity="0.55" />
            {/* Collar tag Stage 3+ */}
            {stage >= 3 && (
              <g>
                <path d="M 70 142 Q 100 152 130 142" stroke={pal.accent} strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cx="100" cy="148" r="5" fill="#FDE047" stroke={pal.stroke} strokeWidth="1.8" />
              </g>
            )}
            <FaceExpressions mood={mood} cy={102} />
            <ellipse cx="100" cy="111" rx="5.5" ry="3.8" fill={pal.stroke} />
          </g>
        )}

        {/* COURAGE LION */}
        {species === 'lion' && (
          <g>
            {/* Lion tail with tuft */}
            <path d="M 138 140 Q 170 134 166 106" stroke={pal.stroke} strokeWidth="6" strokeLinecap="round" fill="none" />
            <ellipse cx="166" cy="102" rx="7" ry="9" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.2" />
            {/* Fluffy mane grows larger across stages 2-5 */}
            {stage >= 2 && (
              <g fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.6">
                <circle cx="100" cy="64" r={stage >= 4 ? 22 : 16} />
                <circle cx="64" cy="80" r={stage >= 4 ? 20 : 14} />
                <circle cx="136" cy="80" r={stage >= 4 ? 20 : 14} />
                <circle cx="56" cy="112" r={stage >= 4 ? 20 : 14} />
                <circle cx="144" cy="112" r={stage >= 4 ? 20 : 14} />
                <circle cx="72" cy="142" r={stage >= 4 ? 18 : 13} />
                <circle cx="128" cy="142" r={stage >= 4 ? 18 : 13} />
              </g>
            )}
            {/* Round ears */}
            <circle cx="66" cy="70" r="13" fill={pal.primary} stroke={pal.stroke} strokeWidth="2.8" />
            <circle cx="134" cy="70" r="13" fill={pal.primary} stroke={pal.stroke} strokeWidth="2.8" />
            <circle cx="66" cy="70" r="6" fill={pal.belly} />
            <circle cx="134" cy="70" r="6" fill={pal.belly} />
            {/* Body */}
            <ellipse cx="100" cy="114" rx="45" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="26" ry="18" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={100} />
            <polygon points="94,108 106,108 100,115" fill={pal.secondary} stroke={pal.stroke} strokeWidth="1.5" />
          </g>
        )}

        {/* MOON WOLF */}
        {species === 'wolf' && (
          <g>
            {/* Bushy tail */}
            <path d="M 136 142 C 176 138 182 94 154 94 C 142 94 136 116 140 132 Z" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <path d="M 164 100 C 173 102 172 116 160 118 C 156 110 158 102 164 100 Z" fill={pal.belly} />
            {/* Pointed wolf ears */}
            <polygon points="62,78 52,36 86,58" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="138,78 148,36 114,58" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="64,70 58,46 78,60" fill={pal.belly} />
            <polygon points="136,70 142,46 122,60" fill={pal.belly} />
            {/* Body */}
            <ellipse cx="100" cy="116" rx="45" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            {/* Wolf cheek fur */}
            <path d="M 55 112 Q 76 110 100 124 Q 124 110 145 112 Q 138 156 100 158 Q 62 156 55 112 Z" fill={pal.belly} />
            {stage >= 3 && (
              <path d="M 96 76 A 6 6 0 1 0 104 82 A 4.5 4.5 0 1 1 96 76 Z" fill={pal.accent} />
            )}
            <FaceExpressions mood={mood} cy={102} />
            <ellipse cx="100" cy="112" rx="4.8" ry="3.4" fill={pal.stroke} />
          </g>
        )}

        {/* NIBBLES MOUSE */}
        {species === 'mouse' && (
          <g>
            {/* Curving thin tail */}
            <path d="M 140 144 C 174 144 176 112 158 108" stroke="#F472B6" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            {/* Big round mouse ears */}
            <circle cx="62" cy="68" r="22" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <circle cx="138" cy="68" r="22" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <circle cx="62" cy="68" r="13" fill={pal.accent} opacity="0.7" />
            <circle cx="138" cy="68" r="13" fill={pal.accent} opacity="0.7" />
            {/* Body */}
            <ellipse cx="100" cy="118" rx="43" ry="42" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="25" ry="18" fill={pal.belly} />
            {stage >= 2 && (
              <g stroke={pal.stroke} strokeWidth="2" strokeLinecap="round" opacity="0.65">
                <line x1="60" y1="108" x2="40" y2="104" />
                <line x1="60" y1="114" x2="40" y2="116" />
                <line x1="140" y1="108" x2="160" y2="104" />
                <line x1="140" y1="114" x2="160" y2="116" />
              </g>
            )}
            <FaceExpressions mood={mood} cy={104} eyeSpread={19} />
            <circle cx="100" cy="112" r="4" fill="#FB7185" stroke={pal.stroke} strokeWidth="1.4" />
          </g>
        )}

        {/* BOUNCY MONKEY */}
        {species === 'monkey' && (
          <g>
            {/* Curly tail */}
            <path d="M 138 140 C 174 136 178 96 156 96 C 146 96 148 112 158 112" stroke={pal.secondary} strokeWidth="7" strokeLinecap="round" fill="none" />
            {/* Big rounded side ears */}
            <circle cx="52" cy="100" r="15" fill={pal.primary} stroke={pal.stroke} strokeWidth="2.8" />
            <circle cx="148" cy="100" r="15" fill={pal.primary} stroke={pal.stroke} strokeWidth="2.8" />
            <circle cx="52" cy="100" r="8" fill={pal.belly} />
            <circle cx="148" cy="100" r="8" fill={pal.belly} />
            {/* Body */}
            <ellipse cx="100" cy="116" rx="45" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            {/* Tan face & belly mask */}
            <ellipse cx="85" cy="99" rx="18" ry="16" fill={pal.belly} />
            <ellipse cx="115" cy="99" rx="18" ry="16" fill={pal.belly} />
            <ellipse cx="100" cy="116" rx="31" ry="22" fill={pal.belly} />
            <ellipse cx="100" cy="142" rx="22" ry="13" fill={pal.belly} opacity="0.85" />
            {/* Head curl tuft (Stage 2+) */}
            {stage >= 2 && (
              <path d="M 98 72 Q 94 56 106 58 Q 104 68 100 72" stroke={pal.stroke} strokeWidth="3.2" strokeLinecap="round" fill="none" />
            )}
            <FaceExpressions mood={mood} cy={100} eyeSpread={18} />
          </g>
        )}

        {/* CRISP APPLE */}
        {species === 'apple' && (
          <g>
            {/* Apple stem */}
            <path d="M 100 72 Q 100 52 108 46" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Leaf */}
            <path d="M 104 58 Q 124 44 134 56 Q 120 68 104 58 Z" fill={pal.accent} stroke="#14532D" strokeWidth="2.2" />
            {stage >= 3 && (
              <path d="M 98 60 Q 78 46 70 58 Q 84 68 98 60 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2.2" />
            )}
            {/* Apple body (starts with youthful green-red blush in Stage 1, ripens glossy crimson!) */}
            <path
              d="M 100 74 C 76 64 52 80 54 114 C 56 146 76 160 100 156 C 124 160 144 146 146 114 C 148 80 124 64 100 74 Z"
              fill={stage === 1 ? '#FB7185' : pal.primary}
              stroke={pal.stroke}
              strokeWidth="3"
            />
            {/* Gloss shine */}
            <ellipse cx="74" cy="92" rx="7" ry="13" transform="rotate(20 74 92)" fill="#FFFFFF" opacity="0.35" />
            {stage >= 4 && (
              <circle cx="128" cy="60" r="5" fill="#FDE047" stroke={pal.stroke} strokeWidth="1.6" />
            )}
            <FaceExpressions mood={mood} cy={110} />
          </g>
        )}

        {/* EMBER DRAGON */}
        {species === 'dragon' && (
          <g>
            {stage >= 2 && (
              <g>
                <path
                  d={stage >= 4 ? 'M 58 106 L 22 72 Q 30 108 54 124 Z' : 'M 60 112 L 36 90 Q 40 114 58 126 Z'}
                  fill={pal.accent}
                  stroke={pal.stroke}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d={stage >= 4 ? 'M 142 106 L 178 72 Q 170 108 146 124 Z' : 'M 140 112 L 164 90 Q 160 114 142 126 Z'}
                  fill={pal.accent}
                  stroke={pal.stroke}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </g>
            )}
            <path d="M 136 142 Q 168 136 164 114" stroke={pal.secondary} strokeWidth="9" strokeLinecap="round" fill="none" />
            {stage >= 3 && <circle cx="164" cy="112" r="6" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />}
            <polygon points="72,68 62,44 84,60" fill={pal.accent} stroke={pal.stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="128,68 138,44 116,60" fill={pal.accent} stroke={pal.stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="100" cy="114" rx="45" ry="46" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="132" rx="28" ry="22" fill={pal.belly} />
            {stage >= 4 && (
              <path d="M 88 124 L 112 124 M 86 135 L 114 135" stroke={pal.accent} strokeWidth="2" opacity="0.6" />
            )}
            <FaceExpressions mood={mood} cy={100} />
          </g>
        )}

        {/* MEADOW FOX */}
        {species === 'fox' && (
          <g>
            <path d="M 136 144 C 174 140 182 96 154 96 C 142 96 136 116 140 132 Z" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <path d="M 164 102 C 174 104 172 118 160 120 C 156 112 158 104 164 102 Z" fill={pal.belly} />
            <polygon points="64,76 52,36 86,58" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="136,76 148,36 114,58" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="65,68 58,46 80,58" fill={pal.stroke} opacity="0.75" />
            <polygon points="135,68 142,46 120,58" fill={pal.stroke} opacity="0.75" />
            <ellipse cx="100" cy="116" rx="45" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <path d="M 56 112 Q 78 108 100 124 Q 122 108 144 112 Q 138 156 100 158 Q 62 156 56 112 Z" fill={pal.belly} />
            {stage >= 3 && (
              <circle cx="100" cy="76" r="5" fill={pal.accent} stroke={pal.stroke} strokeWidth="1.8" />
            )}
            <FaceExpressions mood={mood} cy={102} />
            <ellipse cx="100" cy="112" rx="4.5" ry="3.2" fill={pal.stroke} />
          </g>
        )}

        {/* BLEEP BOT */}
        {species === 'robot' && (
          <g>
            <line x1="100" y1="64" x2="100" y2="42" stroke={pal.stroke} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="100" cy="38" r={stage >= 3 ? 8 : 6} fill={pal.accent} stroke={pal.stroke} strokeWidth="2.5" />
            <rect x="46" y="96" width="12" height="24" rx="5" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <rect x="142" y="96" width="12" height="24" rx="5" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <rect x="54" y="64" width="92" height="92" rx="28" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <rect x="65" y="78" width="70" height="48" rx="16" fill="#CCFBF1" stroke={pal.stroke} strokeWidth="2.5" />
            <circle cx="100" cy="140" r={stage >= 2 ? 9 : 6} fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />
            <FaceExpressions mood={mood} cy={100} eyeSpread={19} />
          </g>
        )}

        {/* STARLIGHT OWL */}
        {species === 'owl' && (
          <g>
            <path d="M 55 104 Q 36 122 54 144 Q 64 134 62 114 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <path d="M 145 104 Q 164 122 146 144 Q 136 134 138 114 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <polygon points="66,70 58,46 82,62" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <polygon points="134,70 142,46 118,62" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <ellipse cx="100" cy="114" rx="46" ry="46" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="28" ry="22" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={100} />
            <polygon points="95,108 105,108 100,117" fill={pal.accent} stroke={pal.stroke} strokeWidth="1.5" />
          </g>
        )}

        {/* BREEZE WHALE */}
        {species === 'whale' && (
          <g>
            <path d="M 142 132 Q 170 120 174 102 Q 158 104 152 116 Q 166 132 172 144 Q 152 144 142 132 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            {stage >= 2 && (
              <g fill="#BAE6FD" stroke={pal.stroke} strokeWidth="1.8">
                <circle cx="94" cy="52" r="5" />
                <circle cx="107" cy="48" r="6" />
              </g>
            )}
            <ellipse cx="100" cy="116" rx="48" ry="42" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <path d="M 56 124 Q 100 116 144 124 Q 136 156 100 158 Q 64 156 56 124 Z" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={102} />
          </g>
        )}

        {/* BAMBOO PANDA */}
        {species === 'panda' && (
          <g>
            <circle cx="64" cy="70" r="15" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <circle cx="136" cy="70" r="15" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <ellipse cx="100" cy="116" rx="46" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="78" cy="102" rx="13" ry="11" transform="rotate(-15 78 102)" fill={pal.secondary} opacity="0.85" />
            <ellipse cx="122" cy="102" rx="13" ry="11" transform="rotate(15 122 102)" fill={pal.secondary} opacity="0.85" />
            <FaceExpressions mood={mood} cy={102} />
            <ellipse cx="100" cy="111" rx="4.5" ry="3" fill={pal.secondary} />
          </g>
        )}

        {/* CLOVER RABBIT */}
        {species === 'rabbit' && (
          <g>
            <ellipse cx="78" cy="50" rx="11" ry="28" transform="rotate(-8 78 50)" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="122" cy="50" rx="11" ry="28" transform="rotate(8 122 50)" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="78" cy="52" rx="5.5" ry="18" transform="rotate(-8 78 52)" fill={pal.accent} opacity="0.65" />
            <ellipse cx="122" cy="52" rx="5.5" ry="18" transform="rotate(8 122 52)" fill={pal.accent} opacity="0.65" />
            <circle cx="146" cy="138" r="10" fill="#FFFFFF" stroke={pal.stroke} strokeWidth="2.5" />
            <ellipse cx="100" cy="118" rx="44" ry="42" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="25" ry="18" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={104} />
            <ellipse cx="100" cy="112" rx="4" ry="3" fill={pal.accent} />
          </g>
        )}

        {/* PEBBLE PENGUIN */}
        {species === 'penguin' && (
          <g>
            <path d="M 54 110 Q 38 128 54 144 Q 64 134 62 116 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <path d="M 146 110 Q 162 128 146 144 Q 136 134 138 116 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <ellipse cx="82" cy="158" rx="11" ry="5" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />
            <ellipse cx="118" cy="158" rx="11" ry="5" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />
            <ellipse cx="100" cy="114" rx="45" ry="46" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <path d="M 66 102 C 66 84 86 84 100 96 C 114 84 134 84 134 102 C 138 136 122 154 100 154 C 78 154 62 136 66 102 Z" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={102} />
            <polygon points="94,108 106,108 100,116" fill={pal.accent} stroke={pal.stroke} strokeWidth="1.5" />
          </g>
        )}

        {/* HONEY BEAR */}
        {species === 'bear' && (
          <g>
            <circle cx="65" cy="72" r="14" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <circle cx="135" cy="72" r="14" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <circle cx="65" cy="72" r="7" fill={pal.belly} />
            <circle cx="135" cy="72" r="7" fill={pal.belly} />
            <ellipse cx="100" cy="116" rx="46" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="116" rx="22" ry="15" fill={pal.belly} />
            <ellipse cx="100" cy="140" rx="26" ry="14" fill={pal.belly} opacity="0.7" />
            <FaceExpressions mood={mood} cy={100} />
            <ellipse cx="100" cy="111" rx="5" ry="3.5" fill={pal.stroke} />
          </g>
        )}

        {/* PUDDLE DUCK */}
        {species === 'duck' && (
          <g>
            {stage >= 2 && (
              <path d="M 96 68 Q 92 52 104 54 Q 108 62 102 68" fill={pal.primary} stroke={pal.stroke} strokeWidth="2.5" />
            )}
            <path d="M 55 112 Q 38 126 56 140 Q 64 132 62 118 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <path d="M 145 112 Q 162 126 144 140 Q 136 132 138 118 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <ellipse cx="84" cy="158" rx="10" ry="5" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />
            <ellipse cx="116" cy="158" rx="10" ry="5" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />
            <ellipse cx="100" cy="116" rx="45" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="134" rx="26" ry="18" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={98} />
            <ellipse cx="100" cy="111" rx="12" ry="6" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" />
          </g>
        )}

        {/* STRIPED TIGER (Predator) */}
        {species === 'tiger' && (
          <g>
            <path d="M 136 144 Q 168 140 164 114" stroke={pal.primary} strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="65" cy="70" r="14" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <circle cx="135" cy="70" r="14" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <circle cx="65" cy="70" r="6.5" fill={pal.belly} />
            <circle cx="135" cy="70" r="6.5" fill={pal.belly} />
            <ellipse cx="100" cy="116" rx="46" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="133" rx="26" ry="18" fill={pal.belly} />
            {/* Tiger stripes grow bolder with evolution stages */}
            <path d="M 94 74 L 94 86 M 100 72 L 100 88 M 106 74 L 106 86" stroke={pal.accent} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 56 106 L 70 108 M 58 118 L 72 117" stroke={pal.accent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 144 106 L 130 108 M 142 118 L 128 117" stroke={pal.accent} strokeWidth="3" strokeLinecap="round" />
            {stage >= 3 && (
              <path d="M 60 130 L 72 128 M 140 130 L 128 128" stroke={pal.accent} strokeWidth="2.8" strokeLinecap="round" />
            )}
            <FaceExpressions mood={mood} cy={101} />
            <polygon points="95,109 105,109 100,115" fill={pal.stroke} />
          </g>
        )}

        {/* SKY EAGLE (Predator) */}
        {species === 'eagle' && (
          <g>
            <path
              d={stage >= 3 ? 'M 54 104 L 22 78 Q 30 116 56 130 Z' : 'M 56 110 Q 34 122 54 142 Z'}
              fill={pal.secondary}
              stroke={pal.stroke}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d={stage >= 3 ? 'M 146 104 L 178 78 Q 170 116 144 130 Z' : 'M 144 110 Q 166 122 146 142 Z'}
              fill={pal.secondary}
              stroke={pal.stroke}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {stage >= 2 && (
              <path d="M 88 68 L 96 46 L 104 60 L 112 46 L 116 70 Z" fill={pal.belly} stroke={pal.stroke} strokeWidth="2.2" strokeLinejoin="round" />
            )}
            <ellipse cx="100" cy="116" rx="45" ry="44" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <ellipse cx="100" cy="100" rx="34" ry="28" fill={pal.belly} />
            <ellipse cx="100" cy="139" rx="26" ry="15" fill={pal.belly} opacity="0.85" />
            <FaceExpressions mood={mood} cy={97} />
            <path d="M 94 106 L 106 106 L 100 118 Z" fill={pal.accent} stroke={pal.stroke} strokeWidth="2" strokeLinejoin="round" />
          </g>
        )}

        {/* REEF SHARK (Predator) */}
        {species === 'shark' && (
          <g>
            {/* Dorsal fin grows taller across stages */}
            <path
              d={stage >= 3 ? 'M 86 74 Q 98 34 118 68 Z' : 'M 88 76 Q 98 52 112 72 Z'}
              fill={pal.secondary}
              stroke={pal.stroke}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Tail fin */}
            <path d="M 142 128 L 172 106 L 164 128 L 172 148 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" strokeLinejoin="round" />
            {/* Side flippers */}
            <path d="M 55 118 Q 36 130 52 142 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <path d="M 145 118 Q 164 130 148 142 Z" fill={pal.secondary} stroke={pal.stroke} strokeWidth="2.5" />
            <ellipse cx="100" cy="116" rx="46" ry="43" fill={pal.primary} stroke={pal.stroke} strokeWidth="3" />
            <path d="M 60 120 Q 100 110 140 120 Q 134 156 100 158 Q 66 156 60 120 Z" fill={pal.belly} />
            <FaceExpressions mood={mood} cy={100} />
            {mood === 'happy' && (
              <path d="M 94 116 L 97 120 L 100 116 L 103 120 L 106 116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
            )}
          </g>
        )}

        {/* Sleepy floating Zzz */}
        {mood === 'sleepy' && (
          <g fill="#64748B" fontWeight="700" fontSize="14">
            <text x="148" y="64" opacity="0.85">z</text>
            <text x="160" y="50" fontSize="18" opacity="0.65">z</text>
          </g>
        )}

        {/* Accessories rendered on top */}
        <AccessoriesLayer
          hat={equippedHat}
          glasses={equippedGlasses}
          neck={equippedNeck}
          headY={species === 'sprout' || species === 'apple' ? 58 : 62}
          eyeY={species === 'robot' ? 100 : 102}
          neckY={140}
        />
      </g>
    </svg>
  );
};
