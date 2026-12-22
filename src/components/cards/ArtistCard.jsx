import React, { useState } from 'react'

const ArtistCard = ({ artist }) => {
  const [imageError, setImageError] = useState(false)
  
  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return 'A'
    const words = name.split(' ')
    if (words.length >= 2) {
      return (words[0][0] + words[words.length - 1][0]).toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }
  
  return (
    <div className="bg-black h-full rounded-card overflow-hidden border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]">
      <div className="aspect-square relative overflow-hidden">
        {!imageError ? (
          <img
            src={artist.image}
            alt={artist.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-darker via-black to-darker flex items-center justify-center border-2 border-gold/30">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center border-2 border-gold/40 shadow-lg shadow-gold/20">
              <span className="text-4xl md:text-5xl font-heading font-bold text-gold">
                {getInitials(artist.name)}
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-2">
          {artist.name}
        </h3>
        <p className="text-gold font-body text-sm md:text-base mb-3">
          {artist.specialization}
        </p>
        <p className="text-muted font-body text-sm md:text-base mb-4 leading-relaxed">
          {artist.philosophy}
        </p>
        {artist.instagram && (
          <a
            href={artist.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-light font-body text-sm transition-colors duration-300"
          >
            @{artist.instagram.split('/').pop()}
          </a>
        )}
      </div>
    </div>
  )
}

export default ArtistCard
