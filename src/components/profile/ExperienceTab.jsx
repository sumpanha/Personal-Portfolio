import { ArrowUpRight, Code2, GraduationCap, Server, Users } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { EDUCATION, EXPERIENCE } from '../../data/profile'
import { EXPERIENCE_PROJECTS, getProjectById } from '../../data/projectShowcase'
import Reveal from '../common/Reveal'

const EXPERIENCE_ICONS = {
  lead: Users,
  server: Server,
  code: Code2,
}

export default function ExperienceTab() {
  const { openProject, goToTab } = useUI()

  return (
    <div className="tab-single">
      <Reveal as="section" delay={0} className="fb-card fb-card-pad">
        <div className="card-head-row">
          <h2 className="fb-section-title">Experience</h2>
          <span className="meta-text">{EXPERIENCE.length} roles</span>
        </div>
        <ol className="exp-list">
          {EXPERIENCE.map((entry) => {
            const Icon = EXPERIENCE_ICONS[entry.icon] || Code2
            const projectIds = (EXPERIENCE_PROJECTS[entry.id] || []).filter((id) =>
              getProjectById(id),
            )
            return (
              <li className="exp-item" key={entry.id}>
                <span className="exp-icon" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <div className="exp-body">
                  <div className="exp-head">
                    <h3 className="exp-role">{entry.role}</h3>
                    <span className="chip exp-period-chip">{entry.period}</span>
                  </div>
                  <p className="exp-org">{entry.org}</p>
                  <p className="exp-detail">{entry.detail}</p>
                  {projectIds.length > 0 && (
                    <div className="exp-projects">
                      <span className="meta-text">Related projects:</span>
                      <div className="exp-project-row">
                        {projectIds.map((id) => {
                          const project = getProjectById(id)
                          return (
                            <button
                              type="button"
                              key={id}
                              className="chip chip-button exp-project-chip"
                              onClick={() => openProject(id)}
                              title={`Open ${project.title} case study`}
                            >
                              {project.title}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </Reveal>

      <Reveal as="section" delay={0.08} className="fb-card fb-card-pad">
        <div className="card-head-row">
          <h2 className="fb-section-title">Education</h2>
          <span className="meta-text">{PROFILE_STUDY_PERIOD}</span>
        </div>
        <ol className="edu-list edu-list-timeline">
          {EDUCATION.map((item) => (
            <li className="edu-item" key={item.id}>
              <span className="edu-icon" aria-hidden="true">
                <GraduationCap size={19} />
              </span>
              <div className="edu-body">
                <div className="exp-head">
                  <p className="edu-school">{item.school}</p>
                  <span className="chip exp-period-chip">{item.period}</span>
                </div>
                <p className="edu-program">{item.program}</p>
                <p className="meta-text">{item.detail}</p>
                <p className="edu-meta">{item.location}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="exp-footnote">
          <span className="meta-text">
            Building real projects alongside university coursework.
          </span>
          <button
            type="button"
            className="link-btn"
            onClick={() => goToTab('projects', { scroll: true })}
          >
            Browse projects <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </Reveal>
    </div>
  )
}

const PROFILE_STUDY_PERIOD = EDUCATION[0]?.period || ''
