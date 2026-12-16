import type { FeaturedProject as FeaturedProjectData } from '../data/projects.ts'
import { useReveal } from '../hooks/useReveal.ts'
import { BrowserFrame } from './BrowserFrame.tsx'
import { ProjectImage } from './ProjectImage.tsx'

type FeaturedProjectProps = {
  project: FeaturedProjectData
  index: number
  total: number
}

export function FeaturedProject({ project, index, total }: FeaturedProjectProps) {
  const reversed = index % 2 === 1
  const ref = useReveal<HTMLElement>()

  return (
    <article
      ref={ref}
      className={reversed ? 'featured-row is-reversed reveal' : 'featured-row reveal'}
    >
      <div className="shot-panel">
        <BrowserFrame label={`${project.title} screenshot`}>
          <ProjectImage src={project.image} name={project.title} />
        </BrowserFrame>
      </div>
      <div className="featured-copy">
        <p className="eyebrow">
          Project {index + 1} of {total}
        </p>
        <h3>{project.title}</h3>
        <p className="subtitle">{project.subtitle}</p>
        <p>{project.description}</p>
        <ul>
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="featured-actions">
          {project.repoUrl ? (
            <a className="button button-solid" href={project.repoUrl} target="_blank" rel="noreferrer">
              View code
            </a>
          ) : null}
          {project.demoUrl ? (
            <a className="button button-ghost" href={project.demoUrl} target="_blank" rel="noreferrer">
              Live demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
