import { useRef, useState } from 'react'
import useSectionAnimations from '../hooks/useSectionAnimations.js'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const ref = useRef(null)
  useSectionAnimations(ref)

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-20 md:py-24" data-section>
      <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-300/90" data-animate>
            Contact
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-4xl" data-animate>
            Let’s build something sleek
          </h2>
          <p className="mt-3 max-w-2xl text-slate-300" data-animate>
            This form is UI-only by default. Hook it up to your email provider or backend when you’re ready.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2" data-animate>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-sm">
            <h3 className="mb-4 text-xl font-semibold text-white">Direct</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Email</span>
                <a className="text-red-300 hover:text-white" href="mailto:you@example.com">
                  you@example.com
                </a>
              </div>
              <div className="flex justify-between">
                <span>GitHub</span>
                <a className="text-red-300 hover:text-white" href="#" target="_blank" rel="noreferrer">
                  github.com/your-handle
                </a>
              </div>
              <div className="flex justify-between">
                <span>LinkedIn</span>
                <a className="text-red-300 hover:text-white" href="#" target="_blank" rel="noreferrer">
                  linkedin.com/in/your-handle
                </a>
              </div>
            </div>
          </div>

          <form
            className="rounded-2xl border border-red-500/40 bg-gradient-to-b from-red-500/10 to-slate-900/75 p-6 shadow-glow backdrop-blur-sm"
            data-animate
            onSubmit={(e) => {
              e.preventDefault()
              setStatus('sent')
              window.setTimeout(() => setStatus('idle'), 1600)
            }}
          >
            <h3 className="mb-4 text-xl font-semibold text-white">Message</h3>
            <div className="grid gap-4">
              <label className="grid gap-1 text-sm text-slate-200">
                <span>Name</span>
                <input
                  className="rounded-lg border border-white/20 bg-slate-950/50 p-2.5 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="grid gap-1 text-sm text-slate-200">
                <span>Email</span>
                <input
                  className="rounded-lg border border-white/20 bg-slate-950/50 p-2.5 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  required
                />
              </label>
              <label className="grid gap-1 text-sm text-slate-200">
                <span>Message</span>
                <textarea
                  className="min-h-[130px] resize-y rounded-lg border border-white/20 bg-slate-950/50 p-2.5 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                  name="message"
                  placeholder="What are we building?"
                  required
                />
              </label>
              <button
                className="rounded-xl border border-red-500/60 bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-400"
                type="submit"
              >
                {status === 'sent' ? 'Sent' : 'Send message'}
              </button>
              <p className="text-sm text-slate-300">Tip: update `src/sections/Contact.jsx` with your real links.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

