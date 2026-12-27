import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Check, Copy, Eye, FileDown } from 'lucide-react'
import Resume from '../../assets/resume/SUMPANHA.pdf'
import ProfilePhoto from '../../assets/images/profile.jpg'
import ProfileManga from '../../assets/images/profile-manga.jpg'
import { CONTACT_EMAIL } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'
import ResumeModal from '../Hero/ResumeModal'
import { PixelReveal } from '../Pixel/PixelHeading'
import ScrollTextReveal from '../Pixel/ScrollTextReveal'

function AboutSection({ onJumpToProjects }) {
  const { t } = useLanguage()
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const scheduleCopiedReset = () => {
    setCopied(true)
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      scheduleCopiedReset()
    } catch {
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      scheduleCopiedReset()
    }
  }

  return (
    <section
      id="about"
      className="themed-section relative px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-7">
          {/* Identity + CV */}
          <motion.div
            initial={{ opacity: 0, y: 42, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card relative flex flex-col items-start overflow-hidden p-6 sm:p-7 lg:col-span-4"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(90deg,var(--accent)_0_14px,var(--accent-strong)_14px_28px)]"
            />

            <div className="flex items-center gap-3">
              <img
                src={ProfilePhoto}
                alt={t('about.name')}
                className="h-14 w-14 rounded-xl border-2 border-[var(--border-strong)] object-cover object-top shadow-[0_2px_0_var(--border-strong)]"
              />
              <span className="section-eyebrow">
                <span className="pixel-dot" aria-hidden="true" />
                {t('nav.about')}
              </span>
            </div>

            <span className="mt-5 font-display text-2xl font-semibold text-[var(--accent-strong)] sm:text-3xl">
              {t('about.hi')}
            </span>

            <PixelReveal className="mt-1.5" tileColor="var(--surface)">
              <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-strong)] sm:text-5xl">
                {t('about.name')}
              </h2>
            </PixelReveal>

            <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
              {t('about.role')}
            </p>

            <div className="mt-8 inline-flex items-center overflow-hidden rounded-lg border border-[var(--accent-strong)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_3px_0_var(--accent-strong)]">
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--accent-strong)]"
              >
                <Eye size={15} aria-hidden="true" />
                <span>{t('about.viewCv')}</span>
              </button>

              <span
                aria-hidden="true"
                className="h-5 w-px bg-[var(--accent-contrast)] opacity-30"
              />

              <a
                href={Resume}
                download="SUMPANHA.pdf"
                aria-label={t('accessibility.downloadResume')}
                title={t('about.downloadPdf')}
                className="inline-flex items-center justify-center px-3.5 py-2.5 transition-colors hover:bg-[var(--accent-strong)]"
              >
                <FileDown size={15} aria-hidden="true" />
              </a>
            </div>

            <a
              href="https://github.com/sumpanha"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-strong)]"
            >
              <span className="pixel-dot" aria-hidden="true" />
              <span>github.com/sumpanha</span>
            </a>
          </motion.div>

          {/* Real profile photo — Sum Panha in the manga aisle */}
          <motion.div
            initial={{ opacity: 0, y: 42, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card flex flex-col p-3 sm:p-4 lg:col-span-4"
          >
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
                <img
                  src={ProfileManga}
                  alt={t('about.mangaAlt')}
                  loading="lazy"
                  className="h-full min-h-[330px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03] sm:min-h-[380px]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/15"
                />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 px-1 pb-1 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="pixel-dot" aria-hidden="true" />
                <span>{t('about.photoCaption')}</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Bio + links */}
          <motion.div
            initial={{ opacity: 0, y: 42, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.62, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card flex flex-col items-start p-6 sm:p-7 lg:col-span-4"
          >
            <ScrollTextReveal
              as="p"
              text={t('about.bio')}
              className="text-sm leading-loose text-[var(--text)] sm:text-base sm:leading-8"
            />

            <a
              href="#portfolio"
              onClick={() => onJumpToProjects?.()}
              className="btn-pixel mt-6 px-5 py-2.5 text-sm"
            >
              <span>{t('about.viewProjects')}</span>
              <ArrowDownRight size={15} aria-hidden="true" />
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-5 font-mono text-xs text-[var(--text-muted)]">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-[var(--accent-strong)]"
              >
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                  copied
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-strong)]'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={11} aria-hidden="true" />
                    {t('about.copied')}
                  </>
                ) : (
                  <>
                    <Copy size={11} aria-hidden="true" />
                    {t('about.copy')}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  )
}

export default AboutSection
