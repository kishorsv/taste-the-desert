import { useId } from 'react'

export type BackdropTone = 'night' | 'dawn' | 'dusk'

type DesertBackdropProps = {
  tone?: BackdropTone
  className?: string
  /** Draws a low, dim sun disc on the horizon. */
  sun?: boolean
}

/** Deterministic star field — stable across renders and SSR-safe. */
const STARS = Array.from({ length: 84 }, (_, i) => {
  const a = Math.sin(i * 12.9898 + 4.1) * 43758.5453
  const b = Math.sin(i * 78.233 + 1.7) * 12345.6789
  const c = Math.sin(i * 39.425 + 9.3) * 9876.5432
  const fx = a - Math.floor(a)
  const fy = b - Math.floor(b)
  const fr = c - Math.floor(c)
  return {
    cx: fx * 1600,
    cy: fy * 520,
    r: 0.6 + fr * 1.5,
    o: 0.18 + fr * 0.55,
  }
})

const SKY: Record<BackdropTone, [string, string, string]> = {
  night: ['#070506', '#0E0A0A', '#2A1611'],
  dawn: ['#0A0708', '#1E100F', '#6B3520'],
  dusk: ['#0B0709', '#25100F', '#8A3A22'],
}

/**
 * The cinematic desert environment used behind the hero and every section
 * transition: layered sky, atmospheric bloom, drifting haze, silhouetted dunes.
 */
export function DesertBackdrop({ tone = 'night', className, sun = false }: DesertBackdropProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${name}-${uid}`
  const [top, mid, horizon] = SKY[tone]

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.52" stopColor={mid} />
          <stop offset="0.78" stopColor={horizon} />
          <stop offset="1" stopColor="#150D0C" />
        </linearGradient>

        <radialGradient id={id('bloom')} cx="50%" cy="76%" r="58%">
          <stop offset="0" stopColor="#FF6B3D" stopOpacity="0.28" />
          <stop offset="0.4" stopColor="#C2185B" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0B0809" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={id('sun')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE3B0" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#FF9A5A" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FF6B3D" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={id('dune1')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1712" />
          <stop offset="1" stopColor="#1A0F0D" />
        </linearGradient>
        <linearGradient id={id('dune2')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C110F" />
          <stop offset="1" stopColor="#120B0A" />
        </linearGradient>
        <linearGradient id={id('dune3')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120B0A" />
          <stop offset="1" stopColor="#0B0809" />
        </linearGradient>

        <linearGradient id={id('haze')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C6A982" stopOpacity="0" />
          <stop offset="0.55" stopColor="#C6A982" stopOpacity="0.12" />
          <stop offset="1" stopColor="#C6A982" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id('sky')})`} />
      <rect width="1600" height="900" fill={`url(#${id('bloom')})`} />

      {sun ? (
        <>
          <circle cx="1120" cy="640" r="180" fill={`url(#${id('sun')})`} />
          <circle cx="1120" cy="640" r="34" fill="#FFE9C6" opacity="0.55" />
        </>
      ) : null}

      <g fill="#F4F0E8">
        {STARS.map((star, i) => (
          <circle key={i} cx={star.cx} cy={star.cy} r={star.r} opacity={star.o} />
        ))}
      </g>

      {/* Horizon haze band */}
      <rect x="0" y="560" width="1600" height="180" fill={`url(#${id('haze')})`} />

      {/* Dunes, back to front */}
      <path
        d="M0 616 C 220 566 400 604 620 590 C 840 576 1020 618 1240 596 C 1380 582 1500 600 1600 588 L1600 900 L0 900 Z"
        fill={`url(#${id('dune1')})`}
      />
      <path
        d="M0 690 C 180 648 360 690 560 676 C 780 660 940 706 1160 686 C 1330 670 1480 692 1600 676 L1600 900 L0 900 Z"
        fill={`url(#${id('dune2')})`}
      />
      <path
        d="M0 772 C 260 726 480 782 720 764 C 960 746 1180 800 1400 776 C 1500 766 1560 776 1600 768 L1600 900 L0 900 Z"
        fill={`url(#${id('dune3')})`}
      />
    </svg>
  )
}

