import profileManga from '../assets/images/profile-manga.jpg'
import { PROJECT_CARDS } from './projectShowcase'

export const PHOTOS = [
  {
    id: 'profile-manga',
    src: profileManga,
    alt: 'Sum Panha in a manga bookstore in Phnom Penh',
    caption: 'Manga bookstore, Phnom Penh',
    kind: 'profile',
  },
  ...PROJECT_CARDS.map((project) => ({
    id: `project-${project.id}`,
    src: project.image,
    alt: `${project.title} preview`,
    caption: project.title,
    kind: 'project',
    projectId: project.id,
  })),
]
