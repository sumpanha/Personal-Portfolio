import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Target,
} from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { EDUCATION, PROFILE } from '../../data/profile'
import { SKILL_GROUPS } from '../../data/skills'
import { SOCIAL_LINKS } from '../../data/social'
import { SkillIcon } from '../../utils/techIcons'
import Reveal from '../common/Reveal'

const GROUP_LABELS = {
  backend: 'Backend',
  frontend: 'Frontend & Mobile',
  tools: 'Tools & Platforms',
  core: 'Core & Languages',
}

export default function AboutTab() {
  const { filterBySkill, goToTab } = useUI()

  return (
    <div className="tab-single">
      <Reveal as="section" delay={0} className="fb-card fb-card-pad">
        <h2 className="fb-section-title">About</h2>
        <p className="about-bio">{PROFILE.bio}</p>
        <div className="about-info-grid">
          <div className="about-info-item">
            <Briefcase size={18} aria-hidden="true" />
            <div>
              <span className="about-info-label">Role</span>
              <span className="about-info-value">
                {PROFILE.role} · Lead Developer at Edunity
              </span>
            </div>
          </div>
          <div className="about-info-item">
            <GraduationCap size={18} aria-hidden="true" />
            <div>
              <span className="about-info-label">Education</span>
              <span className="about-info-value">
                {PROFILE.degree} · {PROFILE.university}
              </span>
            </div>
          </div>
          <div className="about-info-item">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <span className="about-info-label">Location</span>
              <span className="about-info-value">{PROFILE.location}</span>
            </div>
          </div>
          <div className="about-info-item">
            <Mail size={18} aria-hidden="true" />
            <div>
              <span className="about-info-label">Email</span>
              <a className="about-info-value link-inline" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </div>
          </div>
          <div className="about-info-item">
            <Languages size={18} aria-hidden="true" />
            <div>
              <span className="about-info-label">Languages</span>
              <span className="about-info-value">
                {PROFILE.languages.map((lang) => `${lang.name} (${lang.level})`).join(' · ')}
              </span>
            </div>
          </div>
          <div className="about-info-item">
            <Target size={18} aria-hidden="true" />
            <div>
              <span className="about-info-label">Currently</span>
              <span className="about-info-value">{PROFILE.status}</span>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" delay={0.08} className="fb-card fb-card-pad">
        <div className="card-head-row">
          <h2 className="fb-section-title">Skills</h2>
          <span className="meta-text">Click a skill to filter projects</span>
        </div>
        <div className="skill-groups">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group" key={group.key}>
              <h3 className="skill-group-title">{GROUP_LABELS[group.key] || group.key}</h3>
              <div className="skill-chip-row">
                {group.skills.map((skill) => (
                  <button
                    type="button"
                    key={skill}
                    className="chip tech-chip chip-button"
                    onClick={() => filterBySkill(skill)}
                    title={`Show projects using ${skill}`}
                  >
                    <SkillIcon name={skill} size={14} />
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" delay={0.14} className="fb-card fb-card-pad">
        <div className="card-head-row">
          <h2 className="fb-section-title">Education</h2>
          <button
            type="button"
            className="link-btn"
            onClick={() => goToTab('experience', { scroll: true })}
          >
            Full timeline <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
        <ul className="edu-list">
          {EDUCATION.map((item) => (
            <li className="edu-item" key={item.id}>
              <span className="edu-icon" aria-hidden="true">
                <GraduationCap size={19} />
              </span>
              <div className="edu-body">
                <p className="edu-school">{item.school}</p>
                <p className="edu-program">{item.program}</p>
                <p className="meta-text">{item.detail}</p>
                <p className="edu-meta">
                  {item.period} · {item.location}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" delay={0.2} className="fb-card fb-card-pad">
        <h2 className="fb-section-title">Connect</h2>
        <div className="connect-grid">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              className="connect-item"
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="connect-icon">
                <Icon size={17} aria-hidden="true" />
              </span>
              <span className="connect-text">
                <span className="connect-label">{label}</span>
                <span className="connect-handle">
                  {label === 'GitHub'
                    ? PROFILE.githubHandle
                    : label === 'LinkedIn'
                      ? 'Sum Panha'
                      : label === 'Telegram'
                        ? PROFILE.telegramHandle || 'Telegram'
                        : label === 'TikTok'
                          ? '@ichimaru046'
                          : PROFILE.email}
                </span>
              </span>
              <ArrowUpRight size={16} className="connect-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
