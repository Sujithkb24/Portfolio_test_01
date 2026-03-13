export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <div className="brandInline">
            <span className="brandInline__mark" aria-hidden="true" />
            <span className="brandInline__text">Dev Portfolio</span>
          </div>
          <p className="muted small">Black & red theme with a subtle metal shine. Built with React, GSAP, and Three.js.</p>
        </div>
        <div className="footer__right">
          <a className="link" href="#hero">
            Back to top
          </a>
          <span className="muted small">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}

