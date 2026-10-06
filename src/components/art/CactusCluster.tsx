import { useId } from 'react'

type CactusClusterProps = {
  className?: string
  /** Mirror the silhouette — lets the same asset flank both sides of a scene. */
  flip?: boolean
  /** Bloom a magenta flower on the crown paddle. */
  flower?: boolean
  ariaLabel?: string | null
}

/** Hand-placed prickly-pear paddles: cx, cy, rx, ry, rotation. */
const PADDLES = [
  { cx: 262, cy: 604, rx: 64, ry: 94, rot: 0 },
  { cx: 152, cy: 512, rx: 52, ry: 78, rot: -18 },
  { cx: 372, cy: 528, rx: 50, ry: 74, rot: 14 },
  { cx: 196, cy: 372, rx: 47, ry: 70, rot: -9 },
  { cx: 338, cy: 386, rx: 44, ry: 66, rot: 11 },
  { cx: 266, cy: 258, rx: 41, ry: 62, rot: 2 },
  { cx: 240, cy: 162, rx: 28, ry: 43, rot: -7 },
]

/** Areole dots, sampled deterministically around each paddle rim. */
const AREOLES = PADDLES.flatMap((paddle, pi) =>
  Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2 + pi
    return {
      key: `${pi}-${i}`,
      cx: paddle.cx + Math.cos(angle) * paddle.rx * 0.82,
      cy: paddle.cy + Math.sin(angle) * paddle.ry * 0.82,
    }
  }),
)

/**
 * A prickly pear stand, silhouette-first with a warm rim light so it reads
 * against the dark desert sky. Original vector art.
 */
export function CactusCluster({ className, flip = false, flower = true, ariaLabel = null }: CactusClusterProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${name}-${uid}`

  return (
    <svg
      viewBox="0 0 520 700"
      className={className}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel ?? undefined}
      aria-hidden={ariaLabel ? undefined : true}
      focusable="false"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <radialGradient id={id('paddle')} cx="34%" cy="24%" r="86%">
          <stop offset="0" stopColor="#2C1A15" />
          <stop offset="0.55" stopColor="#1A100E" />
          <stop offset="1" stopColor="#0C0708" />
        </radialGradient>

        <linearGradient id={id('rim')} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#F0BE86" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#C6A982" stopOpacity="0.28" />
          <stop offset="1" stopColor="#C6A982" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={id('petal')} cx="50%" cy="70%" r="60%">
          <stop offset="0" stopColor="#FF9EC0" />
          <stop offset="1" stopColor="#C2185B" />
        </radialGradient>
      </defs>

      <g>
        {PADDLES.map((paddle, i) => (
          <g key={i} transform={`rotate(${paddle.rot} ${paddle.cx} ${paddle.cy})`}>
            <ellipse
              cx={paddle.cx + 5}
              cy={paddle.cy + 7}
              rx={paddle.rx}
              ry={paddle.ry}
              fill="#050304"
              opacity="0.65"
            />
            <ellipse cx={paddle.cx} cy={paddle.cy} rx={paddle.rx} ry={paddle.ry} fill={`url(#${id('paddle')})`} />
            <ellipse
              cx={paddle.cx}
              cy={paddle.cy}
              rx={paddle.rx}
              ry={paddle.ry}
              fill="none"
              stroke={`url(#${id('rim')})`}
              strokeWidth="2.6"
            />
          </g>
        ))}

        <g fill="#F0BE86" opacity="0.4">
          {AREOLES.map((dot) => (
            <circle key={dot.key} cx={dot.cx} cy={dot.cy} r="1.6" />
          ))}
        </g>

        {flower ? (
          <g transform="translate(238 118)">
            <g fill={`url(#${id('petal')})`}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse key={deg} cx="0" cy="-13" rx="7.5" ry="13" transform={`rotate(${deg})`} />
              ))}
            </g>
            <circle r="5" fill="#F4E3A0" />
          </g>
        ) : null}
      </g>
    </svg>
  )
}
