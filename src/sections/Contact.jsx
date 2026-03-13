import { useRef, useState } from 'react'
import useSectionAnimations from '../hooks/useSectionAnimations.js'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const ref = useRef(null)
  useSectionAnimations(ref)

  return (
    <section id="contact" ref={ref} className="section" data-section>
      <div className="container">
        <div className="section__head">
          <div className="eyebrow" data-animate>
            Contact
          </div>
          <h2 className="h2" data-animate>
            Let’s build something sleek
          </h2>
          <p className="muted section__kicker" data-animate>
            This form is UI-only by default. Hook it up to your email provider or backend when you’re ready.
          </p>
        </div>

        <div className="grid2">
          <div className="panel" data-animate>
            <h3 className="h3">Direct</h3>
            <div className="contactRow">
              <div className="muted">Email</div>
              <a className="link" href="mailto:you@example.com">
                you@example.com
              </a>
            </div>
            <div className="contactRow">
              <div className="muted">GitHub</div>
              <a className="link" href="#" target="_blank" rel="noreferrer">
                github.com/your-handle
              </a>
            </div>
            <div className="contactRow">
              <div className="muted">LinkedIn</div>
              <a className="link" href="#" target="_blank" rel="noreferrer">
                linkedin.com/in/your-handle
              </a>
            </div>
          </div>

          <form
            className="panel panel--accent"
            data-animate
            onSubmit={(e) => {
              e.preventDefault()
              setStatus('sent')
              window.setTimeout(() => setStatus('idle'), 1600)
            }}
          >
            <h3 className="h3">Message</h3>
            <div className="form">
              <label className="field">
                <span className="field__label">Name</span>
                <input className="input" name="name" autoComplete="name" placeholder="Your name" required />
              </label>
              <label className="field">
                <span className="field__label">Email</span>
                <input
                  className="input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  required
                />
              </label>
              <label className="field">
                <span className="field__label">Message</span>
                <textarea className="input input--area" name="message" placeholder="What are we building?" required />
              </label>
              <button className="btn" type="submit">
                {status === 'sent' ? 'Sent' : 'Send message'}
              </button>
              <p className="muted small">Tip: update `src/sections/Contact.jsx` with your real links.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

