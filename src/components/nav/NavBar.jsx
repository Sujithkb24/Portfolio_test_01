import { useEffect, useMemo, useState } from 'react'

const LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Tech' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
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

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
      <div className="mx-auto flex h-18 max-w-[1120px] items-center justify-between gap-4 px-4 md:px-6">
        <button
          className="inline-flex items-center gap-2 text-white font-semibold tracking-tight"
          onClick={() => onNav?.('hero')}
          aria-label="Go to top"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-red-500 via-red-400 to-white shadow-lg shadow-red-500/40" />
          <span>Dev Portfolio</span>
        </button>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {items.map((l) => (
            <button
              key={l.id}
              onClick={() => onNav?.(l.id)}
              className={`rounded-full px-3 py-2 text-sm transition ${
                active === l.id
                  ? 'bg-red-600/25 text-white ring-1 ring-red-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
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
          {items.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setOpen(false)
                onNav?.(l.id)
              }}
              className={`rounded-lg border px-3 py-2 text-left text-sm ${
                active === l.id
                  ? 'border-red-500/40 bg-red-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

