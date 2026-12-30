import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import Modal from '../common/Modal'
import { useUI } from '../../context/UIContext'
import { CATEGORY_META, STATUS_META } from '../../data/profile'
import { PROJECT_CARDS, getProjectById } from '../../data/projectShowcase'
import { SkillIcon } from '../../utils/techIcons'

const METHOD_TONE = {
  GET: 'method-get',
  POST: 'method-post',
  PUT: 'method-put',
  DELETE: 'method-delete',
  PATCH: 'method-patch',
}

function DetailList({ title, items }) {
  if (!items || items.length === 0) return null
  return (
    <section className="case-section">
      <h3 className="case-section-title">{title}</h3>
      <ul className="case-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default function CaseStudyModal() {
  const { projectId, closeProject, openProject } = useUI()
  const project = projectId ? getProjectById(projectId) : null

  const currentIndex = project ? PROJECT_CARDS.findIndex((item) => item.id === project.id) : -1
  const prevProject =
    currentIndex >= 0
      ? PROJECT_CARDS[(currentIndex - 1 + PROJECT_CARDS.length) % PROJECT_CARDS.length]
      : null
  const nextProject =
    currentIndex >= 0 ? PROJECT_CARDS[(currentIndex + 1) % PROJECT_CARDS.length] : null

  const category = project ? CATEGORY_META[project.category] : null
  const status = project ? STATUS_META[project.status] : null

  return (
    <Modal
      open={Boolean(project)}
      onClose={closeProject}
      size="xl"
      label={project ? `${project.title} case study` : 'Project case study'}
      panelClassName="case-study-panel"
    >
      {project && (
        <div className="case-study">
          <div className="case-hero">
            <img src={project.image} alt={`${project.title} preview`} className="case-hero-img" />
            <div className="case-hero-scrim" aria-hidden="true" />
            <div className="case-hero-text">
              <div className="case-hero-chips">
                <span className="chip chip-blue">{category?.label || project.category}</span>
                {status?.label ? <span className="chip">{status.label}</span> : null}
                {project.year ? <span className="chip">{project.year}</span> : null}
              </div>
              <h2 className="case-title">{project.title}</h2>
              <p className="case-tagline">{project.description}</p>
              {project.role ? (
                <p className="case-role">
                  Role: <strong>{project.role}</strong>
                </p>
              ) : null}
            </div>
          </div>

          <div className="case-body">
            <div className="case-actions">
              {project.demo && (
                <a
                  className="btn btn-primary"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Live demo
                </a>
              )}
              {project.github && (
                <a
                  className="btn btn-secondary"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub size={16} aria-hidden="true" />
                  View source
                </a>
              )}
              {project.docs && (
                <a
                  className="btn btn-secondary"
                  href={project.docs}
                  target="_blank"
                  rel="noreferrer"
                >
                  Documentation
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="case-grid">
              <div className="case-main">
                {project.problem && (
                  <section className="case-section">
                    <h3 className="case-section-title">The problem</h3>
                    <p className="case-copy">{project.problem}</p>
                  </section>
                )}
                {project.solution && (
                  <section className="case-section">
                    <h3 className="case-section-title">The solution</h3>
                    <p className="case-copy">{project.solution}</p>
                  </section>
                )}
                <DetailList title="What I built" items={project.highlights} />
                <DetailList title="Responsibilities" items={project.responsibilities} />
                <DetailList title="Challenges" items={project.challenges} />
                <DetailList title="Results" items={project.results} />
              </div>

              <aside className="case-aside">
                {project.architecture?.length > 0 && (
                  <section className="case-section">
                    <h3 className="case-section-title">Architecture</h3>
                    <ol className="case-arch">
                      {project.architecture.map((layer, index) => (
                        <li key={layer}>
                          <span className="case-arch-index">{String(index + 1).padStart(2, '0')}</span>
                          {layer}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                <section className="case-section">
                  <h3 className="case-section-title">Tech stack</h3>
                  <div className="post-tech">
                    {project.tech.map((tech) => (
                      <span className="chip tech-chip" key={tech}>
                        <SkillIcon name={tech} size={13} />
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {project.endpoints?.length > 0 && (
                  <section className="case-section">
                    <h3 className="case-section-title">API endpoints</h3>
                    <ul className="case-endpoints">
                      {project.endpoints.map((endpoint) => (
                        <li key={`${endpoint.method}-${endpoint.path}`}>
                          <span className={`case-method ${METHOD_TONE[endpoint.method] || ''}`}>
                            {endpoint.method}
                          </span>
                          <code>{endpoint.path}</code>
                        </li>
                      ))}
                    </ul>
                    <p className="meta-text case-endpoints-note">
                      Documented endpoint examples from the project repository.
                    </p>
                  </section>
                )}
              </aside>
            </div>

            <footer className="case-footer">
              {prevProject && (
                <button
                  type="button"
                  className="case-nav-btn"
                  onClick={() => openProject(prevProject.id)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>
                    <span className="case-nav-label">Previous project</span>
                    <span className="case-nav-title">{prevProject.title}</span>
                  </span>
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  className="case-nav-btn case-nav-btn-next"
                  onClick={() => openProject(nextProject.id)}
                >
                  <span>
                    <span className="case-nav-label">Next project</span>
                    <span className="case-nav-title">{nextProject.title}</span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </footer>
          </div>
        </div>
      )}
    </Modal>
  )
}
