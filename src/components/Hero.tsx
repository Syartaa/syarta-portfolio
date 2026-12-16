import { BrowserFrame } from './BrowserFrame.tsx'
import { ProjectImage } from './ProjectImage.tsx'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow">Hi, I'm Syarta, a full-stack developer in Prishtina.</p>
        <h1 id="hero-heading">I build things to understand how they work.</h1>
        <p className="lede">
          These are my own projects: AI tools that listen to calls and check claims, plus web
          and mobile apps I built to learn new stacks.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#projects">
            See the projects
          </a>
          <a
            className="button button-outline"
            href="https://github.com/Syartaa"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <BrowserFrame className="browser-back" label="ClaimLens preview">
          <ProjectImage src="/projects/claimlens.png" name="ClaimLens" />
        </BrowserFrame>
        <BrowserFrame className="browser-front" label="Sales QA preview">
          <ProjectImage src="/projects/sales-qa.png" name="Sales QA Platform" />
        </BrowserFrame>
      </div>
    </section>
  )
}
