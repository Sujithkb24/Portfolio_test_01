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
      <div className="cards">
        {STACK.map((row) => (
          <div key={row.k} className="card" data-animate>
            <div className="card__k">{row.k}</div>
            <div className="chips">
              {row.v.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

