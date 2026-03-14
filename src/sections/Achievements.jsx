import Section from '../components/ui/Section.jsx'

const ITEMS = [
  {
    title: 'Performance pass',
    desc: 'Shipped a landing page with consistent 90+ Lighthouse scores after optimizing images, fonts, and layout shifts.',
  },
  {
    title: 'UI consistency',
    desc: 'Introduced a token-based dark theme with reusable components, reducing UI drift across pages.',
  },
  {
    title: 'Animation system',
    desc: 'Standardized scroll-triggered reveal patterns with GSAP to keep motion minimal and maintainable.',
  },
]

export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Highlights"
      kicker="Small wins that compound into a better product experience."
    >
      <div className="grid gap-4 md:grid-cols-3" data-animate>
        {ITEMS.map((i) => (
          <article key={i.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-glow backdrop-blur-sm">
            <h3 className="text-lg font-bold text-white">{i.title}</h3>
            <p className="mt-2 text-slate-300">{i.desc}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

