import {
  SiOpenjdk,
  SiSpringboot,
  SiMysql,
  SiPostgresql,
  SiPrisma,
  SiPhp,
  SiLaravel,
  SiFirebase,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiVite,
  SiHtml5,
  SiCss,
  SiFlutter,
  SiDart,
  SiDocker,
  SiPostman,
  SiFedora,
  SiFigma,
  SiCplusplus,
  SiPython,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { Cloud, CodeXml, Code2 } from 'lucide-react'

const ICONS = {
  Java: SiOpenjdk,
  'Spring Boot': SiSpringboot,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  PHP: SiPhp,
  Laravel: SiLaravel,
  Firebase: SiFirebase,
  React: SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  Vite: SiVite,
  HTML: SiHtml5,
  CSS: SiCss,
  Flutter: SiFlutter,
  Dart: SiDart,
  Docker: SiDocker,
  AWS: Cloud,
  Postman: SiPostman,
  'Fedora Linux': SiFedora,
  'VS Code': CodeXml,
  Figma: SiFigma,
  'C++': SiCplusplus,
  Python: SiPython,
  Git: SiGit,
  GitHub: SiGithub,
}

const MATCHERS = Object.keys(ICONS)
  .sort((a, b) => b.length - a.length)
  .map((name) => ({ name, lower: name.toLowerCase() }))

export function resolveSkillIcon(name) {
  if (!name) return Code2
  const lower = String(name).toLowerCase()
  if (ICONS[name]) return ICONS[name]
  const exact = MATCHERS.find((item) => item.lower === lower)
  if (exact) return ICONS[exact.name]
  const prefix = MATCHERS.find((item) => lower.startsWith(item.lower))
  if (prefix) return ICONS[prefix.name]
  if (lower.includes('spring')) return SiSpringboot
  if (lower.includes('react')) return SiReact
  if (lower.includes('tailwind')) return SiTailwindcss
  if (lower.includes('postgres')) return SiPostgresql
  if (lower.includes('java')) return SiOpenjdk
  if (lower.includes('type')) return SiTypescript
  if (lower.includes('script')) return SiJavascript
  return Code2
}

export function SkillIcon({ name, size = 16, className = '', ...rest }) {
  const Icon = resolveSkillIcon(name)
  return <Icon size={size} className={className} aria-hidden="true" {...rest} />
}
