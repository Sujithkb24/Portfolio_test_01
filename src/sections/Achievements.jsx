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
      <div className="cards cards--3">
        {ITEMS.map((i) => (
          <div key={i.title} className="card card--shine" data-animate>
            <div className="card__k">{i.title}</div>
            <p className="muted">{i.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

