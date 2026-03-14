import Section from '../components/ui/Section.jsx'

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Design-minded developer with a performance-first mindset"
      kicker="I like clean systems, accessible UI, and motion that supports the content—not the other way around."
    >
      <div className="grid gap-4 md:grid-cols-2" data-animate>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-sm">
          <h3 className="mt-0 text-xl font-semibold text-white">What I do</h3>
          <p className="mt-2 text-slate-300">
            I build responsive web apps with React, focusing on smooth scrolling, consistent component patterns, and a
            polished dark theme aesthetic. I pay extra attention to loading states, micro-interactions, and bundle size.
          </p>
        </article>

        <article className="rounded-2xl border border-red-500/40 bg-gradient-to-b from-red-500/10 to-slate-950/70 p-6 text-slate-50 shadow-glow backdrop-blur-sm">
          <h3 className="mt-0 text-xl font-semibold text-white">What you get</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-200">
            <li>Modern UI with black/red metal accents</li>
            <li>GSAP transitions that feel premium and restrained</li>
            <li>Three.js background that stays lightweight and readable</li>
            <li>Mobile-first layout and touch-friendly interactions</li>
          </ul>
        </article>
      </div>
    </Section>
  )
}

