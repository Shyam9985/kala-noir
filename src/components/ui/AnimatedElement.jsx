import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const AnimatedElement = ({ 
  children, 
  animation = 'fadeInUp', 
  delay = 0,
  className = '',
  ...props 
}) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 })

  const animationClasses = {
    fadeInUp: 'animate-fade-in-up',
    fadeIn: 'animate-fade-in',
    slideInLeft: 'animate-slide-in-left',
    slideInRight: 'animate-slide-in-right',
    slideUp: 'animate-slide-up',
    scaleIn: 'animate-scale-in',
    bounceIn: 'animate-bounce-in',
    rotateIn: 'animate-rotate-in',
    fadeInScale: 'animate-fade-in-scale',
    fadeInFromLeft: 'animate-fade-in-from-left',
    fadeInFromRight: 'animate-fade-in-from-right',
  }

  const getInitialTransform = () => {
    switch(animation) {
      case 'slideInLeft':
      case 'fadeInFromLeft': return 'translateX(-100px)'
      case 'slideInRight':
      case 'fadeInFromRight': return 'translateX(100px)'
      case 'slideUp': return 'translateY(50px)'
      case 'scaleIn': return 'scale(0.9)'
      case 'fadeInScale': return 'scale(0.8) translateY(20px)'
      default: return 'translateY(30px)'
    }
  }

  return (
    <div
      ref={ref}
      className={`${isVisible ? animationClasses[animation] || 'animate-fade-in-up' : 'opacity-0'} ${className}`}
      style={{ 
        animationDelay: `${delay}s`,
        ...(isVisible ? {} : { 
          transform: getInitialTransform(),
          opacity: 0
        })
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export default AnimatedElement
