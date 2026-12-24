import React from 'react'

/** Row of filter buttons for the tattoo categories; the chosen one is gold */
const CategoryPills = ({ categories, selected, onSelect, className = '' }) => (
  <div className={`flex flex-wrap justify-center gap-2 sm:gap-3 ${className}`}>
    {categories.map((category) => {
      const active = category.id === selected
      return (
        <button
          key={category.id}
          type="button"
          aria-pressed={active}
          onClick={() => onSelect(category.id)}
          className={`min-h-[44px] rounded-button px-4 py-2 font-body text-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold md:px-5 md:text-base ${
            active
              ? 'bg-gold font-semibold text-black shadow-glow'
              : 'glass border border-white/10 text-muted hover:border-gold/60 hover:text-light'
          }`}
        >
          {category.title}
        </button>
      )
    })}
  </div>
)

export default CategoryPills
