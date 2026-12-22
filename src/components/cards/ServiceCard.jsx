import React from 'react'

const ServiceCard = ({ title, description }) => {
  return (
    <div className="h-full bg-dark rounded-card p-6 md:p-8 border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300">
      <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-3">
        {title}
      </h3>
      <p className="text-muted font-body text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </div>
  )
}

export default ServiceCard
