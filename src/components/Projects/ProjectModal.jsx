import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../../hooks/useLanguage'
import { startSmoothScroll, stopSmoothScroll } from '../../utils/smoothScroll'

const METHOD_BADGE = {
  POST: 'border-[var(--border-strong)] bg-[var(--sky-soft)] text-[var(--sky)]',
  GET: 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]',
  PUT: 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]',
  PATCH: 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]',
  DELETE: 'border-[var(--danger)] bg-[var(--surface-2)] text-[var(--danger)]',
  SQL: 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--gold)]',
}

function isProfileUrl(url) {
  if (!url) return false
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean)
    return parts.length <= 1
  } catch {
    return false
  }
}

function ProjectModal({ project, copy, onClose }) {
  const { t } = useLanguage()
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!project) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    stopSmoothScroll()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      startSmoothScroll()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project])

  if (!project) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--modal-overlay)] p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-[var(--shadow-strong)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-strong)]">
              <span>{t(`projects.filters.${project.category}`)}</span>
              <span className="text-[var(--text-subtle)]">·</span>
              <span className="text-[var(--text-muted)]">{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-strong)]"
            >
              {copy?.title || project.id}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('accessibility.closeModal')}
            className="icon-button flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full"
          >
            <X size={16} />
          </button>
        </div>

        {project.image && (
          <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--pv-bg)]">
            <img
              src={project.image}
              alt={`${copy?.title || project.id} ${t('projects.previewAlt')}`}
              className="h-48 w-full object-cover sm:h-56"
            />
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
          {copy?.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs text-[var(--text)]"
            >
              {item}
            </span>
          ))}
        </div>

        {project.architecture?.length > 0 && (
          <div className="mt-6">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t('projects.modalArchitecture')}
            </p>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:justify-between">
              {project.architecture.map((node, idx) => (
                <div key={node} className="flex items-center gap-2">
                  <span className="rounded-md border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-strong)]">
                    {node}
                  </span>
                  {idx < project.architecture.length - 1 && (
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.endpoints?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t('projects.modalEndpoints')}
            </p>
            <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 font-mono text-xs">
              {project.endpoints.map((ep) => (
                <div
                  key={`${ep.method}-${ep.path}`}
                  className="flex items-center gap-3 overflow-x-auto"
                >
                  <span
                    className={`inline-flex min-w-11 justify-center rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                      METHOD_BADGE[ep.method] || METHOD_BADGE.GET
                    }`}
                  >
                    {ep.method}
                  </span>
                  <span className="text-[var(--text)]">{ep.path}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {copy?.highlights?.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t('projects.modalHighlights')}
            </p>
            <ul className="space-y-2">
              {copy.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-pixel px-5 py-2 text-xs"
            >
              <span>{t('projects.liveDemo')}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.docs && (
            <a
              href={project.docs}
              target="_blank"
              rel="noreferrer"
              className="btn-pixel px-5 py-2 text-xs"
            >
              <span>{t('projects.apiDocs')}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-pixel-secondary px-4 py-2 text-xs"
            >
              <FaGithub size={14} aria-hidden="true" />
              <span>
                {isProfileUrl(project.github)
                  ? t('projects.viewGithub')
                  : t('projects.code')}
              </span>
            </a>
          ) : !project.demo ? (
            <span className="font-mono text-xs text-[var(--text-subtle)]">
              {t('projects.privateRepo')}
            </span>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ProjectModal
