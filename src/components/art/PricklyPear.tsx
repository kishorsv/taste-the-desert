import { useId } from 'react'

type PricklyPearProps = {
  className?: string
  ariaLabel?: string | null
  /** Adds the cut half with visible seeds. */
  sliced?: boolean
}

/** Areole spines sampled deterministically around a fruit. */
const SPINES = Array.from({ length: 40 }, (_, i) => {
  const angle = (i / 40) * Math.PI * 2
  const wobble = Math.sin(i * 5.13) * 0.06
  return { angle: angle + wobble, i }
})

/**
 * Prickly pear fruit — the section 04 hero asset. Original vector art built
 * from layered radial gradients, rim light and areole detail.
 */
export function PricklyPear({ className, ariaLabel = 'Prickly pear fruit', sliced = true }: PricklyPearProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${name}-${uid}`

  return (
    <svg
      viewBox="0 0 620 620"
      className={className}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel ?? undefined}
      aria-hidden={ariaLabel ? undefined : true}
      focusable="false"
    >
      <defs>
        <radialGradient id={id('skin')} cx="36%" cy="26%" r="82%">
          <stop offset="0" stopColor="#FF5C8A" />
          <stop offset="0.42" stopColor="#D81E5B" />
          <stop offset="0.8" stopColor="#8E1440" />
          <stop offset="1" stopColor="#4E0B23" />
        </radialGradient>

        <radialGradient id={id('skin2')} cx="34%" cy="28%" r="80%">
          <stop offset="0" stopColor="#E8456F" />
          <stop offset="0.6" stopColor="#96163F" />
          <stop offset="1" stopColor="#451022" />
        </radialGradient>

        <radialGradient id={id('flesh')} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#FFD1DC" />
          <stop offset="0.6" stopColor="#F58BAB" />
          <stop offset="1" stopColor="#C2185B" />
        </radialGradient>

        <linearGradient id={id('rim')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFD9E4" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#FFD9E4" stopOpacity="0.12" />
          <stop offset="1" stopColor="#FFD9E4" stopOpacity="0" />
        </linearGradient>

        <filter id={id('blur')} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>

      <ellipse cx="310" cy="330" rx="210" ry="250" fill="#C2185B" opacity="0.28" filter={`url(#${id('blur')})`} />

      {/* Rear fruit */}
      <g transform="translate(150 300) rotate(-16)">
        <ellipse rx="96" ry="128" fill={`url(#${id('skin2')})`} />
        <ellipse rx="96" ry="128" fill="none" stroke={`url(#${id('rim')})`} strokeWidth="3" />
      </g>

      {/* Main fruit */}
      <g transform="translate(360 286)">
        <ellipse cy="10" rx="132" ry="176" fill="#3A0A1B" opacity="0.5" filter={`url(#${id('blur')})`} />
        <ellipse rx="128" ry="172" fill={`url(#${id('skin')})`} />
        <ellipse rx="128" ry="172" fill="none" stroke={`url(#${id('rim')})`} strokeWidth="3.4" />

        {/* Vertical striations */}
        <g stroke="#FF87A8" strokeOpacity="0.16" strokeWidth="2" fill="none">
          <path d="M-46 -160 C -58 -40 -58 60 -40 158" />
          <path d="M-10 -170 C -14 -50 -14 70 -8 168" />
          <path d="M28 -166 C 36 -46 36 66 26 162" />
          <path d="M74 -142 C 96 -30 96 54 68 146" />
        </g>

        {/* Areoles */}
        <g fill="#F4E3A0" fillOpacity="0.5">
          {SPINES.map((spine) => (
            <circle
              key={spine.i}
              cx={Math.cos(spine.angle) * 108}
              cy={Math.sin(spine.angle) * 150}
              r="2"
            />
          ))}
        </g>

        {/* Blossom scar */}
        <ellipse cy="-158" rx="24" ry="14" fill="#5E0F2B" opacity="0.85" />
      </g>

      {sliced ? (
        <g transform="translate(196 486)">
          <ellipse rx="112" ry="104" fill="#4E0B23" opacity="0.55" filter={`url(#${id('blur')})`} />
          <circle r="106" fill={`url(#${id('skin2')})`} />
          <circle r="94" fill={`url(#${id('flesh')})`} />
          <circle r="94" fill="none" stroke="#FFD9E4" strokeOpacity="0.35" strokeWidth="2" />
          {Array.from({ length: 26 }, (_, i) => {
            const a = i * 2.4
            return (
              <ellipse
                key={i}
                cx={Math.cos(a) * (14 + (i % 7) * 11)}
                cy={Math.sin(a) * (14 + (i % 7) * 11)}
                rx="3.4"
                ry="5"
                fill="#4E0B23"
                opacity="0.72"
                transform={`rotate(${(a * 180) / Math.PI})`}
              />
            )
          })}
        </g>
      ) : null}
    </svg>
  )
}
