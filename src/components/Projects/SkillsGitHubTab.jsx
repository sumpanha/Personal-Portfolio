import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { SKILL_GROUPS } from '../../data/skills'
import { SKILL_ICONS } from '../Skills/skillIcons'
import { useLanguage } from '../../hooks/useLanguage'
import { GITHUB_USERNAME } from '../../data/projects'
import {
  GITHUB_FALLBACK_WEEKS,
  GITHUB_TOTAL_LAST_YEAR,
} from '../../data/githubFallback'
import PixelArt from '../Pixel/PixelArt'
import { ART_PALETTES, PATTERNS } from '../Pixel/pixelArtData'

const GITHUB_REPOS_URL = `https://github.com/${GITHUB_USERNAME}?tab=repositories`

const LANGUAGE_COLORS = {
  Java: '#f59e0b',
  JavaScript: '#facc15',
  TypeScript: '#38bdf8',
  HTML: '#fb923c',
  CSS: '#60a5fa',
  PHP: '#818cf8',
  Python: '#38bdf8',
  'C++': '#38bdf8',
  SQL: '#67e8f9',
  Dart: '#22d3ee',
  Luau: '#00A2FF',
}

const FALLBACK_REPOS = [
  {
    id: 'edunity',
    name: 'Edunity',
    language: 'TypeScript',
    description: 'Free study-circle and learning community · React + Spring Boot',
    html_url: 'https://github.com/sumpanha/Edunity',
    pushed_at: '2026-12-27T01:51:31Z',
  },
  {
    id: 'homerental',
    name: 'HomeRental',
    language: 'JavaScript',
    description: 'Full-stack rental marketplace · React + Express + Prisma',
    html_url: 'https://github.com/sumpanha/HomeRental',
    pushed_at: '2026-12-27T01:43:20Z',
  },
  {
    id: 'cambank',
    name: 'CamBank_Backend',
    language: 'Java',
    description: 'Spring Boot core banking backend with double-entry ledger',
    html_url: 'https://github.com/sumpanha/CamBank_Backend',
    pushed_at: '2026-12-24T12:13:55Z',
  },
  {
    id: 'fx-remittance',
    name: 'fx-remittance-microservice',
    language: 'Java',
    description: 'FX remittance microservice with ledger-service module',
    html_url: 'https://github.com/sumpanha/fx-remittance-microservice',
    pushed_at: '2026-12-26T14:33:36Z',
  },
]

const LEVEL_STYLES = [
  { background: 'var(--surface-3)' },
  { background: 'color-mix(in srgb, var(--accent) 32%, var(--surface-2))' },
  { background: 'color-mix(in srgb, var(--accent) 55%, var(--surface-2))' },
  { background: 'var(--accent)' },
  { background: 'var(--accent-strong)' },
]

function groupIntoWeeks(days, maxWeeks = 28) {
  const weeks = []
  let current = []
  for (const day of days) {
    current.push(day)
    if (current.length === 7) {
      weeks.push(current)
      current = []
    }
  }
  if (current.length > 0) weeks.push(current)
  return weeks.slice(-maxWeeks)
}

function formatShortDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

function SkillsGitHubTab() {
  const { t } = useLanguage()
  const allSkills = SKILL_GROUPS.flatMap((group) => group.skills)
  const repeatedSkills = [...allSkills, ...allSkills]

  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [weeks, setWeeks] = useState(GITHUB_FALLBACK_WEEKS)
  const [totalContributions, setTotalContributions] = useState(
    GITHUB_TOTAL_LAST_YEAR,
  )

  const graphRef = useRef(null)
  const graphInView = useInView(graphRef, { once: true, amount: 0.2 })

  useEffect(() => {
    const controller = new AbortController()

    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
      { signal: controller.signal },
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return
        const ownRepos = data.filter(
          (r) =>
            !r.fork &&
            !r.archived &&
            r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase(),
        )
        const picked = (ownRepos.length >= 3 ? ownRepos : data).slice(0, 4)
        if (picked.length > 0) setRepos(picked)
      })
      .catch(() => {})

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { signal: controller.signal },
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          Array.isArray(data?.contributions) &&
          data.contributions.length > 0
        ) {
          setWeeks(groupIntoWeeks(data.contributions, 28))
          const total =
            typeof data.total?.lastYear === 'number'
              ? data.total.lastYear
              : data.contributions.reduce(
                  (sum, item) => sum + (item.count || 0),
                  0,
                )
          setTotalContributions(total)
        }
      })
      .catch(() => {})

    return () => controller.abort()
  }, [])

  return (
    <div className="space-y-8">
      {/* 2x2 Categorized Skills Inventory */}
      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface-card p-5 hover:border-[var(--accent)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                {t(`skills.categories.${group.key}`)}
              </h3>
              <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                {group.skills.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const tech = SKILL_ICONS[skill]
                const Icon = tech?.icon
                const iconColor =
                  tech?.color && tech.color !== 'currentColor'
                    ? tech.color
                    : 'var(--text-strong)'

                return (
                  <span
                    key={skill}
                    tabIndex={0}
                    className="inventory-slot text-xs font-medium text-[var(--text)] outline-none focus-visible:border-[var(--accent)]"
                  >
                    <span className="inventory-icon" style={{ color: iconColor }}>
                      {Icon ? (
                        <Icon size={16} aria-hidden="true" />
                      ) : (
                        <PixelArt
                          pattern={PATTERNS.server}
                          palette={ART_PALETTES.server}
                          width={16}
                        />
                      )}
                    </span>
                    <span>{skill}</span>

                    <span className="inventory-tip">
                      <span className="pixel-tooltip">
                        <span className="pixel-tooltip-title">{skill}</span>
                        <span className="pixel-tooltip-meta">
                          {t(`skills.categories.${group.key}`)}
                        </span>
                      </span>
                    </span>
                  </span>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Running Languages & Tools Marquee */}
      <div
        className="surface-card relative overflow-hidden py-4"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
        }}
      >
        <div className="animate-marquee flex w-max items-center gap-7">
          {repeatedSkills.map((skill, idx) => {
            const tech = SKILL_ICONS[skill]
            if (!tech) return null
            const Icon = tech.icon
            return (
              <div
                key={`${skill}-${idx}`}
                className="flex shrink-0 items-center gap-2 text-[var(--text)]"
              >
                <Icon
                  size={20}
                  style={{
                    color:
                      tech.color === 'currentColor'
                        ? 'var(--text-strong)'
                        : tech.color,
                  }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium text-[var(--text)]">
                  {skill}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-4 text-[10px] text-[var(--accent)]"
                >
                  ✦
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Live GitHub Contribution Graph + Repos */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card p-6"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FaGithub size={19} className="text-[var(--text-strong)]" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-[var(--text-strong)]">
              {t('repos.title')}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-strong)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {t('repos.active')}
            </span>
          </div>

          <a
            href={GITHUB_REPOS_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-pixel-secondary px-3.5 py-1.5 font-mono text-xs"
          >
            <span>
              {t('repos.viewAll')} (@{GITHUB_USERNAME})
            </span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Contribution Graph */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 lg:col-span-6">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>
                {totalContributions !== null
                  ? `${totalContributions} ${t('repos.contributions')}`
                  : t('repos.recentGraph')}
              </span>
              <div className="flex items-center gap-1 text-[10px]">
                <span>Less</span>
                {LEVEL_STYLES.map((levelStyle, idx) => (
                  <span
                    key={idx}
                    className="h-2.5 w-2.5 rounded-[2px]"
                    style={levelStyle}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-0.5 no-scrollbar">
              <div
                ref={graphRef}
                className={`flex w-max min-w-full justify-between gap-[3px] ${
                  graphInView ? 'gh-built' : ''
                }`}
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day, dIdx) => (
                      <span
                        key={`${wIdx}-${dIdx}`}
                        title={
                          day.date
                            ? `${day.count} contributions on ${day.date}`
                            : undefined
                        }
                        className="gh-cell h-[10px] w-[10px] rounded-[2px] transition-transform hover:scale-125"
                        style={{
                          ...LEVEL_STYLES[Math.min(day.level || 0, 4)],
                          '--i': wIdx * 7 + dIdx,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Recent Repos */}
          <div className="divide-y divide-[var(--border)] lg:col-span-6">
            {repos.map((repo) => {
              const langColor = LANGUAGE_COLORS[repo.language] || '#94a3b8'
              const updatedLabel = formatShortDate(
                repo.pushed_at || repo.updated_at,
              )

              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block py-2.5 transition-colors first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate font-mono text-xs text-[var(--text-subtle)]">
                      {GITHUB_USERNAME} /{' '}
                      <strong className="font-semibold text-[var(--text-strong)] transition-colors group-hover:text-[var(--accent-strong)]">
                        {repo.name}
                      </strong>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-[var(--text-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-strong)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[var(--text-muted)]">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: langColor }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.language && (repo.description || updatedLabel) && (
                      <span aria-hidden="true" className="text-[var(--text-subtle)]">
                        ·
                      </span>
                    )}
                    <span className="line-clamp-1">
                      {repo.description ||
                        (updatedLabel
                          ? `${t('repos.updated')} ${updatedLabel}`
                          : t('repos.emptyDesc'))}
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default SkillsGitHubTab
