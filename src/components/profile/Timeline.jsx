import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import ProfileAvatar from '../avatar/ProfileAvatar'
import Reveal from '../common/Reveal'
import { useUI } from '../../context/UIContext'
import { PROFILE, CATEGORY_META, STATUS_META } from '../../data/profile'
import { FEATURED_PROJECT, PROJECT_CARDS, getProjectById } from '../../data/projectShowcase'
import { PHOTOS } from '../../data/photos'
import { useGitHub } from '../../hooks/useGitHub'
import { SkillIcon } from '../../utils/techIcons'
import { SKILL_GROUPS } from '../../data/skills'

const POST_PROJECT_IDS = ['bank-system', 'homerental']
const TOP_SKILLS = ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Prisma', 'Tailwind CSS']

function ProjectPost({ project, featured = false, delay = 0 }) {
  const { openProject } = useUI()
  const category = CATEGORY_META[project.category]
  const status = STATUS_META[project.status]
  const visibleTech = project.tech.slice(0, featured ? 8 : 5)

  return (
    <Reveal
      as="article"
      delay={delay}
      className={`fb-card project-post ${featured ? 'project-post-featured' : ''}`}
    >
      <header className="post-head">
        <div className="post-avatar">
          <ProfileAvatar />
        </div>
        <div className="post-head-text">
          <p className="post-author-line">
            <span className="post-author">{PROFILE.name}</span>
            <span className="post-badge">{featured ? 'Pinned project' : 'Project update'}</span>
          </p>
          <p className="meta-text">
            {project.year ? `${project.year} · ` : ''}
            {category?.label || project.category}
            {status?.label ? ` · ${status.label}` : ''}
          </p>
        </div>
        <button
          type="button"
          className="icon-btn icon-btn-plain post-open-icon"
          onClick={() => openProject(project.id)}
          aria-label={`Open ${project.title} case study`}
          title="Open case study"
        >
          <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="post-body">
        <div className="post-title-row">
          <h3 className="post-project-title">{project.title}</h3>
          {project.role ? <span className="chip post-role-chip">{project.role}</span> : null}
        </div>
        <p className="post-text">{project.description}</p>

        {featured && project.highlights?.length > 0 && (
          <ul className="post-highlights">
            {project.highlights.slice(0, 4).map((highlight) => (
              <li key={highlight}>
                <Sparkles size={14} aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          className="post-media"
          onClick={() => openProject(project.id)}
          aria-label={`View ${project.title} case study`}
        >
          <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
          <span className="post-media-overlay">
            <span className="post-media-cta">
              <BookOpen size={16} aria-hidden="true" />
              Read case study
            </span>
          </span>
        </button>

        <div className="post-tech" aria-label="Technologies used">
          {visibleTech.map((tech) => (
            <span className="chip tech-chip" key={tech}>
              <SkillIcon name={tech} size={13} />
              {tech}
            </span>
          ))}
        </div>
      </div>

      <footer className="post-actions">
        <button
          type="button"
          className="post-action"
          onClick={() => openProject(project.id)}
        >
          <BookOpen size={16} aria-hidden="true" />
          Case study
        </button>
        {project.github && (
          <a
            className="post-action"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub size={16} aria-hidden="true" />
            Source
          </a>
        )}
        {project.demo && (
          <a
            className="post-action"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} aria-hidden="true" />
            Live demo
          </a>
        )}
      </footer>
    </Reveal>
  )
}

function IntroCard({ delay = 0 }) {
  const { goToTab } = useUI()
  return (
    <Reveal as="section" delay={delay} className="fb-card fb-card-pad timeline-card">
      <h2 className="fb-section-title">Intro</h2>
      <p className="timeline-bio">{PROFILE.shortBio}</p>
      <ul className="intro-list">
        <li>
          <Briefcase size={17} aria-hidden="true" />
          <span>
            Lead Developer at <strong>Edunity (ReanCircle)</strong>
          </span>
        </li>
        <li>
          <GraduationCap size={17} aria-hidden="true" />
          <span>
            Studies at <strong>{PROFILE.university}</strong>
          </span>
        </li>
        <li>
          <MapPin size={17} aria-hidden="true" />
          <span>
            Lives in <strong>{PROFILE.location}</strong>
          </span>
        </li>
        <li>
          <Mail size={17} aria-hidden="true" />
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </li>
      </ul>
      <button
        type="button"
        className="btn btn-secondary btn-block"
        onClick={() => goToTab('about', { scroll: true })}
      >
        See all about
      </button>
    </Reveal>
  )
}

function PhotosCard({ delay = 0 }) {
  const { goToTab } = useUI()
  const preview = PHOTOS.filter((photo) => photo.kind === 'profile').slice(0, 2)
    .concat(PHOTOS.filter((photo) => photo.kind === 'project').slice(0, 2))
  return (
    <Reveal as="section" delay={delay} className="fb-card fb-card-pad timeline-card">
      <div className="timeline-card-head">
        <h2 className="fb-section-title">Photos</h2>
        <button
          type="button"
          className="link-btn"
          onClick={() => goToTab('photos', { scroll: true })}
        >
          See all
        </button>
      </div>
      <div className="photos-mini-grid">
        {preview.map((photo) => (
          <button
            type="button"
            key={photo.id}
            className="photos-mini-item"
            onClick={() => goToTab('photos', { scroll: true })}
            aria-label={`Open photos: ${photo.caption}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
      </div>
    </Reveal>
  )
}

function SkillsCard({ delay = 0 }) {
  const { filterBySkill } = useUI()
  const total = SKILL_GROUPS.reduce((sum, group) => sum + group.skills.length, 0)
  return (
    <Reveal as="section" delay={delay} className="fb-card fb-card-pad timeline-card">
      <div className="timeline-card-head">
        <h2 className="fb-section-title">Skills</h2>
        <span className="meta-text">{total} total</span>
      </div>
      <div className="skills-mini-list">
        {TOP_SKILLS.map((skill) => (
          <button
            type="button"
            key={skill}
            className="chip tech-chip chip-button"
            onClick={() => filterBySkill(skill)}
            title={`Show projects using ${skill}`}
          >
            <SkillIcon name={skill} size={13} />
            {skill}
          </button>
        ))}
      </div>
    </Reveal>
  )
}

function GitHubCard({ delay = 0 }) {
  const { total, contributionsSource } = useGitHub()
  const { goToActivity } = useUI()
  return (
    <Reveal as="section" delay={delay} className="fb-card fb-card-pad timeline-card github-mini-card">
      <div className="timeline-card-head">
        <h2 className="fb-section-title">Developer activity</h2>
        <span className="source-note">
          {contributionsSource === 'live' ? 'Live' : 'Snapshot'}
        </span>
      </div>
      <p className="github-mini-total">
        {total.toLocaleString()}
        <span> contributions in the last year</span>
      </p>
      <p className="meta-text">
        Public GitHub activity for {PROFILE.githubHandle}, rendered from real contribution data.
      </p>
      <button type="button" className="btn btn-secondary btn-block" onClick={goToActivity}>
        View developer activity
      </button>
    </Reveal>
  )
}

export default function Timeline() {
  const { goToTab } = useUI()
  const recentPosts = POST_PROJECT_IDS.map((id) => getProjectById(id)).filter(Boolean)

  return (
    <div className="timeline-layout">
      <aside className="timeline-side" aria-label="Profile highlights">
        <div className="timeline-side-col">
          <IntroCard delay={0.04} />
          <SkillsCard delay={0.12} />
        </div>
        <div className="timeline-side-col">
          <PhotosCard delay={0.1} />
          <GitHubCard delay={0.18} />
        </div>
      </aside>

      <div className="timeline-main">
        <ProjectPost project={FEATURED_PROJECT} featured delay={0.02} />
        {recentPosts.map((project, index) => (
          <ProjectPost key={project.id} project={project} delay={0.08 + index * 0.06} />
        ))}
        <Reveal className="timeline-more" delay={0.16}>
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => goToTab('projects', { scroll: true })}
          >
            View all {PROJECT_CARDS.length} projects
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </div>
  )
}
