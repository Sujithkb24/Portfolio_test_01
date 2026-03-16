import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import NavBar from './components/nav/NavBar.jsx'
import LiquidEther from './components/ui/LiquidEther.jsx';
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import TechStack from './sections/TechStack.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Achievements from './sections/Achievements.jsx'
import Certifications from './sections/Certifications.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const lenisRef = useRef(null)
  const scrollerRef = useRef(null)

  const api = useMemo(() => {
    return {
      scrollTo: (id) => {
        const el = document.getElementById(id)
        if (!el) return
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -72, duration: 1.1 })
          return
        }
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      },
    }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      smoothWheel: true,
      smoothTouch: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const setVh = () => {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
    }
    setVh()
    window.addEventListener('resize', setVh)

    return () => {
      window.removeEventListener('resize', setVh)
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
      ScrollTrigger.killAll()
    }
  }, [])

  useEffect(() => {
    if (!scrollerRef.current) return
    const sections = Array.from(scrollerRef.current.querySelectorAll('section[data-section]'))
    const triggers = sections.map((section) => {
      const id = section.getAttribute('id') || ''
      return ScrollTrigger.create({
        trigger: section,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => id && setActiveSection(id),
        onEnterBack: () => id && setActiveSection(id),
      })
    })
    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <div className="app text-slate-100 relative">
      <LiquidEther
      className="w-full h-full"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -10,
          pointerEvents: 'none',
          opacity: 0.72,
          mixBlendMode: 'screen',
          filter: 'saturate(1.05) contrast(1.03)'
        }}
    colors={[ '#191821', '#833a48', '#d03e3e' ]}
    mouseForce={20}
    cursorSize={190}
    isViscous
    viscous={30}
    iterationsViscous={32}
    iterationsPoisson={32}
    resolution={0.5}
    isBounce={false}
    autoDemo
    autoSpeed={0.5}
    autoIntensity={2.2}
    takeoverDuration={0.25}
    autoResumeDelay={3000}
    autoRampDuration={0.6}
    color0="#0e0e11"
    color1="#d02525"
    color2="#f03838"
/>
      <NavBar active={activeSection} onNav={api.scrollTo} />

      <main ref={scrollerRef} className="page">
        <Hero onCta={() => api.scrollTo('projects')} onContact={() => api.scrollTo('contact')} />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Achievements />
        <Certifications />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
