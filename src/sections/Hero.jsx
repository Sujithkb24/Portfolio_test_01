import { useRef } from 'react'
import useSectionAnimations from '../hooks/useSectionAnimations.js'

export default function Hero({ onCta, onContact }) {
  const ref = useRef(null)
  useSectionAnimations(ref, { once: true })

  return (
    <section id="hero" ref={ref} className="hero" data-section>
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="pill" data-animate>
            Available for freelance & full-time
          </div>
          <h1 className="h1" data-animate>
            I build fast, smooth web experiences with a <span className="text-accent">black + red</span> edge.
          </h1>
          <p className="lead muted" data-animate>
            Frontend developer focused on performance, clean UI systems, and subtle motion that feels premium—never
            noisy.
          </p>

          <div className="hero__cta" data-animate>
            <button className="btn" onClick={onCta}>
              View projects
            </button>
            <button className="btn btn--ghost" onClick={onContact}>
              Contact
            </button>
          </div>

          <div className="hero__meta" data-animate>
            <div className="meta">
              <div className="meta__k">Location</div>
              <div className="meta__v">Remote / Your city</div>
            </div>
            <div className="meta">
              <div className="meta__k">Specialty</div>
              <div className="meta__v">React • Animations • 3D</div>
            </div>
            <div className="meta">
              <div className="meta__k">Email</div>
              <div className="meta__v">
                <a className="link" href="mailto:you@example.com">
                  you@example.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__panel" data-animate>
          <div className="shineCard">
            <div className="shineCard__top">
              <div className="shineCard__dot" />
              <div className="shineCard__dot" />
              <div className="shineCard__dot" />
            </div>
            <div className="shineCard__body">
              <div className="codeLine">
                <span className="codeTag">const</span> <span className="codeVar">stack</span> ={' '}
                <span className="codeStr">"React + GSAP + Three"</span>
              </div>
              <div className="codeLine">
                <span className="codeTag">const</span> <span className="codeVar">focus</span> ={' '}
                <span className="codeStr">"UX, performance, polish"</span>
              </div>
              <div className="codeLine">
                <span className="codeFn">ship</span>(<span className="codeStr">"smooth interactions"</span>)
              </div>
              <div className="divider" />
              <p className="muted small">
                Scroll to see sections animate in/out. The 3D background is interactive but kept subtle for clarity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

