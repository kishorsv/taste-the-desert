import { useId } from 'react'
import type { HorizontalTone } from '../../data/content'

export type PlateMotif = 'cactus' | 'fruit' | 'ice' | 'pour' | 'glass' | 'sprig' | 'horizon'

type LandscapePlateProps = {
  tone?: HorizontalTone
  motif?: PlateMotif
  className?: string
  ariaLabel?: string | null
}

/** sky-top, sky-bottom, bloom, ground-front */
const PALETTE: Record<HorizontalTone, [string, string, string, string]> = {
  sand: ['#1A120E', '#6B5030', '#E4B87A', '#100A08'],
  dusk: ['#0E0809', '#5C2A18', '#FF8A4C', '#0C0708'],
  magenta: ['#0D0709', '#57142F', '#FF3D77', '#0B0608'],
  ink: ['#07080B', '#101822', '#8FC4E8', '#06070A'],
  rose: ['#100709', '#5E2438', '#FF9EC0', '#0C0608'],
  lime: ['#080A07', '#26361A', '#B8D97A', '#060705'],
  dawn: ['#0A0708', '#7A4522', '#FFC07A', '#0C0708'],
  night: ['#070506', '#14100F', '#8FA9C8', '#060506'],
}

/**
 * Colour-graded cinematic plate used as the visual for every story panel.
 * A blown-out horizon, layered ground silhouettes and a single motif object —
 * the same recipe a product film would use for a transition frame.
 */
export function LandscapePlate({ tone = 'sand', motif = 'horizon', className, ariaLabel = null }: LandscapePlateProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${name}-${uid}`
  const [skyTop, skyBottom, bloom, ground] = PALETTE[tone]

  return (
    <svg
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel ?? undefined}
      aria-hidden={ariaLabel ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyTop} />
          <stop offset="0.62" stopColor={skyBottom} />
          <stop offset="1" stopColor={ground} />
        </linearGradient>
        <radialGradient id={id('bloom')} cx="50%" cy="62%" r="52%">
          <stop offset="0" stopColor={bloom} stopOpacity="0.55" />
          <stop offset="0.5" stopColor={bloom} stopOpacity="0.14" />
          <stop offset="1" stopColor={bloom} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('floor')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ground} stopOpacity="0.98" />
          <stop offset="1" stopColor="#050304" />
        </linearGradient>
        <linearGradient id={id('rim')} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor={bloom} stopOpacity="0.9" />
          <stop offset="0.55" stopColor={bloom} stopOpacity="0.2" />
          <stop offset="1" stopColor={bloom} stopOpacity="0" />
        </linearGradient>
        <filter id={id('blur')} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
      </defs>

      <rect width="1000" height="700" fill={`url(#${id('sky')})`} />
      <rect width="1000" height="700" fill={`url(#${id('bloom')})`} />
      <ellipse cx="500" cy="452" rx="330" ry="46" fill={bloom} opacity="0.24" filter={`url(#${id('blur')})`} />

      {/* Ground */}
      <path d="M0 448 C 180 420 330 462 500 452 C 680 442 820 470 1000 446 L1000 700 L0 700 Z" fill={`url(#${id('floor')})`} />
      <path
        d="M0 528 C 220 496 420 542 640 528 C 800 518 920 538 1000 528 L1000 700 L0 700 Z"
        fill="#070506"
        opacity="0.92"
      />

      {/* Motif */}
      <g
        transform="translate(500 470)"
        fill="#08060700"
        stroke={`url(#${id('rim')})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        {motif === 'horizon' ? (
          <ellipse rx="230" ry="10" fill="#000" opacity="0.5" />
        ) : null}

        {motif === 'cactus' ? (
          <g transform="translate(0 -140) scale(0.62)">
            <ellipse cx="10" cy="120" rx="300" ry="14" fill="#000" opacity="0.55" stroke="none" />
            <ellipse cx="0" cy="0" rx="74" ry="108" fill="#0B0908" />
            <ellipse cx="-104" cy="-46" rx="58" ry="86" fill="#0B0908" transform="rotate(-16 -104 -46)" />
            <ellipse cx="104" cy="-30" rx="54" ry="82" fill="#0B0908" transform="rotate(14 104 -30)" />
            <ellipse cx="-52" cy="-166" rx="46" ry="70" fill="#0B0908" transform="rotate(-8 -52 -166)" />
            <ellipse cx="0" cy="-236" rx="34" ry="52" fill="#0B0908" />
          </g>
        ) : null}

        {motif === 'fruit' ? (
          <g transform="translate(0 -170)">
            <ellipse cy="168" rx="160" ry="12" fill="#000" opacity="0.55" stroke="none" />
            <ellipse rx="86" ry="112" fill="#120A0C" />
            <ellipse cx="-118" cy="34" rx="60" ry="78" fill="#120A0C" transform="rotate(-14 -118 34)" />
            <circle cx="112" cy="72" r="60" fill="#120A0C" />
          </g>
        ) : null}

        {motif === 'ice' ? (
          <g transform="translate(0 -96)">
            <ellipse cy="106" rx="180" ry="12" fill="#000" opacity="0.5" stroke="none" />
            <rect x="-140" y="-14" width="120" height="112" rx="16" fill="#0C1016" />
            <rect x="4" y="-42" width="104" height="98" rx="14" fill="#0C1016" transform="rotate(12 56 7)" />
            <rect x="-36" y="-118" width="88" height="84" rx="12" fill="#0C1016" transform="rotate(-9 -36 -76)" />
          </g>
        ) : null}

        {motif === 'pour' ? (
          <g transform="translate(0 -140)">
            <ellipse cy="152" rx="120" ry="11" fill="#000" opacity="0.5" stroke="none" />
            <path d="M-44 -168 C -30 -80 -14 -30 -6 22" fill="none" strokeWidth="9" />
            <path d="M-16 34 C -22 78 -8 118 -2 150" fill="none" strokeWidth="4" />
            <path d="M-86 22 L86 22 L74 146 A18 18 0 0 1 56 162 L-56 162 A18 18 0 0 1 -74 146 Z" fill="#0B0908" />
          </g>
        ) : null}

        {motif === 'glass' ? (
          <g transform="translate(0 -150)">
            <ellipse cy="164" rx="118" ry="12" fill="#000" opacity="0.55" stroke="none" />
            <path d="M-78 -6 L78 -6 L66 152 A20 20 0 0 1 46 170 L-46 170 A20 20 0 0 1 -66 152 Z" fill="#0B0908" />
            <ellipse cy="-6" rx="78" ry="14" fill="#0B0908" />
            <circle cx="86" cy="-14" r="40" fill="#0B0908" />
          </g>
        ) : null}

        {motif === 'sprig' ? (
          <g transform="translate(0 -110)" fill="none" strokeWidth="3">
            <ellipse cy="120" rx="170" ry="12" fill="#000" opacity="0.4" stroke="none" />
            <path d="M0 116 C -6 -20 -20 -100 -66 -170" />
            <path d="M-24 -60 C -70 -74 -96 -66 -122 -44" />
            <path d="M-40 -112 C -84 -134 -112 -128 -140 -108" />
            <path d="M-12 -6 C 34 -22 60 -12 84 12" />
            <path d="M-30 -84 C 16 -104 48 -98 76 -76" />
          </g>
        ) : null}
      </g>
    </svg>
  )
}

