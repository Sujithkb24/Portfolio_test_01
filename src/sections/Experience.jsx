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
      <div className="space-y-4" data-animate>
        {ROLES.map((r) => (
          <div key={r.role} className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur-sm md:grid-cols-[10px_1fr]">
            <div className="h-full w-full rounded-full bg-gradient-to-b from-red-500 to-white/30" aria-hidden="true" />
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{r.role}</h3>
                  <p className="text-sm text-slate-300">{r.org}</p>
                </div>
                <time className="text-sm text-slate-400">{r.time}</time>
              </div>
              <ul className="list-disc pl-5 text-slate-200">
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

