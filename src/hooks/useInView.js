import { useEffect, useState } from 'react'

/**
 * Tracks whether an element is near the viewport.
 * Used to lazy-mount 3D canvases and pause their render loop off-screen.
 */
export default function useInView(ref, { rootMargin = '200px', once = false } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, rootMargin, once])

  return inView
}
