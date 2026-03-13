import Section from '../components/ui/Section.jsx'

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Design-minded developer with a performance-first mindset"
      kicker="I like clean systems, accessible UI, and motion that supports the content—not the other way around."
    >
      <div className="grid2">
        <div className="panel" data-animate>
          <h3 className="h3">What I do</h3>
          <p className="muted">
            I build responsive web apps with React, focusing on smooth scrolling, consistent component patterns, and a
            polished dark theme aesthetic. I pay extra attention to loading states, micro-interactions, and bundle size.
          </p>
        </div>

        <div className="panel panel--accent" data-animate>
          <h3 className="h3">What you get</h3>
          <ul className="list">
            <li>Modern UI with black/red metal accents</li>
            <li>GSAP transitions that feel premium and restrained</li>
            <li>Three.js background that stays lightweight and readable</li>
            <li>Mobile-first layout and touch-friendly interactions</li>
          </ul>
        </div>
      </div>
    </Section>
  )
}

