import React from 'react'

const SectionHeader = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`text-center mb-12 md:mb-16 ${className}`}>
      {subtitle && (
        <p className="text-gold text-sm md:text-base font-body uppercase tracking-wider mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-light">
        {title}
      </h2>
    </div>
  )
}

export default SectionHeader
