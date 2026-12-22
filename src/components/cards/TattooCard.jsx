import React, { useState } from 'react'

const TattooCard = ({ tattoo, onImageClick }) => {
  const [imageError, setImageError] = useState(false)
  
  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return 'TN'
    const words = name.split(' ')
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }
  
  return (
    <div 
      className="group relative overflow-hidden rounded-card bg-dark cursor-pointer border-white/20 shadow-xl shadow-black/80 transition-all duration-300 hover:scale-[1.02] hover:border-primary hover:shadow-2xl hover:shadow-primary/20"
      onClick={() => onImageClick(tattoo)}
    >
      <div className="aspect-square relative overflow-hidden">
        {!imageError ? (
          <img
            src={tattoo.image}
            alt={tattoo.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-darker via-black to-darker flex items-center justify-center border-2 border-gold/30">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center border-2 border-gold/40 shadow-lg shadow-gold/20">
              <span className="text-3xl md:text-4xl font-heading font-bold text-gold">
                {getInitials(tattoo.name)}
              </span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-end">
          <div className="w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-light font-heading font-semibold text-lg mb-1">
              {tattoo.name}
            </h3>
            <p className="text-muted text-sm font-body">
              {tattoo.artist}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TattooCard
