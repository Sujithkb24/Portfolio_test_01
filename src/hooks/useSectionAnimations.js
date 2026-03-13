import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useSectionAnimations(sectionRef, options = {}) {
  const { once = false } = options

  useLayoutEffect(() => {
    const section = sectionRef?.current
    if (!section) return

    const reduceMotion =
      typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      const targets = section.querySelectorAll('[data-animate]')
      gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform' })
      return
    }

    const ctx = gsap.context(() => {
      const targets = section.querySelectorAll('[data-animate]')
      const base = { clearProps: 'transform,opacity' }

      gsap.set(targets, { opacity: 0, y: 10 })

      const tlIn = gsap.timeline({ paused: true })
      tlIn.to(targets, {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.8,
        ease: 'power2.out',
      })

      const tlOut = gsap.timeline({ paused: true })
      tlOut.to(targets, { opacity: 0, y: -8, stagger: 0.03, duration: 0.45, ease: 'power1.in' })

      ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        end: 'bottom 30%',
        onEnter: () => {
          tlOut.pause(0)
          tlIn.restart()
        },
        onEnterBack: () => {
          tlOut.pause(0)
          tlIn.restart()
        },
        onLeave: () => {
          if (once) return
          tlIn.pause(0)
          tlOut.restart()
        },
        onLeaveBack: () => {
          if (once) return
          tlIn.pause(0)
          tlOut.restart()
        },
      })

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onRefresh: () => gsap.set(targets, base),
      })
    }, section)

    return () => ctx.revert()
  }, [sectionRef, once])
}

