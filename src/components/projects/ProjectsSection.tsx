import { SectionTitle } from '@/components/shared/SectionTitle'
import { projects } from '@/data/projects'
import { ProjectCard } from './ProjectCard'
import { FeaturedProject } from './FeaturedProject'

export function ProjectsSection() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="projects">
      <div className="container">
        <SectionTitle eyebrow="Featured work">
          My <span className="text-gradient">Projects</span>
        </SectionTitle>

        {featured && <FeaturedProject project={featured} />}

        <div className="projects-grid">
          {rest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
