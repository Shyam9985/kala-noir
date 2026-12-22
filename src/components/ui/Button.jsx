import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  className = '',
  ...props 
}) => {
  const baseStyles = 'min-h-[44px] px-6 py-3 rounded-button font-body font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-darker'
  
  const variants = {
    primary: 'bg-transparent text-white hover:bg-white hover:text-black active:scale-95 hover:shadow-lg transition-all duration-300 font-semibold',
    secondary: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-black hover:shadow-lg transition-all duration-300',
    outline: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-black hover:shadow-lg transition-all duration-300',
    ghost: 'bg-transparent text-white hover:bg-white hover:text-black transition-all duration-300',
    solid: 'bg-light text-black font-semibold hover:bg-gold hover:shadow-glow active:scale-95',
    glass: 'glass text-light border border-white/15 hover:border-gold hover:text-gold active:scale-95',
  }
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
