import React from 'react'

const Lightbox = ({ image, onClose }) => {
  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative w-[95vw] h-[95vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 z-10 bg-black text-light text-3xl font-bold min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border-2 border-gold hover:bg-gold hover:text-black transition-all duration-300"
          aria-label="Close"
        >
          ×
        </button>
        <div className="bg-darker rounded-card p-4 md:p-6 flex flex-col h-full">
          <div className="flex-1 flex items-center justify-center overflow-hidden mb-4">
            <img
              src={image.image}
              alt={image.name}
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-card"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="text-center flex-shrink-0">
            <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-2">
              {image.name}
            </h3>
            <p className="text-gold font-body text-sm md:text-base">
              Artist: {image.artist}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
