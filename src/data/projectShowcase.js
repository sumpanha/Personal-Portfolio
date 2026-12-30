import { PROJECTS } from './projects'
import en from '../translations/en'
import { CASE_STUDIES } from './caseStudies'
import { PROFILE, FEATURED_PROJECT_ID } from './profile'
import { GITHUB_USERNAME } from './projects'

const copy = en.projects.items

export const PROJECT_CARDS = PROJECTS.map((project) => ({
  ...project,
  ...(CASE_STUDIES[project.id] || {}),
  title: copy[project.id]?.title || project.id,
  description: copy[project.id]?.description || '',
  highlights: copy[project.id]?.highlights || [],
}))

export const FEATURED_PROJECT =
  PROJECT_CARDS.find((project) => project.id === FEATURED_PROJECT_ID) ||
  PROJECT_CARDS[0]

export const getProjectById = (id) =>
  PROJECT_CARDS.find((project) => project.id === id)

export const PROJECT_TITLE_BY_ID = Object.fromEntries(
  PROJECT_CARDS.map((project) => [project.id, project.title]),
)

export const EXPERIENCE_PROJECTS = {
  edunity: ['edunity'],
  'java-spring': ['bank-system', 'fx-remittance', 'ecommerce-store', 'course-enrollment', 'inventory'],
  'fullstack-builds': ['homerental', 'life-khmer', 'solar-system', 'reiatsu', 'submitcheck'],
}

export { GITHUB_USERNAME, PROFILE }
