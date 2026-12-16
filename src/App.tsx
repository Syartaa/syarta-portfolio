import { About } from './components/About.tsx'
import { BackToTop } from './components/BackToTop.tsx'
import { Contact } from './components/Contact.tsx'
import { FeaturedProject } from './components/FeaturedProject.tsx'
import { Hero } from './components/Hero.tsx'
import { MoreBuilds } from './components/MoreBuilds.tsx'
import { Nav } from './components/Nav.tsx'
import { featuredProjects } from './data/projects.ts'

export default function App() {
  return (
    <>
      <div className="violet-band" id="top">
        <Nav />
        <Hero />
      </div>
      <main>
        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading">
            <h2 id="projects-heading">Featured projects</h2>
            <p>Three projects I designed and built end to end, from the database to the interface.</p>
          </div>
          <div className="featured-list">
            {featuredProjects.map((project, index) => (
              <FeaturedProject
                key={project.id}
                project={project}
                index={index}
                total={featuredProjects.length}
              />
            ))}
          </div>
        </section>
        <MoreBuilds />
        <About />
      </main>
      <Contact />
      <BackToTop />
    </>
  )
}
