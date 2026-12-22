import React from 'react'

const ServiceCard = ({ title, description, image, focus, number }) => {
  const position = focus ? `${focus[0] * 100}% ${focus[1] * 100}%` : 'center'
  return (
    <div className="group h-full overflow-hidden bg-dark rounded-card border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
      {image && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={`${title} by Kalanoir`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: position }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
          {number && (
            <span className="absolute left-4 top-3 font-heading text-sm font-bold text-gold">{number}</span>
          )}
        </div>
      )}
      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-3">
          {title}
        </h3>
        <p className="text-muted font-body text-sm md:text-base leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}

export default ServiceCard
