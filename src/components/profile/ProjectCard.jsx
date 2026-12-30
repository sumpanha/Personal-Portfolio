import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { CATEGORY_META, STATUS_META } from '../../data/profile'
import Reveal from '../common/Reveal'
import { SkillIcon } from '../../utils/techIcons'

export default function ProjectCard({ project, onOpen, index = 0 }) {
  const category = CATEGORY_META[project.category]
  const status = STATUS_META[project.status]

  return (
    <Reveal
      as="article"
      className="fb-card project-card"
      delay={Math.min(index, 8) * 0.045}
    >
      <button
        type="button"
        className="project-card-media"
        onClick={() => onOpen(project.id)}
        aria-label={`Open ${project.title} case study`}
      >
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        <span className="project-card-media-cta">
          <ArrowUpRight size={15} aria-hidden="true" />
          Case study
        </span>
      </button>

      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="chip chip-blue">{category?.label || project.category}</span>
          {status?.label ? <span className="chip">{status.label}</span> : null}
          {project.year ? <span className="meta-text project-year">{project.year}</span> : null}
        </div>

        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.description}</p>

        <div className="post-tech" aria-label="Technologies used">
          {project.tech.slice(0, 5).map((tech) => (
            <span className="chip tech-chip" key={tech}>
              <SkillIcon name={tech} size={12} />
              {tech}
            </span>
          ))}
          {project.tech.length > 5 ? (
            <span className="chip tech-chip tech-chip-more">+{project.tech.length - 5}</span>
          ) : null}
        </div>

        <div className="project-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpen(project.id)}
          >
            Case study
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          {project.github && (
            <a
              className="btn btn-secondary btn-sm"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} source on GitHub`}
            >
              <FaGithub size={14} aria-hidden="true" />
              Source
            </a>
          )}
          {project.demo && (
            <a
              className="btn btn-secondary btn-sm"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink size={14} aria-hidden="true" />
              Demo
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
