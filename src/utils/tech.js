function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function skillMatchesTech(skill, tech = []) {
  const haystack = tech.join(' ').toLowerCase()
  const needle = skill.toLowerCase().trim()
  if (!needle) return false
  const escaped = escapeRegExp(needle)
  const pattern = /^[a-z0-9]/.test(needle) && /[a-z0-9]$/.test(needle)
    ? new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, 'i')
    : new RegExp(escaped, 'i')
  return pattern.test(haystack)
}

export function projectsForSkill(projects, skill) {
  if (!skill) return projects
  return projects.filter((project) => skillMatchesTech(skill, project.tech))
}

export function searchProjects(projects, query) {
  const q = query.trim().toLowerCase()
  if (!q) return projects
  return projects.filter((project) => {
    const haystack = [
      project.title,
      project.description,
      project.role,
      project.category,
      project.year,
      ...(project.tech || []),
      ...(project.highlights || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((term) => haystack.includes(term))
  })
}
