import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'

/**
 * Toast - custom alert message (rendered via portal for viewport centering)
 * @param {string} message - Text to display
 * @param {boolean} visible - Whether to show the toast
 * @param {function} onClose - Callback when toast closes
 * @param {number} duration - Display time in ms (default 1500)
 */
const Toast = ({ message, visible, onClose, duration = 1500 }) => {
  useEffect(() => {
    if (visible && message) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [visible, message, duration, onClose])

  if (!visible || !message) return null

  return createPortal(
    <div
      className="fixed top-0 left-0 right-0 z-[9999] flex justify-center pt-4 pointer-events-none"
      role="alert"
    >
      <div className="inline-flex items-center gap-3 px-6 py-4 bg-white text-black border-2 border-gold rounded-card shadow-2xl font-body min-w-[280px] max-w-[90vw] pointer-events-auto animate-toast-fade">
        <svg className="w-6 h-6 shrink-0 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <span>{message}</span>
      </div>
    </div>,
    document.body
  )
}

export default Toast
