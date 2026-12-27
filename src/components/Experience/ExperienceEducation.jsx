import { motion } from 'framer-motion'
import { ArrowUpRight, Award, BookOpen, Code2, GraduationCap, Server } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import PixelHeading from '../Pixel/PixelHeading'

const EDU_ICONS = [GraduationCap, Award]
const EXP_ICONS = [Server, BookOpen, Code2]

function ExperienceEducation({ onSelectExperienceCategory }) {
  const { t } = useLanguage()
  const education = t('timeline.education')
  const experience = t('timeline.experience')

  return (
    <section className="themed-section relative px-6 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-12">
        {/* Left: Education */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <PixelHeading title={t('timeline.educationTitle')} />

          <div className="mt-7 flex flex-col gap-4">
            {education.map((item, idx) => {
              const Icon = EDU_ICONS[idx] || GraduationCap
              return (
                <motion.div
                  key={item.school}
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="surface-card flex items-start justify-between gap-4 p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-strong)] shadow-[0_2px_0_var(--border-strong)]">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[var(--text-strong)]">
                        {item.school}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text)]">
                        {item.program}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Right: Experience (clickable to jump to related projects) */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <PixelHeading title={t('timeline.experienceTitle')} />

          <div className="mt-7 flex flex-col gap-4">
            {experience.map((item, idx) => {
              const Icon = EXP_ICONS[idx] || Code2
              return (
                <motion.a
                  key={item.org}
                  href="#portfolio"
                  onClick={() => onSelectExperienceCategory?.(item.projectCategory)}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="surface-card group flex items-start justify-between gap-4 p-5 hover:-translate-y-1 hover:border-[var(--accent)]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-strong)] shadow-[0_2px_0_var(--border-strong)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-semibold text-[var(--text-strong)] transition-colors group-hover:text-[var(--accent-strong)]">
                          {item.org}
                        </h3>
                        <ArrowUpRight
                          size={14}
                          className="text-[var(--text-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-strong)]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text)]">
                        {item.role}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </motion.a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceEducation
