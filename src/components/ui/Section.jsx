import { useRef } from 'react'
import useSectionAnimations from '../../hooks/useSectionAnimations.js'

export default function Section({ id, eyebrow, title, kicker, children, once = false }) {
  const ref = useRef(null)
  useSectionAnimations(ref, { once })

  return (
    <section id={id} ref={ref} className="section" data-section>
      <div className="container">
        <div className="section__head">
          <div className="eyebrow" data-animate>
            {eyebrow}
          </div>
          <h2 className="h2" data-animate>
            {title}
          </h2>
          {kicker ? (
            <p className="muted section__kicker" data-animate>
              {kicker}
            </p>
          ) : null}
        </div>

        <div className="section__body">{children}</div>
      </div>
    </section>
  )
}

