import { useRef } from 'react'
import useSectionAnimations from '../hooks/useSectionAnimations.js'

export default function Hero({ onCta, onContact }) {
  const ref = useRef(null)
  useSectionAnimations(ref, { once: true })

  return (
    <section
      id="hero"
      ref={ref}
      className="relative py-20 sm:py-24 md:py-28"
      data-section
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200" data-animate>
            Available for freelance & full-time
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl" data-animate>
            I build fast, smooth web experiences with a <span className="bg-gradient-to-r from-white via-white to-red-400 bg-clip-text text-transparent">black + red</span> edge.
          </h1>
          <p className="max-w-2xl text-lg text-slate-300" data-animate>
            Frontend developer focused on performance, clean UI systems, and subtle motion that feels premium—never noisy.
          </p>

          <div className="flex flex-wrap items-center gap-3" data-animate>
            <button
              className="rounded-xl border border-red-500/60 bg-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:bg-red-400"
              onClick={onCta}
            >
              View projects
            </button>
            <button
              className="rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              onClick={onContact}
            >
              Contact
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3" data-animate>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-slate-300">Location</div>
              <div className="font-semibold text-white">Remote / Your city</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-slate-300">Specialty</div>
              <div className="font-semibold text-white">React • Animations • 3D</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-slate-300">Email</div>
              <div className="font-semibold text-white">
                <a className="text-current underline-offset-2 hover:text-red-300" href="mailto:you@example.com">
                  you@example.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid justify-items-end" data-animate>
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/50 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
            <div className="mb-3 flex gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            </div>
            <div className="space-y-2 text-sm text-slate-100">
              <div>
                <span className="text-red-300">const</span>{' '}
                <span className="text-emerald-300">stack</span> = <span className="text-red-400">"React + GSAP + Three"</span>
              </div>
              <div>
                <span className="text-red-300">const</span>{' '}
                <span className="text-emerald-300">focus</span> = <span className="text-red-400">"UX, performance, polish"</span>
              </div>
              <div>
                <span className="text-blue-200">ship</span>(<span className="text-red-400">"smooth interactions"</span>)
              </div>

              <div className="h-px bg-white/10" />

              <p className="text-sm text-slate-400">
                Scroll to see sections animate in/out. The 3D background is interactive but kept subtle for clarity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

