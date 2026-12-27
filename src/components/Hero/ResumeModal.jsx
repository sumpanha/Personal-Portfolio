import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, FileDown, X } from 'lucide-react'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import { useLanguage } from '../../hooks/useLanguage'
import { startSmoothScroll, stopSmoothScroll } from '../../utils/smoothScroll'

function ResumeModal({ isOpen, onClose }) {
  const { t } = useLanguage()
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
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
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--modal-overlay)] p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text)] shadow-[var(--shadow-strong)] sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5">
          <h3
            id="resume-modal-title"
            className="font-display text-base font-semibold text-[var(--text-strong)] sm:text-lg"
          >
            {t('about.resumeModalTitle')}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={Resume}
              target="_blank"
              rel="noreferrer"
              className="btn-pixel-secondary px-3.5 py-1.5 text-xs"
            >
              <span>{t('about.openInNewTab')}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <a
              href={Resume}
              download="SUMPANHA.pdf"
              className="btn-pixel px-4 py-1.5 text-xs"
            >
              <FileDown size={13} aria-hidden="true" />
              <span>{t('about.downloadPdf')}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={t('accessibility.closeModal')}
              className="icon-button flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div
          data-lenis-prevent
          className="h-[74vh] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-white"
        >
          <iframe
            src={`${Resume}#view=FitH&navpanes=0`}
            title={t('about.resumeModalTitle')}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ResumeModal
