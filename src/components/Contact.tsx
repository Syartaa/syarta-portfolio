import { useReveal } from '../hooks/useReveal.ts'

export function Contact() {
  const ref = useReveal<HTMLElement>()

  return (
    <footer className="contact reveal" id="contact" ref={ref}>
      <div className="contact-inner">
        <h2>Have an idea or a role in mind?</h2>
        <p>I'm always happy to talk about projects, code and new opportunities.</p>
        <p className="email">
          <a href="mailto:syartapajaziti@gmail.com">syartapajaziti@gmail.com</a>
        </p>
        <div className="contact-actions">
          <a className="button button-solid" href="mailto:syartapajaziti@gmail.com">
            Email me
          </a>
          <a
            className="button button-outline"
            href="https://github.com/Syartaa"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="button button-outline"
            href="https://www.linkedin.com/in/syarta-pajaziti-b810a226b/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <p className="copyright">© 2026 Syarta Pajaziti · Prishtina, Kosovo</p>
      </div>
    </footer>
  )
}
