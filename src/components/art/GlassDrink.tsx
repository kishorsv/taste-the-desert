import { useId } from 'react'

type GlassDrinkProps = {
  className?: string
  /** Rendered as the accessible name; pass `null` when purely decorative. */
  ariaLabel?: string | null
}

const GLASS_PATH =
  'M86 96 L334 96 L310 600 A34 34 0 0 1 276 634 L144 634 A34 34 0 0 1 110 600 Z'

/** Ice cube plates — hand-placed so the glass reads as a real, cluttered pour. */
const ICE_CUBES = [
  { x: 138, y: 168, w: 72, h: 66, r: 12, rot: -16 },
  { x: 228, y: 182, w: 62, h: 58, r: 10, rot: 15 },
  { x: 168, y: 252, w: 78, h: 72, r: 12, rot: 7 },
  { x: 114, y: 302, w: 58, h: 54, r: 9, rot: -13 },
  { x: 244, y: 322, w: 64, h: 60, r: 10, rot: 21 },
]

/** Deterministic condensation beads (no Math.random → stable between renders). */
const CONDENSATION = Array.from({ length: 46 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453
  const b = Math.sin(i * 78.233) * 12345.6789
  const c = Math.sin(i * 39.425) * 9876.5432
  const fx = a - Math.floor(a)
  const fy = b - Math.floor(b)
  const fr = c - Math.floor(c)
  return {
    cx: 118 + fx * 184,
    cy: 210 + fy * 400,
    r: 1 + fr * 2.6,
    o: 0.08 + fr * 0.16,
  }
})

/**
 * The hero product: a tall tumbler of prickly-pear drink with ice, lime and
 * condensation, lit from behind. 100% original vector art — no stock assets.
 */
export function GlassDrink({ className, ariaLabel = 'A tall glass of cold-pressed prickly pear over ice' }: GlassDrinkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${name}-${uid}`

  return (
    <svg
      viewBox="0 0 420 720"
      className={className}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel ?? undefined}
      aria-hidden={ariaLabel ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={id('liquid')} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#FF5C8A" />
          <stop offset="0.28" stopColor="#E02A65" />
          <stop offset="0.68" stopColor="#A81245" />
          <stop offset="1" stopColor="#5E0F2B" />
        </linearGradient>

        <linearGradient id={id('surface')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB3C8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FF6D96" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F4F0E8" stopOpacity="0.16" />
          <stop offset="0.22" stopColor="#F4F0E8" stopOpacity="0.03" />
          <stop offset="0.78" stopColor="#F4F0E8" stopOpacity="0.03" />
          <stop offset="1" stopColor="#F4F0E8" stopOpacity="0.13" />
        </linearGradient>

        <linearGradient id={id('streak')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F0E8" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#F4F0E8" stopOpacity="0.14" />
          <stop offset="1" stopColor="#F4F0E8" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={id('ice')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="1" stopColor="#FFD9E4" stopOpacity="0.1" />
        </linearGradient>

        <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FF3D77" stopOpacity="0.62" />
          <stop offset="0.45" stopColor="#C2185B" stopOpacity="0.26" />
          <stop offset="1" stopColor="#0B0809" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={id('rim')} cx="50%" cy="50%" r="50%">
          <stop offset="0.6" stopColor="#0B0809" stopOpacity="0" />
          <stop offset="1" stopColor="#0B0809" stopOpacity="0.32" />
        </radialGradient>

        <linearGradient id={id('rind')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B6CE72" />
          <stop offset="1" stopColor="#6E8A34" />
        </linearGradient>

        <filter id={id('soft')} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="26" />
        </filter>

        <filter id={id('soft-sm')} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>

        <clipPath id={id('clip')}>
          <path d={GLASS_PATH} />
        </clipPath>
      </defs>

      {/* Backlight bloom behind the glass */}
      <ellipse cx="210" cy="352" rx="186" ry="236" fill={`url(#${id('glow')})`} filter={`url(#${id('soft')})`} />

      {/* Contact shadow on the sand */}
      <ellipse cx="210" cy="646" rx="146" ry="24" fill="#000000" opacity="0.6" filter={`url(#${id('soft-sm')})`} />

      {/* Glass body */}
      <path d={GLASS_PATH} fill={`url(#${id('glass')})`} />

      <g clipPath={`url(#${id('clip')})`}>
        {/* Liquid */}
        <rect x="0" y="148" width="420" height="520" fill={`url(#${id('liquid')})`} />

        {/* Deeper body shading toward the base */}
        <rect x="0" y="470" width="420" height="200" fill="#3A0A1B" opacity="0.5" />

        {/* Liquid surface + meniscus */}
        <ellipse cx="210" cy="148" rx="126" ry="17" fill={`url(#${id('surface')})`} />
        <ellipse cx="210" cy="148" rx="126" ry="17" fill="none" stroke="#FFD3E0" strokeOpacity="0.45" strokeWidth="1.5" />

        {/* Ice */}
        {ICE_CUBES.map((cube, i) => {
          const cx = cube.x + cube.w / 2
          const cy = cube.y + cube.h / 2
          return (
            <g key={i} transform={`rotate(${cube.rot} ${cx} ${cy})`}>
              <rect
                x={cube.x}
                y={cube.y}
                width={cube.w}
                height={cube.h}
                rx={cube.r}
                fill={`url(#${id('ice')})`}
                stroke="#FFFFFF"
                strokeOpacity="0.34"
                strokeWidth="1.4"
              />
              <rect
                x={cube.x + cube.w * 0.16}
                y={cube.y + cube.h * 0.14}
                width={cube.w * 0.34}
                height={cube.h * 0.28}
                rx={cube.r * 0.5}
                fill="#FFFFFF"
                opacity="0.22"
              />
            </g>
          )
        })}

        {/* Slow rising bubbles */}
        {Array.from({ length: 14 }, (_, i) => {
          const seed = Math.sin(i * 91.71) * 8642.13
          const f = seed - Math.floor(seed)
          return (
            <circle
              key={`bubble-${i}`}
              cx={124 + f * 172}
              cy={470 + f * 140}
              r={1.6 + f * 2.4}
              fill="#FFD9E4"
              opacity="0.24"
            />
          )
        })}

        {/* Specular streaks on the glass */}
        <rect x="112" y="140" width="15" height="400" rx="8" fill={`url(#${id('streak')})`} />
        <rect x="300" y="210" width="7" height="250" rx="4" fill={`url(#${id('streak')})`} opacity="0.6" />

        {/* Condensation */}
        {CONDENSATION.map((drop, i) => (
          <ellipse
            key={`drop-${i}`}
            cx={drop.cx}
            cy={drop.cy}
            rx={drop.r}
            ry={drop.r * 1.35}
            fill="#FFFFFF"
            opacity={drop.o}
          />
        ))}
      </g>

      {/* Glass outline + rim */}
      <path d={GLASS_PATH} fill="none" stroke="#F4F0E8" strokeOpacity="0.34" strokeWidth="1.6" />
      <ellipse cx="210" cy="96" rx="124" ry="18" fill="#F4F0E8" fillOpacity="0.05" />
      <ellipse cx="210" cy="96" rx="124" ry="18" fill="none" stroke="#F4F0E8" strokeOpacity="0.42" strokeWidth="1.8" />
      <path d={GLASS_PATH} fill={`url(#${id('rim')})`} />

      {/* Lime wheel on the rim */}
      <g transform="translate(334 90) rotate(-16)">
        <circle r="50" fill={`url(#${id('rind')})`} />
        <circle r="43" fill="#DCEAAE" />
        <circle r="40" fill="#EAF3C8" />
        <g stroke="#B9D07E" strokeWidth="2.4" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1={0} y1={0} x2={0} y2={-37} transform={`rotate(${deg})`} opacity="0.85" />
          ))}
        </g>
        <circle r="4" fill="#C6DC93" />
        <circle r="50" fill="none" stroke="#F4F0E8" strokeOpacity="0.25" strokeWidth="1.4" />
      </g>

      {/* Garnish on the sand: a halved prickly pear + a desert botanical sprig */}
      <g transform="translate(96 596)" opacity="0.95">
        <ellipse cx="0" cy="46" rx="46" ry="10" fill="#000" opacity="0.5" filter={`url(#${id('soft-sm')})`} />
        <ellipse cx="-6" cy="0" rx="30" ry="40" fill="#8E1440" />
        <ellipse cx="-6" cy="0" rx="30" ry="40" fill={`url(#${id('liquid')})`} opacity="0.75" />
        <ellipse cx="-6" cy="0" rx="21" ry="29" fill="#FFB0C6" opacity="0.55" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={`seed-${i}`} cx={-6 + Math.cos(i * 2.2) * 13} cy={Math.sin(i * 2.2) * 18} r="1.8" fill="#5E0F2B" opacity="0.7" />
        ))}
      </g>

      <g transform="translate(320 612)" stroke="#5F6F3A" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M0 0 C 6 -26 16 -40 30 -48" />
        <path d="M12 -22 C 20 -30 26 -30 34 -28" />
        <path d="M18 -34 C 22 -44 30 -48 38 -48" />
        <path d="M4 -14 C 2 -26 -4 -34 -12 -38" />
      </g>

      {/* Aromatic sparkle */}
      <g fill="#FFD3E0" opacity="0.5">
        <circle cx="150" cy="128" r="1.6" />
        <circle cx="268" cy="118" r="1.2" />
        <circle cx="352" cy="196" r="1.4" />
      </g>
    </svg>
  )
}

