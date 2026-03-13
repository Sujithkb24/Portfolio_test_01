import Section from '../components/ui/Section.jsx'

const ROLES = [
  {
    role: 'Frontend Developer',
    org: 'Company / Client',
    time: '2024 — Present',
    points: [
      'Built reusable UI patterns with a token-driven dark theme.',
      'Improved navigation feel with smooth scrolling and restrained transitions.',
      'Optimized LCP/CLS with better asset loading and layout discipline.',
    ],
  },
  {
    role: 'Web Developer',
    org: 'Studio / Freelance',
    time: '2022 — 2024',
    points: [
      'Delivered responsive marketing sites and dashboards.',
      'Created lightweight animation systems using GSAP + ScrollTrigger.',
      'Collaborated with designers to keep motion purposeful and consistent.',
    ],
  },
]

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Work history"
      kicker="Clear timelines, measurable improvements, and stable UI delivery."
    >
      <div className="timeline">
        {ROLES.map((r) => (
          <div key={r.role} className="timeline__item" data-animate>
            <div className="timeline__bar" aria-hidden="true" />
            <div className="timeline__content">
              <div className="timeline__top">
                <div>
                  <div className="timeline__role">{r.role}</div>
                  <div className="muted">{r.org}</div>
                </div>
                <div className="timeline__time">{r.time}</div>
              </div>
              <ul className="list">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

