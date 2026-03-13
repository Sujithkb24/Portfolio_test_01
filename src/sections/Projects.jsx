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
      <div className="cards cards--3">
        {PROJECTS.map((p) => (
          <article key={p.name} className="project" data-animate>
            <div className="project__top">
              <h3 className="h3">{p.name}</h3>
              <p className="muted">{p.desc}</p>
            </div>
            <div className="project__tags">
              {p.tags.map((t) => (
                <span key={t} className="chip chip--hot">
                  {t}
                </span>
              ))}
            </div>
            <div className="project__links">
              {p.links.map((l) => (
                <a key={l.label} className="link" href={l.href}>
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

