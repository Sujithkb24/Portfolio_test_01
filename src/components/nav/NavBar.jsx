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
    <header className="nav">
      <div className="nav__inner">
        <button className="brand" onClick={() => onNav?.('hero')} aria-label="Go to top">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__text">Dev Portfolio</span>
        </button>

        <nav className="nav__links" aria-label="Primary">
          {items.map((l) => (
            <button
              key={l.id}
              className={`nav__link ${active === l.id ? 'is-active' : ''}`}
              onClick={() => onNav?.(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="btn btn--ghost" onClick={() => onNav?.('contact')}>
            Let’s talk
          </button>
          <button
            className="nav__burger"
            onClick={() => setOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav__mobile ${open ? 'is-open' : ''}`}>
        <div className="nav__mobileInner">
          {items.map((l) => (
            <button
              key={l.id}
              className={`nav__mobileLink ${active === l.id ? 'is-active' : ''}`}
              onClick={() => {
                setOpen(false)
                onNav?.(l.id)
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

