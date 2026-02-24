const SectionDivider = ({ variant = 'gradient', flip = false, fromColor = 'transparent', toColor = 'white' }) => {
  if (variant === 'wave') {
    return (
      <div className={`relative w-full ${flip ? 'rotate-180' : ''}`} style={{ height: '100px' }}>
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,50 Q360,0 720,50 T1440,50 L1440,100 L0,100 Z"
            fill="currentColor"
            className="text-white"
          />
        </svg>
      </div>
    )
  }

  if (variant === 'curve') {
    return (
      <div className={`relative w-full ${flip ? 'rotate-180' : ''}`} style={{ height: '80px' }}>
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,80 C240,40 480,40 720,60 C960,80 1200,60 1440,80 L1440,80 L0,80 Z"
            fill="currentColor"
            className="text-white"
          />
        </svg>
      </div>
    )
  }

  if (variant === 'gradient') {
    return (
      <div className="relative w-full h-24 -mb-24">
        <div 
          className="absolute inset-0" 
          style={{
            background: `linear-gradient(to bottom, ${fromColor}, ${toColor})`
          }}
        ></div>
      </div>
    )
  }

  return null
}

export default SectionDivider
