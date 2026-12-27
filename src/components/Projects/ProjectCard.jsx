import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import { useLanguage } from '../../hooks/useLanguage'
import PixelArt from '../Pixel/PixelArt'
import { ART_PALETTES, PATTERNS } from '../Pixel/pixelArtData'

const STATUS_STYLES = {
  live: 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]',
  backend: 'border-[var(--border-strong)] bg-[var(--sky-soft)] text-[var(--sky)]',
  fullstack: 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]',
  frontend: 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]',
  mobile: 'border-[var(--border-strong)] bg-[var(--gold-soft)] text-[var(--gold)]',
  inProgress: 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]',
}

const CATEGORY_ART = {
  backend: { pattern: PATTERNS.server, palette: ART_PALETTES.server },
  fullstack: { pattern: PATTERNS.layers, palette: ART_PALETTES.layers },
  frontend: { pattern: PATTERNS.monitor, palette: ART_PALETTES.monitor },
  mobile: { pattern: PATTERNS.monitor, palette: ART_PALETTES.monitor },
}

function ProjectCard({
  index = 0,
  category,
  title,
  description,
  year,
  status,
  tech,
  github,
  demo,
  image,
  visual,
  detailLabelKey,
  onOpenDetails,
}) {
  const { t } = useLanguage()
  const hasAnyLink = Boolean(demo || github)
  const art = CATEGORY_ART[category] || CATEGORY_ART.backend
  const inventoryId = `INV-${String(index + 1).padStart(2, '0')}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 38, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mc-project-card group"
    >
      {/* Pixel corner rivets + bottom grass ledge */}
      <span aria-hidden="true" className="mc-card-corner mc-card-corner--tl" />
      <span aria-hidden="true" className="mc-card-corner mc-card-corner--tr" />
      <span aria-hidden="true" className="mc-card-corner mc-card-corner--bl" />
      <span aria-hidden="true" className="mc-card-corner mc-card-corner--br" />
      <span aria-hidden="true" className="mc-card-turf" />

      {/* Preview + collected inventory item icon */}
      <div className="relative mb-4">
        <button
          type="button"
          onClick={onOpenDetails}
          aria-label={`${title} — ${t(`projects.${detailLabelKey || 'details'}`)}`}
          className="mc-preview-frame cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ProjectVisual
            visual={visual}
            image={image}
            alt={`${title} ${t('projects.previewAlt')}`}
          />
          <span className="mc-preview-meta" aria-hidden="true">
            {inventoryId} · {t(`projects.filters.${category}`)}
          </span>
        </button>

        <motion.span
          initial={{ opacity: 0, scale: 0.3, y: 8 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 16,
            delay: Math.min(index * 0.06 + 0.12, 0.45),
          }}
          className="absolute -left-2 -top-2 z-30 inline-flex"
        >
          <button
            type="button"
            onClick={onOpenDetails}
            aria-label={`${title} — ${t('inventory.item')}`}
            className="inventory-slot inventory-slot--icon h-11 w-11 cursor-pointer"
          >
            <span className="inventory-icon">
              <PixelArt pattern={art.pattern} palette={art.palette} width={24} />
            </span>
            <span className="inventory-tip inventory-tip--left">
              <span className="pixel-tooltip pixel-tooltip--left">
                <span className="pixel-tooltip-title">{title}</span>
                <span className="pixel-tooltip-meta">
                  {t('inventory.collected')} · {year}
                  {status ? ` · ${t(`projects.statuses.${status}`)}` : ''}
                </span>
              </span>
            </span>
          </button>
        </motion.span>
      </div>

      {/* Title + Year / Status */}
      <div className="flex items-start justify-between gap-2.5">
        <h3 className="font-display text-base font-bold leading-snug text-[var(--text-strong)]">
          {title}
        </h3>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{year}</span>
          {status && (
            <span
              className={`mc-status-badge ${
                STATUS_STYLES[status] || STATUS_STYLES.backend
              }`}
            >
              {t(`projects.statuses.${status}`)}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
        {description}
      </p>

      {/* Stack Pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {tech.map((item) => (
          <span key={item} className="mc-tech-chip">
            {item}
          </span>
        ))}
      </div>

      {/* Footer Links */}
      <div className="mc-card-footer text-xs font-semibold">
        <div className="flex items-center gap-3">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-[var(--accent-strong)] transition-colors hover:text-[var(--text-strong)]"
            >
              <span>{t('projects.liveDemo')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-[var(--text)] transition-colors hover:text-[var(--accent-strong)]"
            >
              <span>{t('projects.code')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {!hasAnyLink && (
            <span className="font-mono text-[11px] font-normal text-[var(--text-subtle)]">
              {t('projects.privateRepo')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenDetails}
          className="mc-details-btn cursor-pointer"
        >
          <span>{t(`projects.${detailLabelKey || 'details'}`)}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}

export default ProjectCard
