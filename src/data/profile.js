import { CONTACT_EMAIL, TELEGRAM_URL, TELEGRAM_USERNAME } from './social'

export const PROFILE = {
  name: 'Sum Panha',
  brand: 'panha.dev',
  firstName: 'Sum',
  lastName: 'Panha',
  title: 'Software Engineering Student',
  role: 'Backend & Full-Stack Developer',
  location: 'Phnom Penh, Cambodia',
  timezone: 'Asia/Phnom_Penh',
  email: CONTACT_EMAIL,
  telegram: TELEGRAM_URL,
  telegramHandle: TELEGRAM_USERNAME ? `@${TELEGRAM_USERNAME}` : '',
  github: 'https://github.com/sumpanha',
  githubHandle: '@sumpanha',
  linkedin: 'https://www.linkedin.com/in/sum-panha-8092a1423/',
  tiktok: 'https://www.tiktok.com/@ichimaru046',
  university: 'Limkokwing University',
  universityFull: 'Limkokwing University of Creative Technology',
  degree: 'Bachelor of Software Engineering with Multimedia',
  studyPeriod: '2024 – 2028',
  occupation: 'Software Engineering Student · Lead Developer at Edunity',
  bio: 'Year 3 Software Engineering student at Limkokwing University in Phnom Penh. I build backend APIs with Java, Spring Boot, Oracle & PostgreSQL alongside React and TypeScript frontends — and I am the Lead Developer of Edunity, a free study-circle and learning community startup for Cambodian students.',
  shortBio: 'Software Engineering student building reliable backend systems with Java & Spring Boot and clean full-stack experiences with React.',
  status: 'Available for backend / full-stack internship opportunities',
  avatarPhotoAlt: 'Sum Panha in a manga bookstore',
  languages: [
    { name: 'Khmer', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
  ],
}

export const EDUCATION = [
  {
    id: 'limkokwing',
    school: 'Limkokwing University',
    program: 'Bachelor of Software Engineering with Multimedia',
    detail: 'OOP, Data Structures, Relational Databases & System Design',
    period: '2024 – 2028',
    location: 'Phnom Penh, Cambodia',
    icon: 'university',
  },
  {
    id: 'krou-yeung',
    school: 'Krou Yeung School',
    program: 'High School Diploma (Bac II)',
    detail: 'Graduated with National Exam Grade B',
    period: '2023 – 2024',
    location: 'Cambodia',
    icon: 'school',
  },
]

export const EXPERIENCE = [
  {
    id: 'edunity',
    org: 'Edunity (ReanCircle)',
    role: 'Lead Developer',
    period: '2025 – Present',
    detail:
      'Lead Developer of Edunity (ReanCircle), a free study-circle and learning community startup for Cambodian students.',
    icon: 'lead',
    category: 'fullstack',
  },
  {
    id: 'java-spring',
    org: 'Java & Spring Boot Projects',
    role: 'Backend Developer',
    period: '2026 – Present',
    detail: 'REST APIs, JWT auth, Oracle/PostgreSQL ledgers & layered architecture.',
    icon: 'server',
    category: 'backend',
  },
  {
    id: 'fullstack-builds',
    org: 'Limkokwing & Independent Builds',
    role: 'Full-Stack Developer',
    period: '2024 – Present',
    detail: 'Interactive React UIs, full-stack e-commerce & relational databases.',
    icon: 'code',
    category: 'all',
  },
]

export const CURRENT_PROJECT_IDS = ['edunity', 'homerental', 'bank-system', 'submitcheck']
export const FEATURED_PROJECT_ID = 'edunity'

export const CATEGORY_META = {
  all: { label: 'All', color: 'neutral' },
  backend: { label: 'Backend', color: 'indigo' },
  fullstack: { label: 'Full Stack', color: 'blue' },
  frontend: { label: 'Frontend', color: 'violet' },
  mobile: { label: 'Mobile', color: 'teal' },
}

export const STATUS_META = {
  live: { label: 'Live', tone: 'green' },
  backend: { label: 'Backend API', tone: 'indigo' },
  fullstack: { label: 'Full Stack', tone: 'blue' },
  frontend: { label: 'Frontend', tone: 'violet' },
  mobile: { label: 'Mobile App', tone: 'teal' },
  inProgress: { label: 'In Progress', tone: 'amber' },
}
