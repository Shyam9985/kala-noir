import React from 'react'

const STAR =
  'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z'

/**
 * A row of five stars, `rating` of them gold.
 * `decorative` hides the row from screen readers (when it is not a real score).
 */
const StarRating = ({ rating = 5, size = 'h-4 w-4', decorative = false, className = '' }) => (
  <span
    className={`inline-flex gap-1 ${className}`}
    {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `Rated ${rating} out of 5` })}
  >
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`${size} ${i < rating ? 'text-gold' : 'text-light/15'}`}>
        <path d={STAR} />
      </svg>
    ))}
  </span>
)

export default StarRating
