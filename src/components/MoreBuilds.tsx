import { useState } from 'react'
import { moreBuilds, type BuildKind } from '../data/projects.ts'
import { ProjectImage } from './ProjectImage.tsx'

type Filter = 'all' | BuildKind

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
]

export function MoreBuilds() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = moreBuilds.filter((build) => filter === 'all' || build.kind === filter)

  return (
    <section className="section section-muted" id="more-builds" aria-labelledby="more-builds-heading">
      <div className="section-heading">
        <h2 id="more-builds-heading">More builds</h2>
        <p>Smaller apps where I learned Flutter, Firebase, ASP.NET and PHP.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter builds">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'filter is-active' : 'filter'}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="build-grid">
        {visible.map((build) => (
          <article className="build-card" key={build.id}>
            <div className="build-shot">
              <ProjectImage src={build.image} name={build.title} />
            </div>
            <p className="kind">{build.kind === 'mobile' ? 'Mobile app' : 'Web app'}</p>
            <h3>{build.title}</h3>
            <p>{build.description}</p>
            <ul className="tags" aria-label="Technologies">
              {build.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <a href={build.href} target="_blank" rel="noreferrer">
              {build.linkLabel} <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
