import { useMemo } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Loader2,
  Star,
  Users,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useUI } from '../../context/UIContext'
import { PROFILE } from '../../data/profile'
import {
  GITHUB_PROFILE_URL,
  LANGUAGE_COLORS,
  timeAgo,
  useGitHub,
} from '../../hooks/useGitHub'
import Reveal from '../common/Reveal'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function ContributionGraph({ weeks, total, source }) {
  const monthLabels = useMemo(() => {
    let previousMonth = -1
    let lastLabeledIndex = -5
    return weeks.map((week, index) => {
      const day = week[0]
      if (!day?.date) return ''
      const month = new Date(`${day.date}T00:00:00`).getMonth()
      if (month !== previousMonth) {
        previousMonth = month
        if (index - lastLabeledIndex >= 3) {
          lastLabeledIndex = index
          return MONTHS[month]
        }
      }
      return ''
    })
  }, [weeks])

  return (
    <div className="contrib-block">
      <div className="contrib-head">
        <h3 className="contrib-title">
          {total.toLocaleString()} contributions in the last year
        </h3>
        <span className="source-note">
          {source === 'live' ? 'Live from GitHub' : 'GitHub snapshot'}
        </span>
      </div>

      <div className="contrib-scroll no-scrollbar">
        <div className="contrib-inner">
          <div className="contrib-months" aria-hidden="true">
            {monthLabels.map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
          <div
            className="contrib-grid"
            role="img"
            aria-label={`GitHub contribution graph: ${total} contributions in the last year`}
          >
            {weeks.map((week, weekIndex) => (
              <div className="contrib-col" key={weekIndex}>
                {Array.from({ length: 7 }).map((_, dayIndex) => {
                  const day = week[dayIndex]
                  if (!day) {
                    return <span key={dayIndex} className="contrib-cell contrib-cell-empty" />
                  }
                  return (
                    <span
                      key={day.date}
                      className={`contrib-cell contrib-level-${Math.min(4, Math.max(0, day.level || 0))}`}
                      title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="contrib-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span key={level} className={`contrib-cell contrib-level-${level}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export default function ActivityView() {
  const { goHome } = useUI()
  const {
    weeks,
    total,
    contributionsSource,
    repos,
    reposSource,
    events,
    eventsStatus,
    user,
  } = useGitHub()

  return (
    <div className="activity-view">
      <div className="activity-top">
        <button type="button" className="btn btn-secondary btn-sm" onClick={goHome}>
          <ArrowLeft size={15} aria-hidden="true" />
          Back to profile
        </button>
        <a
          className="btn btn-primary btn-sm"
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={15} aria-hidden="true" />
          {PROFILE.githubHandle}
        </a>
      </div>

      <Reveal as="header" className="fb-card fb-card-pad activity-hero">
        <div className="activity-hero-text">
          <span className="chip chip-blue">
            <GitBranch size={13} aria-hidden="true" />
            GitHub activity
          </span>
          <h1 className="activity-title">Developer activity</h1>
          <p className="activity-subtitle">
            Real public GitHub data for {PROFILE.githubHandle} — contributions, repositories and
            recent events. When GitHub&apos;s live API is unavailable, cached snapshot data is
            labelled clearly.
          </p>
        </div>
        <div className="activity-stats">
          <div className="activity-stat">
            <span className="activity-stat-value">{total.toLocaleString()}</span>
            <span className="activity-stat-label">Contributions (last year)</span>
          </div>
          <div className="activity-stat">
            <span className="activity-stat-value">{user ? user.publicRepos : '—'}</span>
            <span className="activity-stat-label">
              {user ? 'Public repositories' : 'Repositories (live unavailable)'}
            </span>
          </div>
          <div className="activity-stat">
            <span className="activity-stat-value">{user ? user.followers : '—'}</span>
            <span className="activity-stat-label">
              {user ? 'GitHub followers' : 'Followers (live unavailable)'}
            </span>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" delay={0.04} className="fb-card fb-card-pad">
        <ContributionGraph
          weeks={weeks}
          total={total}
          source={contributionsSource}
        />
      </Reveal>

      <div className="activity-columns">
        <Reveal as="section" delay={0.1} className="fb-card fb-card-pad">
          <div className="card-head-row">
            <h2 className="fb-section-title">Recent repositories</h2>
            <span className="source-note">
              {reposSource === 'live' ? 'Live from GitHub' : 'GitHub snapshot'}
            </span>
          </div>
          <ul className="repo-list">
            {repos.slice(0, 6).map((repo) => {
              const color = LANGUAGE_COLORS[repo.language] || 'var(--accent)'
              return (
                <li key={repo.id || repo.name} className="repo-item">
                  <div className="repo-main">
                    <a
                      className="repo-name"
                      href={repo.html_url || GITHUB_PROFILE_URL}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {repo.name}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    {repo.description && <p className="repo-desc">{repo.description}</p>}
                    <div className="repo-meta">
                      {repo.language && (
                        <span className="repo-lang">
                          <span
                            className="repo-lang-dot"
                            style={{ backgroundColor: color }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count != null && (
                        <span className="repo-stat">
                          <Star size={13} aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {repo.pushed_at && (
                        <span className="meta-text">Updated {timeAgo(repo.pushed_at)}</span>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal as="section" delay={0.16} className="fb-card fb-card-pad">
          <div className="card-head-row">
            <h2 className="fb-section-title">Recent public events</h2>
            <span className="source-note">
              {eventsStatus === 'ready' ? 'Live from GitHub' : 'GitHub events API'}
            </span>
          </div>

          {eventsStatus === 'loading' && (
            <p className="activity-status">
              <Loader2 size={16} className="spin" aria-hidden="true" />
              Loading recent public events…
            </p>
          )}

          {eventsStatus === 'error' && (
            <div className="activity-status activity-status-error">
              <p>Live events couldn&apos;t be loaded right now.</p>
              <a
                className="link-inline"
                href={`${GITHUB_PROFILE_URL}?tab=overview&from=2026-12-01`}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          )}

          {eventsStatus === 'ready' && events.length === 0 && (
            <p className="activity-status">No recent public events found.</p>
          )}

          {eventsStatus === 'ready' && events.length > 0 && (
            <ul className="event-list">
              {events.map((event) => (
                <li key={event.id} className="event-item">
                  <span className="event-dot" aria-hidden="true" />
                  <div className="event-body">
                    <p className="event-text">{event.text}</p>
                    <p className="meta-text">
                      <a
                        className="link-inline"
                        href={event.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {event.repoName}
                      </a>{' '}
                      · {timeAgo(event.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>

      <div className="activity-foot">
        <span className="meta-text">
          <Users size={14} aria-hidden="true" /> Data source: public GitHub API and{' '}
          contributions API for {PROFILE.githubHandle}. Nothing here is simulated.
        </span>
      </div>
    </div>
  )
}
