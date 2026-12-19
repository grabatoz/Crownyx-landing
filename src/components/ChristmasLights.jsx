/**
 * Christmas string-lights garland draped across the top of the header.
 * Pure SVG + CSS twinkle, decorative only (aria-hidden, pointer-events-none)
 * so it never blocks the logo, menu, language or search controls.
 */

const SEGMENT_WIDTH = 240
const SEGMENTS = 10
const WIDTH = SEGMENT_WIDTH * SEGMENTS
const TOP_Y = 2
const CONTROL_Y = 46

// Festive bulbs, with the brand copper/gold woven into the cycle.
const BULB_COLORS = ['#e63946', '#f4b942', '#2a9d4a', '#3a86ff', '#b87333']

// Point on one hanging swag (quadratic bezier from TOP_Y dipping down and back up).
function swagPoint(segment, t) {
  const x = segment * SEGMENT_WIDTH + t * SEGMENT_WIDTH
  const y =
    (1 - t) * (1 - t) * TOP_Y + 2 * (1 - t) * t * CONTROL_Y + t * t * TOP_Y
  return { x, y }
}

const wirePath = Array.from({ length: SEGMENTS }, (_, segment) => {
  const startX = segment * SEGMENT_WIDTH
  const midX = startX + SEGMENT_WIDTH / 2
  const endX = startX + SEGMENT_WIDTH
  const move = segment === 0 ? `M ${startX} ${TOP_Y} ` : ''
  return `${move}Q ${midX} ${CONTROL_Y} ${endX} ${TOP_Y}`
}).join(' ')

const bulbs = []
for (let segment = 0; segment < SEGMENTS; segment += 1) {
  ;[0.08, 0.24, 0.4, 0.56, 0.72, 0.88].forEach((t, index) => {
    const { x, y } = swagPoint(segment, t)
    bulbs.push({
      x,
      y,
      color: BULB_COLORS[(segment * 6 + index) % BULB_COLORS.length],
      delay: ((segment * 6 + index) % 8) * 0.22,
    })
  })
}

const ChristmasLights = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 top-0 z-0 h-11 overflow-hidden sm:h-14"
  >
    <svg
      className="absolute left-1/2 top-0 h-14 w-[2400px] max-w-none -translate-x-1/2"
      viewBox={`0 0 ${WIDTH} 56`}
      fill="none"
      focusable="false"
    >
      <path d={wirePath} stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
      <path d={wirePath} stroke="#14532d" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
      {bulbs.map((bulb, index) => (
        <g key={index} transform={`translate(${bulb.x} ${bulb.y})`}>
          <rect x="-2.5" y="0" width="5" height="6" rx="1" fill="#14532d" />
          <g
            className="christmas-bulb"
            style={{ color: bulb.color, animationDelay: `${bulb.delay}s` }}
          >
            <ellipse cx="0" cy="13" rx="5.5" ry="8" fill={bulb.color} />
            <ellipse cx="-1.8" cy="10" rx="1.6" ry="2.6" fill="#ffffff" opacity="0.55" />
          </g>
        </g>
      ))}
    </svg>
  </div>
)

export default ChristmasLights
