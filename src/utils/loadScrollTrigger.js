/**
 * Loads GSAP + ScrollTrigger on demand (kept out of the main bundle) and
 * registers the plugin once. Every caller shares the same promise.
 */
let promise

export default function loadScrollTrigger() {
  if (!promise) {
    promise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger)
      // mobile address bars resize the viewport while scrolling; don't re-measure for that
      ScrollTrigger.config({ ignoreMobileResize: true })
      return { gsap, ScrollTrigger }
    })
  }
  return promise
}
