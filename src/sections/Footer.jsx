export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-t from-slate-950/60 to-transparent py-10">
      <div className="mx-auto flex flex-wrap items-end justify-between gap-4 px-4 sm:px-6 max-w-[1120px]">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-red-500 via-red-400 to-white shadow-lg shadow-red-500/40" />
            Dev Portfolio
          </div>
          <p className="text-sm text-slate-300">Black & red theme with a subtle metal shine. Built with React, GSAP, and Three.js.</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          <a className="font-semibold text-red-300 hover:text-white" href="#hero">
            Back to top
          </a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}

