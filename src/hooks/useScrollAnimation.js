import { useEffect, useRef, useState } from 'react'

export const useScrollAnimation = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure smooth animation trigger
          setTimeout(() => {
            setIsVisible(true)
          }, 50)
        } else if (options.resetOnExit) {
          // Reset when element leaves viewport to allow re-triggering
          setIsVisible(false)
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px',
      }
    )

    const currentElement = elementRef.current
    if (currentElement) {
      // Check if element is already in view on mount
      const rect = currentElement.getBoundingClientRect()
      const isInView = rect.top < window.innerHeight && rect.bottom > 0
      if (isInView) {
        setIsVisible(true)
      }
      
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [options.threshold, options.rootMargin, options.resetOnExit])

  return [elementRef, isVisible]
}

// Hook specifically for cards with fade in/out
export const useCardScrollAnimation = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, options.delay || 0)
        } else {
          // Fade out when leaving viewport
          setIsVisible(false)
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px',
      }
    )

    const currentElement = elementRef.current
    if (currentElement) {
      // Check if element is already in view on mount
      const rect = currentElement.getBoundingClientRect()
      const isInView = rect.top < window.innerHeight && rect.bottom > 0
      if (isInView) {
        setIsVisible(true)
      }
      
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [options.threshold, options.rootMargin, options.delay])

  return [elementRef, isVisible]
}
