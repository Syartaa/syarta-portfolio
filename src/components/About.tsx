import { skillGroups } from '../data/skills.ts'

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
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
            <div key={group.title}>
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
