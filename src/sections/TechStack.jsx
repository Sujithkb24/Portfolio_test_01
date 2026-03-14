import Section from '../components/ui/Section.jsx'

const STACK = [
  { k: 'Frontend', v: ['React', 'Vite', 'Type-safe patterns', 'Accessibility'] },
  { k: 'Animation', v: ['GSAP', 'ScrollTrigger', 'Motion systems', 'Reduced-motion support'] },
  { k: '3D', v: ['Three.js', '@react-three/fiber', '@react-three/drei'] },
  { k: 'Styling', v: ['CSS variables', 'Design tokens', 'Responsive layouts'] },
  { k: 'Tooling', v: ['ESLint', 'Git workflows', 'Perf budgets'] },
]

export default function TechStack() {
  return (
    <Section
      id="stack"
      eyebrow="Tech stack"
      title="Tools I trust for fast, smooth UI"
      kicker="Lean setup, predictable structure, and animations integrated into the layout—without turning the site into a demo."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-animate>
        {STACK.map((row) => (
          <article key={row.k} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white">{row.k}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {row.v.map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-slate-200">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

