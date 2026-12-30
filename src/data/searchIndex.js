import { PROJECT_CARDS } from './projectShowcase'
import { SKILL_GROUPS } from './skills'
import { EDUCATION, EXPERIENCE } from './profile'
import en from '../translations/en'

const pages = [
  {
    id: 'page-home',
    type: 'page',
    title: 'Home feed',
    subtitle: 'Profile · Posts',
    keywords: 'home posts feed timeline pinned status updates',
    action: { kind: 'home' },
  },
  {
    id: 'page-about',
    type: 'page',
    title: 'About Sum Panha',
    subtitle: 'Bio · Education · Skills',
    keywords: 'about bio education limkokwing krou yeung skills languages background',
    action: { kind: 'tab', tab: 'about' },
  },
  {
    id: 'page-projects',
    type: 'page',
    title: 'Projects',
    subtitle: 'Portfolio · Case studies',
    keywords: 'projects portfolio case studies work builds apps',
    action: { kind: 'tab', tab: 'projects' },
  },
  {
    id: 'page-experience',
    type: 'page',
    title: 'Experience',
    subtitle: 'Roles · Organizations',
    keywords: 'experience work role lead developer edunity backend fullstack',
    action: { kind: 'tab', tab: 'experience' },
  },
  {
    id: 'page-photos',
    type: 'page',
    title: 'Photos',
    subtitle: 'Project screenshots · Profile photos',
    keywords: 'photos gallery images screenshots pictures',
    action: { kind: 'tab', tab: 'photos' },
  },
  {
    id: 'page-more',
    type: 'page',
    title: 'More · Guestbook & Anime mode',
    subtitle: 'Guestbook · Spirit portal · Terminal',
    keywords: 'more guestbook comments anime spirit portal terminal extras cv resume',
    action: { kind: 'tab', tab: 'more' },
  },
  {
    id: 'page-activity',
    type: 'page',
    title: 'Developer activity',
    subtitle: 'GitHub contributions · Repositories · Events',
    keywords: 'activity github graph contributions repos repositories commits events',
    action: { kind: 'activity' },
  },
]

const projectItems = PROJECT_CARDS.map((project) => ({
  id: `project-${project.id}`,
  type: 'project',
  title: project.title,
  subtitle: `${en.projects.filters[project.category] || project.category}${project.year ? ` · ${project.year}` : ' · Coursework'}`,
  keywords: [
    project.description,
    project.role,
    project.problem,
    project.solution,
    ...(project.tech || []),
    ...(project.highlights || []),
  ]
    .filter(Boolean)
    .join(' '),
  action: { kind: 'project', projectId: project.id },
}))

const seenSkills = new Set()
const skillItems = []
SKILL_GROUPS.forEach((group) => {
  group.skills.forEach((skill) => {
    if (seenSkills.has(skill)) return
    seenSkills.add(skill)
    skillItems.push({
      id: `skill-${skill.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      type: 'skill',
      title: skill,
      subtitle: `Skill · ${en.skills.categories[group.key] || group.key}`,
      keywords: `skill technology tech stack ${group.key}`,
      action: { kind: 'skill', skill },
    })
  })
})

const experienceItems = EXPERIENCE.map((item) => ({
  id: `experience-${item.id}`,
  type: 'experience',
  title: `${item.role} · ${item.org}`,
  subtitle: `${item.period} · Experience`,
  keywords: item.detail,
  action: { kind: 'tab', tab: 'experience' },
}))

const educationItems = EDUCATION.map((item) => ({
  id: `education-${item.id}`,
  type: 'education',
  title: item.school,
  subtitle: `${item.program} · ${item.period}`,
  keywords: `${item.detail} education study university school`,
  action: { kind: 'tab', tab: 'about' },
}))

export const SEARCH_INDEX = [
  ...pages,
  ...projectItems,
  ...skillItems,
  ...experienceItems,
  ...educationItems,
]

export const SEARCH_TYPE_LABELS = {
  page: 'Page',
  project: 'Project',
  skill: 'Skill',
  experience: 'Experience',
  education: 'Education',
}

export function searchSite(rawQuery, limit = 9) {
  const query = String(rawQuery || '').trim().toLowerCase()
  if (!query) return []
  const tokens = query.split(/\s+/).filter(Boolean)
  const results = []
  SEARCH_INDEX.forEach((item) => {
    const title = item.title.toLowerCase()
    const haystack = `${title} ${item.subtitle.toLowerCase()} ${item.keywords.toLowerCase()}`
    let score = 0
    for (const token of tokens) {
      if (!haystack.includes(token)) return
      if (title === token) score += 14
      else if (title.startsWith(token)) score += 9
      else if (title.includes(token)) score += 6
      else if (item.subtitle.toLowerCase().includes(token)) score += 4
      else score += 2
    }
    if (item.type === 'page') score += 1
    if (item.type === 'project') score += 3
    results.push({ item, score })
  })
  return results
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, limit)
    .map((entry) => entry.item)
}
