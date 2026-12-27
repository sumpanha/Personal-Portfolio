import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, FolderKanban } from 'lucide-react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import SkillsGitHubTab from './SkillsGitHubTab'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects'
import { useAchievement } from '../../hooks/useAchievement'
import { useLanguage } from '../../hooks/useLanguage'
import { useSound } from '../../hooks/useSound'
import PixelHeading from '../Pixel/PixelHeading'

const TABS = [
  { id: 'projects', icon: FolderKanban },
  { id: 'skills', icon: Code2 },
]

function PortfolioSection({
  activeTab,
  onTabChange,
  activeCategory,
  onCategoryChange,
}) {
  const { t } = useLanguage()
  const { recordProjectOpen } = useAchievement()
  const { playSound } = useSound()
  const translatedItems = t('projects.items')
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) || null
  const selectedCopy = selectedProject
    ? translatedItems[selectedProject.id]
    : null

  const normalizedTab = activeTab === 'skills' ? 'skills' : 'projects'

  const handleOpenProject = (projectId) => {
    setSelectedProjectId(projectId)
    recordProjectOpen(projectId)
    playSound('select')
  }

  return (
    <section
      id="portfolio"
      className="themed-section relative px-6 pb-20 pt-14 sm:pb-24 sm:pt-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-11"
        >
          <PixelHeading
            title={t('portfolio.title')}
            subtitle={t('portfolio.subtitle')}
            align="center"
            size="lg"
            subtitleClassName="mx-auto"
          />

          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="mt-7 inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow)]"
          >
            {TABS.map(({ id, icon: Icon }) => {
              const isSelected = normalizedTab === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange?.(id)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'text-[var(--accent-contrast)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolioActiveTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)] shadow-[0_2px_0_var(--accent-strong)]"
                    />
                  )}
                  <Icon size={15} className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{t(`portfolio.tabs.${id}`)}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {normalizedTab === 'projects' ? (
            <motion.div
              key="tab-projects"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-7 flex flex-wrap items-center justify-center gap-2">
                {PROJECT_CATEGORIES.map((category) => {
                  const isSelected = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => onCategoryChange?.(category)}
                      className={`cursor-pointer rounded-lg border px-4 py-1.5 text-xs font-semibold transition-all ${
                        isSelected
                          ? 'border-[var(--accent-strong)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_2px_0_var(--accent-strong)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-strong)]'
                      }`}
                    >
                      {t(`projects.filters.${category}`)}
                    </button>
                  )
                })}
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, idx) => {
                  const copy = translatedItems[project.id] || {}
                  return (
                    <ProjectCard
                      key={project.id}
                      index={idx}
                      {...project}
                      title={copy.title || project.id}
                      description={copy.description || ''}
                      onOpenDetails={() => handleOpenProject(project.id)}
                    />
                  )
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tab-skills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <SkillsGitHubTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectModal
        project={selectedProject}
        copy={selectedCopy}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  )
}

export default PortfolioSection
