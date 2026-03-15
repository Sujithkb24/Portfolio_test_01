import { useEffect, useMemo, useState } from 'react'
import { gsap } from 'gsap'
import {
  Home,
  User,
  Cpu,
  Folder,
  Briefcase,
  Award,
  TicketCheck,
  Mail,
} from 'lucide-react'

const LINKS = [
  { id: 'hero', label: 'Home', Icon: Home, glow: 'from-red-500 to-red-300' },
  { id: 'about', label: 'About', Icon: User, glow: 'from-blue-500 to-blue-300' },
  { id: 'stack', label: 'Tech', Icon: Cpu, glow: 'from-purple-500 to-violet-300' },
  { id: 'projects', label: 'Projects', Icon: Folder, glow: 'from-emerald-400 to-emerald-200' },
  { id: 'experience', label: 'Experience', Icon: Briefcase, glow: 'from-yellow-400 to-amber-200' },
  { id: 'achievements', label: 'Achievements', Icon: Award, glow: 'from-pink-500 to-pink-300' },
  { id: 'certifications', label: 'Certs', Icon: TicketCheck, glow: 'from-cyan-400 to-sky-300' },
  { id: 'contact', label: 'Contact', Icon: Mail, glow: 'from-fuchsia-500 to-fuchsia-300' },
]

export default function NavBar({ active, onNav }) {
  const [open, setOpen] = useState(false)

  const items = useMemo(() => LINKS, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const animateWobble = (target) => {
    gsap.killTweensOf(target)
    gsap.fromTo(
      target,
      { rotation: 0, x: 0, y: 0 },
      {
        rotation: 6,
        x: 2,
        y: -1,
        duration: 0.25,
        yoyo: true,
        repeat: 1,
        ease: 'power1.inOut',
      }
    )
  }

  const animateReset = (target) => {
    gsap.killTweensOf(target)
    gsap.to(target, { rotation: 0, x: 0, y: 0, duration: 0.2, ease: 'power1.out' })
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
      <div className="mx-auto flex h-18 max-w-[1120px] items-center justify-between gap-4 px-4 md:px-6">
        <button
          className="inline-flex items-center gap-3 text-white font-semibold tracking-tight"
          onClick={() => onNav?.('hero')}
          aria-label="Go to top"
        >
          <img
            src="/profile-icon.png"
            alt="Profile"
            className="h-10 w-10 rounded-full border border-white/30 object-cover"
          />
          <span className="text-base md:text-lg">Your Name</span>
        </button>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {items.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNav?.(item.id)}
                onMouseEnter={(e) => {
                  animateWobble(e.currentTarget)
                }}
                onMouseLeave={(e) => {
                  animateReset(e.currentTarget)
                }}
                className={`group relative rounded-full p-2 text-slate-300 transition-all duration-200 ease-out ${
                  isActive
                    ? 'text-white ring-1 ring-red-500/40'
                    : 'hover:text-white'
                }`}
                aria-label={item.label}
              >
                <span
                  className={`pointer-events-none absolute inset-0 rounded-full opacity-0 transition duration-300 group-hover:opacity-100 bg-gradient-to-br ${item.glow} blur-xl`}
                  aria-hidden="true"
                />
                <item.Icon className="relative h-5 w-5 drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]" />
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            className="rounded-xl border border-red-500/40 bg-red-500/90 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:brightness-110"
            onClick={() => onNav?.('contact')}
          >
            Let’s talk
          </button>
          <button
            className="grid h-10 w-10 place-content-center rounded-xl border border-white/15 bg-slate-900/60 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </button>
        </div>
      </div>

      <div className={`${open ? 'grid max-h-80' : 'max-h-0'} overflow-hidden border-t border-white/10 bg-slate-950/75 transition-all duration-300 md:hidden`}>
        <div className="grid gap-2 p-4">
          {items.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setOpen(false)
                  onNav?.(item.id)
                }}
                onMouseEnter={(e) => animateWobble(e.currentTarget)}
                onMouseLeave={(e) => animateReset(e.currentTarget)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  isActive
                    ? 'border-red-500/40 bg-red-500/20 text-white'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
                aria-label={item.label}
              >
                <item.Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}

