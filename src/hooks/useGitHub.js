import { useSyncExternalStore } from 'react'
import {
  GITHUB_FALLBACK_WEEKS,
  GITHUB_TOTAL_LAST_YEAR,
} from '../data/githubFallback'

export const GITHUB_USERNAME = 'sumpanha'
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`
export const GITHUB_REPOS_URL = `${GITHUB_PROFILE_URL}?tab=repositories`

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
    id: 'submitcheck',
    name: 'SubmitCheckOSS',
    language: 'Java',
    description: 'Open-source academic submission assistant · Spring Boot + React',
    html_url: 'https://github.com/sumpanha/SubmitCheckOSS',
    pushed_at: '2026-12-28T05:58:37Z',
  },
]

const initialState = {
  repos: FALLBACK_REPOS,
  reposSource: 'snapshot',
  weeks: GITHUB_FALLBACK_WEEKS,
  total: GITHUB_TOTAL_LAST_YEAR,
  contributionsSource: 'snapshot',
  events: [],
  eventsStatus: 'loading',
  user: null,
}

let snapshot = initialState
let started = false
const listeners = new Set()

function emit(patch) {
  snapshot = { ...snapshot, ...patch }
  listeners.forEach((listener) => listener())
}

function groupIntoWeeks(days) {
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
  return weeks
}

function describeEvent(event) {
  const repo = event.repo?.name || 'repository'
  switch (event.type) {
    case 'PushEvent': {
      const size = event.payload?.commits?.length || event.payload?.size || 0
      return `Pushed ${size || 'new'} commit${size === 1 ? '' : 's'} to ${repo}`
    }
    case 'PullRequestEvent':
      return `${event.payload?.action === 'opened' ? 'Opened' : 'Updated'} a pull request in ${repo}`
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type || 'branch'} ${event.payload?.ref || ''} in ${repo}`.trim()
    case 'IssuesEvent':
      return `${event.payload?.action === 'opened' ? 'Opened' : 'Updated'} an issue in ${repo}`
    case 'WatchEvent':
      return `Starred ${repo}`
    case 'ForkEvent':
      return `Forked ${repo}`
    case 'ReleaseEvent':
      return `Published a release in ${repo}`
    case 'DeleteEvent':
      return `Deleted ${event.payload?.ref_type || 'branch'} in ${repo}`
    default:
      return `Activity in ${repo}`
  }
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`GitHub request failed: ${response.status}`)
  return response.json()
}

async function loadGitHub() {
  const controller = new AbortController()
  const { signal } = controller

  const reposPromise = fetchJson(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`,
    signal,
  )
    .then((data) => {
      if (!Array.isArray(data)) return
      const own = data
        .filter((repo) => !repo.fork && !repo.archived)
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      if (own.length > 0) {
        emit({ repos: own.slice(0, 8), reposSource: 'live' })
      }
    })
    .catch(() => {})

  const contributionsPromise = fetchJson(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
    signal,
  )
    .then((data) => {
      if (!Array.isArray(data?.contributions) || data.contributions.length === 0) return
      const weeks = groupIntoWeeks(data.contributions)
      const total =
        typeof data.total?.lastYear === 'number'
          ? data.total.lastYear
          : data.contributions.reduce((sum, day) => sum + (day.count || 0), 0)
      emit({ weeks, total, contributionsSource: 'live' })
    })
    .catch(() => {})

  const eventsPromise = fetchJson(
    `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=20`,
    signal,
  )
    .then((data) => {
      if (!Array.isArray(data)) throw new Error('Invalid events payload')
      const events = data.slice(0, 8).map((event) => ({
        id: event.id,
        type: event.type,
        repoName: event.repo?.name || GITHUB_USERNAME,
        repoUrl: `https://github.com/${event.repo?.name || GITHUB_USERNAME}`,
        createdAt: event.created_at,
        text: describeEvent(event),
      }))
      emit({ events, eventsStatus: 'ready' })
    })
    .catch(() => emit({ eventsStatus: 'error' }))

  const userPromise = fetchJson(
    `https://api.github.com/users/${GITHUB_USERNAME}`,
    signal,
  )
    .then((data) => {
      if (!data || typeof data.public_repos !== 'number') return
      emit({
        user: {
          publicRepos: data.public_repos,
          followers: data.followers,
          createdAt: data.created_at,
        },
      })
    })
    .catch(() => {})

  await Promise.allSettled([reposPromise, contributionsPromise, eventsPromise, userPromise])
}

function subscribe(listener) {
  listeners.add(listener)
  if (!started) {
    started = true
    loadGitHub()
  }
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return snapshot
}

export function useGitHub() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export function timeAgo(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const seconds = Math.max(1, Math.floor((Date.now() - date.getTime()) / 1000))
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

export const LANGUAGE_COLORS = {
  Java: '#f59e0b',
  JavaScript: '#facc15',
  TypeScript: '#38bdf8',
  HTML: '#fb923c',
  CSS: '#60a5fa',
  PHP: '#818cf8',
  Python: '#38bdf8',
  'C++': '#38bdf8',
  Dart: '#22d3ee',
  Luau: '#00A2FF',
  Kotlin: '#a78bfa',
}
