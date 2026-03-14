import Section from '../components/ui/Section.jsx'

const PROJECTS = [
  {
    name: 'Smooth Commerce UI',
    desc: 'High-performance storefront with GSAP transitions, lazy-loaded routes, and accessibility-first components.',
    tags: ['React', 'GSAP', 'Perf'],
    links: [{ label: 'Live', href: '#' }, { label: 'Code', href: '#' }],
  },
  {
    name: 'Dashboard System',
    desc: 'Token-driven design system with dark theme variants, data tables, and polished empty/loading states.',
    tags: ['UI', 'Design tokens', 'Responsive'],
    links: [{ label: 'Case study', href: '#' }],
  },
  {
    name: '3D Landing',
    desc: 'Subtle interactive Three.js background paired with clean typography and scroll-based section choreography.',
    tags: ['Three.js', 'R3F', 'ScrollTrigger'],
    links: [{ label: 'Demo', href: '#' }],
  },
]

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      kicker="A few builds that balance visual polish with readable UX and lightweight implementation."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-animate>
        {PROJECTS.map((p) => (
          <article key={p.name} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-glow backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-white">{p.name}</h3>
            <p className="mt-2 text-slate-300">{p.desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-medium text-red-100">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.label} href={l.href} className="text-sm font-semibold text-red-300 transition hover:text-white">
                  {l.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

