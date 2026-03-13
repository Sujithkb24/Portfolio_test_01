import Section from '../components/ui/Section.jsx'

const CERTS = [
  { name: 'Frontend Development', org: 'Platform / Institute', year: '2025' },
  { name: 'React Advanced Patterns', org: 'Platform / Institute', year: '2024' },
  { name: 'Web Performance', org: 'Platform / Institute', year: '2024' },
]

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Learning & proof"
      kicker="Replace these with your real certificates (name, provider, and year)."
    >
      <div className="table" role="list">
        {CERTS.map((c) => (
          <div key={c.name} className="table__row" role="listitem" data-animate>
            <div className="table__main">
              <div className="table__title">{c.name}</div>
              <div className="muted">{c.org}</div>
            </div>
            <div className="table__side">{c.year}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

