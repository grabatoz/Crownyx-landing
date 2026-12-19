/**
 * Christmas garland draped across the top of the header: pine foliage,
 * twinkling coloured bulbs with a soft glow, baubles, berries and gold
 * sparkles, with a second smaller string of lights behind for depth.
 * Pure SVG + CSS, decorative only (aria-hidden, pointer-events-none)
 * so it never blocks the logo, menu, language or search controls.
 */

const SEGMENT_WIDTH = 240
const SEGMENTS = 10
const WIDTH = SEGMENT_WIDTH * SEGMENTS
const TOP_Y = 2
const CONTROL_Y = 62

const BULB_COLORS = ['#dc2626', '#f59e0b', '#16a34a', '#2563eb', '#9333ea']
const LEAF_GREENS = ['#14532d', '#166534', '#15803d', '#22c55e']

// Point on one hanging swag (quadratic bezier from TOP_Y dipping down and back up).
function swagPoint(segment, t) {
  const x = segment * SEGMENT_WIDTH + t * SEGMENT_WIDTH
  const y =
    (1 - t) * (1 - t) * TOP_Y + 2 * (1 - t) * t * CONTROL_Y + t * t * TOP_Y
  return { x, y }
}

function swagAngle(t) {
  const dy = 2 * (CONTROL_Y - TOP_Y) * (1 - 2 * t)
  return (Math.atan2(dy, SEGMENT_WIDTH) * 180) / Math.PI
}

function wirePath(yOffset = 0, xOffset = 0) {
  return Array.from({ length: SEGMENTS + 1 }, (_, segment) => {
    const startX = segment * SEGMENT_WIDTH - SEGMENT_WIDTH / 2 + xOffset
    const midX = startX + SEGMENT_WIDTH / 2
    const endX = startX + SEGMENT_WIDTH
    const move = segment === 0 ? `M ${startX} ${TOP_Y + yOffset} ` : ''
    return `${move}Q ${midX} ${CONTROL_Y + yOffset} ${endX} ${TOP_Y + yOffset}`
  }).join(' ')
}

// Pine foliage along the main wire.
const leaves = []
for (let segment = 0; segment < SEGMENTS; segment += 1) {
  for (let step = 0; step <= 10; step += 1) {
    const t = step / 10
    const { x, y } = swagPoint(segment, t)
    const angle = swagAngle(t)
    leaves.push({ x, y, angle: angle - 30, fill: LEAF_GREENS[(segment + step) % LEAF_GREENS.length] })
    leaves.push({ x, y: y + 3, angle: angle + 30, fill: LEAF_GREENS[(segment + step + 2) % LEAF_GREENS.length] })
  }
}

// Front bulbs, big and glowing.
const bulbs = []
for (let segment = 0; segment < SEGMENTS; segment += 1) {
  ;[0.08, 0.24, 0.4, 0.56, 0.72, 0.88].forEach((t, index) => {
    const { x, y } = swagPoint(segment, t)
    bulbs.push({
      x,
      y,
      color: BULB_COLORS[(segment * 6 + index) % BULB_COLORS.length],
      delay: ((segment * 6 + index) % 8) * 0.2,
    })
  })
}

// Smaller bulbs on the back string, offset half a swag for depth.
const backBulbs = []
for (let segment = 0; segment < SEGMENTS; segment += 1) {
  ;[0.16, 0.4, 0.64, 0.88].forEach((t, index) => {
    const { x, y } = swagPoint(segment, t)
    backBulbs.push({
      x: x + SEGMENT_WIDTH / 2,
      y: y + 10,
      color: BULB_COLORS[(segment * 4 + index + 2) % BULB_COLORS.length],
      delay: ((segment * 4 + index) % 6) * 0.28,
    })
  })
}

// One bauble hanging from the lowest point of every swag.
const ornaments = Array.from({ length: SEGMENTS }, (_, segment) => {
  const { x, y } = swagPoint(segment, 0.5)
  return { x, y, fill: segment % 2 === 0 ? '#dc2626' : '#d97706' }
})

// Berry clusters where the swags meet.
const berries = Array.from({ length: SEGMENTS + 1 }, (_, segment) => ({
  x: segment * SEGMENT_WIDTH,
  y: TOP_Y + 6,
}))

// Gold sparkles between the bulbs.
const sparkles = []
for (let segment = 0; segment < SEGMENTS; segment += 1) {
  ;[0.16, 0.48, 0.8].forEach((t, index) => {
    const { x, y } = swagPoint(segment, t)
    sparkles.push({ x, y: y - 6, delay: ((segment * 3 + index) % 5) * 0.34 })
  })
}

function sparklePath(x, y, size) {
  return [
    `M ${x} ${y - size}`,
    `Q ${x + 2} ${y - 2} ${x + size} ${y}`,
    `Q ${x + 2} ${y + 2} ${x} ${y + size}`,
    `Q ${x - 2} ${y + 2} ${x - size} ${y}`,
    `Q ${x - 2} ${y - 2} ${x} ${y - size}`,
    'Z',
  ].join(' ')
}

const ChristmasLights = () => (
  <div
    aria-hidden="true"
    className="christmas-garland pointer-events-none absolute inset-x-0 top-0 z-0 h-16 overflow-hidden sm:h-20"
  >
    <svg
      className="absolute left-1/2 top-0 h-16 w-[2400px] max-w-none -translate-x-1/2 sm:h-20"
      viewBox={`0 0 ${WIDTH} 80`}
      preserveAspectRatio="none"
      fill="none"
      focusable="false"
    >
      {/* Back string of lights */}
      <path d={wirePath(10, SEGMENT_WIDTH)} stroke="#166534" strokeWidth="1.5" opacity="0.45" />
      {backBulbs.map((bulb, index) => (
        <g
          key={`back-${index}`}
          className="christmas-bulb"
          style={{ color: bulb.color, animationDelay: `${bulb.delay}s` }}
          opacity="0.85"
        >
          <circle cx={bulb.x} cy={bulb.y + 8} r="9" fill={bulb.color} opacity="0.22" />
          <ellipse cx={bulb.x} cy={bulb.y + 8} rx="4" ry="5.5" fill={bulb.color} />
        </g>
      ))}

      {/* Main wire and pine foliage */}
      <path d={wirePath(0, SEGMENT_WIDTH / 2)} stroke="#14532d" strokeWidth="3" strokeLinecap="round" />
      {leaves.map((leaf, index) => (
        <ellipse
          key={`leaf-${index}`}
          cx={leaf.x}
          cy={leaf.y}
          rx="12"
          ry="3.6"
          fill={leaf.fill}
          opacity="0.92"
          transform={`rotate(${leaf.angle} ${leaf.x} ${leaf.y})`}
        />
      ))}

      {/* Gold sparkles */}
      {sparkles.map((sparkle, index) => (
        <path
          key={`sparkle-${index}`}
          d={sparklePath(sparkle.x, sparkle.y, 7)}
          fill="#fbbf24"
          className="christmas-bulb"
          style={{ color: '#f59e0b', animationDelay: `${sparkle.delay}s` }}
        />
      ))}

      {/* Berry clusters */}
      {berries.map((berry, index) => (
        <g key={`berry-${index}`}>
          <circle cx={berry.x} cy={berry.y} r="4" fill="#dc2626" />
          <circle cx={berry.x - 7} cy={berry.y + 6} r="3.4" fill="#b91c1c" />
          <circle cx={berry.x + 7} cy={berry.y + 6} r="3.4" fill="#ef4444" />
          <circle cx={berry.x - 1.4} cy={berry.y - 1.4} r="1.3" fill="#ffffff" opacity="0.7" />
        </g>
      ))}

      {/* Baubles */}
      {ornaments.map((ornament, index) => (
        <g key={`ornament-${index}`}>
          <line x1={ornament.x} y1={ornament.y} x2={ornament.x} y2={ornament.y + 12} stroke="#92400e" strokeWidth="1.6" />
          <rect x={ornament.x - 3.5} y={ornament.y + 11} width="7" height="5" rx="1" fill="#b45309" />
          <circle cx={ornament.x} cy={ornament.y + 26} r="10.5" fill={ornament.fill} />
          <circle cx={ornament.x} cy={ornament.y + 26} r="10.5" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.35" />
          <ellipse cx={ornament.x - 3.6} cy={ornament.y + 21.5} rx="2.6" ry="3.8" fill="#ffffff" opacity="0.65" />
        </g>
      ))}

      {/* Front bulbs with glow */}
      {bulbs.map((bulb, index) => (
        <g key={`bulb-${index}`} transform={`translate(${bulb.x} ${bulb.y})`}>
          <rect x="-3" y="0" width="6" height="7" rx="1.2" fill="#14532d" />
          <g
            className="christmas-bulb"
            style={{ color: bulb.color, animationDelay: `${bulb.delay}s` }}
          >
            <circle cx="0" cy="17" r="17" fill={bulb.color} opacity="0.2" />
            <ellipse cx="0" cy="17" rx="7" ry="10" fill={bulb.color} />
            <ellipse cx="-2.4" cy="13" rx="2" ry="3.4" fill="#ffffff" opacity="0.65" />
          </g>
        </g>
      ))}
    </svg>
  </div>
)

export default ChristmasLights
