import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import GalleryCard from '../components/cards/GalleryCard'
import CategoryPills from '../components/ui/CategoryPills'
import Button from '../components/ui/Button'
import use3DSupport from '../hooks/use3DSupport'
import useInView from '../hooks/useInView'
import tattoosData from '../config/tattoos.json'

const WALL_SIZE = 5 // prints on the wall
// "All Works" shows one piece from each of these styles, in this order
const SHOWCASE = ['realism', 'blackwork', 'fineline', 'color', 'potrait']

// How the wall is laid out for 5, 4, 3, 2 or 1 prints. The first print is the large one.
// The wall is 2 columns wide on phones and 4 on larger screens, and always 2 rows high there.
const LAYOUTS = {
  5: ['big', 'small', 'small', 'small', 'small'],
  4: ['big', 'wide', 'small', 'small'],
  3: ['big', 'wide', 'wide'],
  2: ['big', 'big'],
  1: ['solo'],
}
const SPAN = {
  big: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  small: 'col-span-1',
  solo: 'col-span-2 row-span-2 md:col-start-2',
}

const FLIP_OUT = 300 // ms a print takes to turn away
const STAGGER = 45 // ms between one print and the next

/** The prints shown for a category */
function pick(categoryId) {
  const categories = tattoosData.categories.filter((category) => category.tattoos?.length)
  if (categoryId !== 'all') {
    return (categories.find((category) => category.id === categoryId)?.tattoos || []).slice(0, WALL_SIZE)
  }
  const mix = SHOWCASE.map((id) => categories.find((category) => category.id === id)?.tattoos[0]).filter(Boolean)
  const rest = categories.flatMap((category) => category.tattoos).filter((tattoo) => !mix.includes(tattoo))
  return [...mix, ...rest].slice(0, WALL_SIZE)
}

const TattooWorksSectionPreview = ({ onImageClick }) => {
  const wallRef = useRef(null)
  const timer = useRef(0)
  const { reducedMotion } = use3DSupport()
  const seen = useInView(wallRef, { rootMargin: '0px 0px -12% 0px', once: true })
  const [selected, setSelected] = useState('all') // the highlighted filter button
  const [onWall, setOnWall] = useState('all') // the category the prints currently show
  const [phase, setPhase] = useState('idle') // idle | out (turning away) | in (about to turn back)
  const tattoos = useMemo(() => pick(onWall), [onWall])
  const layout = LAYOUTS[tattoos.length] || LAYOUTS[WALL_SIZE]

  useEffect(() => () => clearTimeout(timer.current), [])

  const choose = (id) => {
    if (id === selected) return
    setSelected(id)
    // fetch the new photos while the prints turn away
    pick(id).forEach((tattoo) => {
      new Image().src = tattoo.image
    })
    clearTimeout(timer.current)
    if (reducedMotion) {
      setOnWall(id)
      setPhase('idle')
      return
    }
    // the prints turn away, swap their photos while edge-on, then turn back
    setPhase('out')
    timer.current = setTimeout(() => {
      setOnWall(id)
      setPhase('in')
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('idle')))
    }, FLIP_OUT + STAGGER * (WALL_SIZE - 1))
  }

  const pose = (index) => {
    if (!seen) return { opacity: 0, transform: 'translateY(28px) rotateX(10deg)' }
    if (phase === 'out') {
      const delay = `${index * STAGGER}ms`
      return { opacity: 0, transform: 'rotateY(88deg)', transition: `transform ${FLIP_OUT}ms ease-in ${delay}, opacity ${FLIP_OUT}ms ease-in ${delay}` }
    }
    if (phase === 'in') return { opacity: 0, transform: 'rotateY(-88deg)', transition: 'none' }
    const delay = `${index * 70}ms`
    return { opacity: 1, transform: 'none', transition: `transform 600ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}, opacity 450ms ease-out ${delay}` }
  }

  return (
    <ScrollSection id="tattoo-works" className="py-section px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader title="Tattoo Works" subtitle="Our Portfolio" className="!mb-8" />
        </AnimatedElement>

        <AnimatedElement animation="fadeIn" delay={0.2}>
          <CategoryPills categories={tattoosData.categories} selected={selected} onSelect={choose} className="mb-10 md:mb-12" />
        </AnimatedElement>

        {/* the gallery wall: one large print and up to four smaller ones */}
        <div
          ref={wallRef}
          className="mx-auto mb-10 grid max-w-6xl auto-rows-[44vw] grid-cols-2 gap-3 [perspective:1600px] sm:auto-rows-[230px] sm:gap-5 md:grid-cols-4 lg:auto-rows-[250px]"
        >
          {tattoos.map((tattoo, index) => (
            <div key={index} className={`${SPAN[layout[index]]} will-change-transform`} style={pose(index)}>
              <GalleryCard tattoo={tattoo} onOpen={onImageClick} feature={layout[index] === 'big' || layout[index] === 'solo'} tilt={!reducedMotion} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/tattoo-works">
            <Button variant="secondary">View More</Button>
          </Link>
        </div>
      </div>
    </ScrollSection>
  )
}

export default TattooWorksSectionPreview
