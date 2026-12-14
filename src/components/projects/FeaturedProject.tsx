import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import type { Project } from '@/data/projects'

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <div className="featured-project">
      <div className="featured-media">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="featured-content">
        <span className="featured-tag">Featured Project</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tech">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        {(project.githubLink || project.liveLink) && (
          <div className="project-links">
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                <FaGithub /> GitHub
              </a>
            )}
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
                <FaExternalLinkAlt /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
