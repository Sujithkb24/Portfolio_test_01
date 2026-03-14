import { useRef } from 'react'
import useSectionAnimations from '../../hooks/useSectionAnimations.js'

export default function Section({ id, eyebrow, title, kicker, children, once = false }) {
  const ref = useRef(null)
  useSectionAnimations(ref, { once })

  return (
    <section
      id={id}
      ref={ref}
      className="py-16 sm:py-20 md:py-24"
      data-section
    >
      <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-300/90" data-animate>
            {eyebrow}
          </div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl" data-animate>
            {title}
          </h2>
          {kicker ? (
            <p className="mt-3 max-w-2xl text-slate-300" data-animate>
              {kicker}
            </p>
          ) : null}
        </div>

        <div className="space-y-6">{children}</div>
      </div>
    </section>
  )
}

