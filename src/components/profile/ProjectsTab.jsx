import { useMemo, useState } from 'react'
import { Filter, X } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { PROJECT_CATEGORIES } from '../../data/projects'
import { CATEGORY_META } from '../../data/profile'
import { PROJECT_CARDS } from '../../data/projectShowcase'
import Reveal from '../common/Reveal'
import ProjectCard from './ProjectCard'

function matchesSkill(project, skill) {
  if (!skill) return true
  const needle = skill.toLowerCase()
  return project.tech.some((tech) => {
    const lower = tech.toLowerCase()
    return lower === needle || lower.includes(needle) || needle.includes(lower)
  })
}

export default function ProjectsTab() {
  const { openProject, skillFilter, clearSkillFilter } = useUI()
  const [category, setCategory] = useState('all')

  const filtered = useMemo(
    () =>
      PROJECT_CARDS.filter((project) => {
        const categoryOk = category === 'all' || project.category === category
        return categoryOk && matchesSkill(project, skillFilter)
      }),
    [category, skillFilter],
  )

  return (
    <div className="tab-single">
      <Reveal as="section" className="fb-card fb-card-pad projects-header-card">
        <div className="card-head-row">
          <div>
            <h2 className="fb-section-title">Projects</h2>
            <p className="meta-text">
              {PROJECT_CARDS.length} real builds — backend APIs, full-stack apps, frontends and a mobile client.
            </p>
          </div>
          <span className="chip projects-count-chip">
            <Filter size={13} aria-hidden="true" />
            {filtered.length} shown
          </span>
        </div>

        <div className="projects-filters" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((key) => {
            const active = category === key
            return (
              <button
                key={key}
                type="button"
                className={`chip filter-chip ${active ? 'filter-chip-active' : ''}`}
                aria-pressed={active}
                onClick={() => setCategory(key)}
              >
                {key === 'all' ? 'All' : CATEGORY_META[key]?.label || key}
              </button>
            )
          })}
        </div>

        {skillFilter && (
          <div className="skill-filter-banner">
            <span>
              Filtered by skill: <strong>{skillFilter}</strong>
            </span>
            <button
              type="button"
              className="skill-filter-clear"
              onClick={clearSkillFilter}
              aria-label="Clear skill filter"
            >
              <X size={14} aria-hidden="true" />
              Clear filter
            </button>
          </div>
        )}
      </Reveal>

      {filtered.length > 0 ? (
        <div className="projects-grid">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={openProject}
              index={index}
            />
          ))}
        </div>
      ) : (
        <Reveal className="fb-card fb-card-pad projects-empty">
          <h3 className="fb-section-title">No projects match those filters</h3>
          <p className="meta-text">
            Try another category or clear the skill filter to see all {PROJECT_CARDS.length} projects.
          </p>
          <div className="projects-empty-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setCategory('all')}>
              Show all categories
            </button>
            {skillFilter && (
              <button type="button" className="btn btn-primary" onClick={clearSkillFilter}>
                Clear “{skillFilter}”
              </button>
            )}
          </div>
        </Reveal>
      )}
    </div>
  )
}
