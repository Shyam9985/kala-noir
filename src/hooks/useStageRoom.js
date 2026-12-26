import { useEffect, useState } from 'react'

// The pinned stages (Services, Our Process) fill the screen. Below these heights their
// text no longer fits around the 3D stage, so the plain version is shown instead.
const MIN_HEIGHT = 520 // phone layout: heading, stage, text, dots
const MIN_HEIGHT_WIDE = 560 // from 768px wide: the whole list of services beside the stage

const hasRoom = () => window.innerHeight >= (window.innerWidth >= 768 ? MIN_HEIGHT_WIDE : MIN_HEIGHT)

/**
 * Is the window tall enough for a full-screen pinned stage?
 *
 * A phone held sideways is not. The answer follows rotation and window resizing.
 * On touch screens a change of height alone is ignored: the height changes every time
 * the browser's address bar slides away, and swapping the layout in the middle of a
 * scroll would make the page jump.
 */
export default function useStageRoom() {
  const [room, setRoom] = useState(hasRoom)

  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches
    let width = window.innerWidth
    const check = () => {
      if (touch && window.innerWidth === width) return
      width = window.innerWidth
      setRoom(hasRoom())
    }
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return room
}
