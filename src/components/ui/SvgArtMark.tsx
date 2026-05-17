import { useId } from 'react';

interface SvgArtMarkProps {
  size?: number;
  className?: string;
  title?: string;
  decorative?: boolean;
  animated?: boolean;
}

export function SvgArtMark({
  size = 64,
  className = '',
  title,
  decorative = true,
  animated = true,
}: SvgArtMarkProps) {
  const uid = useId();
  const strokeId = `umz-stroke-${uid}`;
  const orbId = `umz-orb-${uid}`;

  const ariaProps = decorative
    ? { 'aria-hidden': true as const, role: 'presentation' as const }
    : { role: 'img' as const, 'aria-label': title ?? 'Ummmmmz mark' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...ariaProps}
    >
      {!decorative && title && <title>{title}</title>}

      <defs>
        <linearGradient id={strokeId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="50%" stopColor="var(--color-accent-mid)" />
          <stop offset="100%" stopColor="var(--color-accent-2)" />
        </linearGradient>
        <radialGradient id={orbId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-accent-mid)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="50" cy="50" r="46" stroke={`url(#${strokeId})`} strokeWidth="0.8" strokeOpacity="0.35" />

      <g
        style={
          animated
            ? { transformOrigin: '50px 50px', animation: 'umz-spin 18s linear infinite' }
            : undefined
        }
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          stroke={`url(#${strokeId})`}
          strokeWidth="1.2"
          strokeDasharray="2 6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      <g
        style={
          animated
            ? { transformOrigin: '50px 50px', animation: 'umz-spin-rev 28s linear infinite' }
            : undefined
        }
      >
        <circle
          cx="50"
          cy="14"
          r="2.2"
          fill="var(--color-accent-mid)"
        />
      </g>

      <path
        d="M30 28 C 30 56, 38 70, 50 70 C 62 70, 70 56, 70 28"
        stroke={`url(#${strokeId})`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={
          animated
            ? {
                strokeDasharray: 160,
                strokeDashoffset: 160,
                animation: 'umz-draw 2.4s ease-out 0.2s forwards',
              }
            : undefined
        }
      />

      <circle cx="50" cy="50" r="22" fill={`url(#${orbId})`} opacity="0.35" />
    </svg>
  );
}
