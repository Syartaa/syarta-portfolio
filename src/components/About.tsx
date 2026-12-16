import { skillGroups } from '../data/skills.ts'
import { useReveal } from '../hooks/useReveal.ts'

export function About() {
  const ref = useReveal<HTMLElement>()

  return (
    <section className="section reveal" id="about" aria-labelledby="about-heading" ref={ref}>
      <div className="about-grid">
        <div>
          <h2 id="about-heading">About me</h2>
          <p>
            I studied Computer Science &amp; Engineering at UBT and started out building Flutter
            apps. Since then I've moved into full-stack work with .NET and React.
          </p>
          <p>
            I like understanding how systems fit together, so most of my side projects start with
            a question: how would I build that? Right now I'm exploring LLM workflows and
            speech-to-text.
          </p>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tags" aria-label={group.title}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
