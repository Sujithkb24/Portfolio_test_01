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
      <div className="space-y-3" role="list">
        {CERTS.map((c) => (
          <div key={c.name} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 shadow-sm" role="listitem" data-animate>
            <div>
              <div className="text-base font-semibold text-white">{c.name}</div>
              <p className="text-sm text-slate-300">{c.org}</p>
            </div>
            <span className="text-sm font-semibold text-slate-200">{c.year}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}

