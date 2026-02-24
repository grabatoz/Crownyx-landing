import { useCardScrollAnimation } from '../hooks/useScrollAnimation'

const AnimatedCard = ({ children, index = 0, className = '', onMouseEnter, onMouseLeave }) => {
  const [cardRef, isCardVisible] = useCardScrollAnimation({ 
    threshold: 0.1, 
    delay: index * 50 
  })

  return (
    <div
      ref={cardRef}
      className={`${className} ${
        isCardVisible ? 'animate-fadeIn' : 'animate-fadeOut'
      }`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  )
}

export default AnimatedCard
