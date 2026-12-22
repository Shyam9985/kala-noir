import React, { useEffect, useRef, useState } from 'react'

const ScrollSection = ({ children, className = '', id }) => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    const currentRef = sectionRef.current
    if (currentRef) {
      observer.observe(currentRef)
      // Check if already in viewport on mount
      const rect = currentRef.getBoundingClientRect()
      const isInView = rect.top < window.innerHeight && rect.bottom > 0
      if (isInView) {
        setIsVisible(true)
      }
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scroll-section ${isVisible ? 'fade-in-visible' : 'fade-in-hidden'} ${className}`}
    >
      {children}
    </section>
  )
}

export default ScrollSection
