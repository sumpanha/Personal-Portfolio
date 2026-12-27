import { motion } from 'framer-motion'
import { Code2, FolderKanban } from 'lucide-react'
import EdunityThumb from '../../assets/images/projects/edunity.webp'
import HomeRentalThumb from '../../assets/images/projects/homerental.webp'
import { useLanguage } from '../../hooks/useLanguage'
import PixelHeading from '../Pixel/PixelHeading'

const FOLDER_ICONS = {
  projects: FolderKanban,
  skills: Code2,
}

function FolderCardsPreview({ folderId }) {
  if (folderId === 'projects') {
    return (
      <>
        <div className="absolute bottom-10 left-3 h-24 w-28 -rotate-10 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow)] transition-all duration-300 group-hover:-translate-x-2.5 group-hover:-translate-y-7 group-hover:-rotate-16">
          <img
            src={EdunityThumb}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="absolute bottom-11 left-1/2 h-24 w-28 -translate-x-1/2 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow)] transition-all duration-300 group-hover:-translate-y-10">
          <img
            src={HomeRentalThumb}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="absolute bottom-10 right-3 flex h-24 w-28 rotate-10 flex-col justify-between rounded-lg border border-[var(--accent)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow)] transition-all duration-300 group-hover:translate-x-2.5 group-hover:-translate-y-7 group-hover:rotate-16">
          <span className="font-mono text-[8px] font-semibold text-[var(--accent-strong)]">
            @sumpanha
          </span>
          <span className="font-display text-sm font-bold text-[var(--text-strong)]">
            9 real builds
          </span>
          <span className="font-mono text-[8px] text-[var(--text-muted)]">
            GitHub Repos
          </span>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="absolute bottom-10 left-3 flex h-24 w-28 -rotate-10 flex-col justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow)] transition-all duration-300 group-hover:-translate-x-2.5 group-hover:-translate-y-7 group-hover:-rotate-16">
        <span className="font-mono text-[8px] text-[var(--sky)]">JAVA / SPRING</span>
        <span className="font-display text-[10px] font-semibold text-[var(--text-strong)]">
          Backend Stack
        </span>
        <span className="font-mono text-[7.5px] text-[var(--text-muted)]">
          Oracle · PostgreSQL
        </span>
      </div>
      <div className="absolute bottom-11 left-1/2 flex h-24 w-28 -translate-x-1/2 flex-col justify-between rounded-lg border border-[var(--accent)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow)] transition-all duration-300 group-hover:-translate-y-10">
        <span className="font-mono text-[8px] text-[var(--accent-strong)]">@sumpanha</span>
        <span className="font-display text-sm font-bold text-[var(--text-strong)]">647</span>
        <span className="font-mono text-[7.5px] text-[var(--text-muted)]">
          Contributions · 1Y
        </span>
      </div>
      <div className="absolute bottom-10 right-3 flex h-24 w-28 rotate-10 flex-col justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow)] transition-all duration-300 group-hover:translate-x-2.5 group-hover:-translate-y-7 group-hover:rotate-16">
        <span className="font-mono text-[8px] text-[var(--sky)]">FRONTEND</span>
        <span className="font-display text-[10px] font-semibold text-[var(--text-strong)]">
          React · TypeScript
        </span>
        <span className="font-mono text-[7.5px] text-[var(--text-muted)]">
          Vite · Flutter
        </span>
      </div>
    </>
  )
}

function FolderShowcase({ onSelectTab }) {
  const { t } = useLanguage()
  const folders = t('folders.items')

  return (
    <section className="themed-section relative px-6 pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <PixelHeading
            eyebrow={t('folders.eyebrow')}
            title={t('folders.eyebrow')}
            subtitle={t('folders.hint')}
            align="center"
            className="[&_.section-eyebrow]:hidden"
            subtitleClassName="mx-auto"
          />
        </motion.div>

        {/* 2 interactive 3D archive folders */}
        <div className="grid gap-12 sm:grid-cols-2 sm:gap-10">
          {folders.map((folder, idx) => {
            const Icon = FOLDER_ICONS[folder.id] || FolderKanban
            return (
              <motion.a
                key={folder.id}
                href="#portfolio"
                onClick={() => onSelectTab?.(folder.id)}
                initial={{ opacity: 0, y: 46, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="folder-perspective group relative mx-auto block w-full max-w-[290px] pt-10 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <div className="relative h-44 w-full">
                  <div className="absolute left-0 top-0 h-7 w-24 rounded-t-lg border border-b-0 border-[var(--border-strong)] bg-[var(--surface-3)]" />
                  <div className="absolute inset-x-0 bottom-0 top-4 rounded-2xl rounded-tl-none border border-[var(--border-strong)] bg-[var(--surface-2)] shadow-[var(--shadow)] transition-colors duration-300 group-hover:border-[var(--accent)]" />

                  <FolderCardsPreview folderId={folder.id} />

                  <div className="absolute inset-x-0 bottom-0 top-14 flex origin-bottom flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-[var(--shadow-strong)] transition-transform duration-300 ease-out group-hover:[transform:rotateX(-22deg)_translateY(4px)]">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-strong)]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                        {folder.count}
                      </span>
                    </div>

                    <div className="flex items-end justify-between">
                      <span className="font-display text-base font-semibold text-[var(--text-strong)]">
                        {folder.label}
                      </span>
                      <span className="h-1.5 w-8 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[var(--accent)]" />
                    </div>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FolderShowcase
