import React, { Suspense, lazy, useEffect, useState } from 'react'
import use3DSupport from '../../hooks/use3DSupport'

// three.js + the arm model are only downloaded when someone opens the preview
const ArmPreviewModal = lazy(() => import('./ArmPreviewModal'))

const Lightbox = ({ image, onClose }) => {
  const { webgl } = use3DSupport()
  const [showArm, setShowArm] = useState(false)

  // a new image always opens as a normal photo first
  useEffect(() => {
    setShowArm(false)
  }, [image])

  if (!image) return null

  return (
    <>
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
            <div className="text-center flex-shrink-0" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-2">
                {image.name}
              </h3>
              <p className="text-gold font-body text-sm md:text-base">
                Artist: {image.artist}
              </p>
              {webgl && (
                <button
                  type="button"
                  onClick={() => setShowArm(true)}
                  className="glass mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-button border border-gold/60 px-5 font-body text-sm text-light hover:border-gold hover:text-gold transition-colors"
                >
                  <span aria-hidden="true">◎</span> Preview on Arm (3D)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showArm && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black font-body text-sm text-muted">
              Loading 3D preview…
            </div>
          }
        >
          <ArmPreviewModal tattoo={image} onClose={() => setShowArm(false)} />
        </Suspense>
      )}
    </>
  )
}

export default Lightbox
