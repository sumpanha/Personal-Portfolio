import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Modal from '../common/Modal'
import { useUI } from '../../context/UIContext'

export default function Lightbox({ photos, index, onClose, onIndexChange }) {
  const { openProject } = useUI()
  const open = index != null && Boolean(photos[index])
  const photo = open ? photos[index] : null

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onIndexChange((index - 1 + photos.length) % photos.length)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onIndexChange((index + 1) % photos.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, index, photos.length, onIndexChange])

  const goPrev = () => onIndexChange((index - 1 + photos.length) % photos.length)
  const goNext = () => onIndexChange((index + 1) % photos.length)

  const handleOpenProject = () => {
    if (!photo?.projectId) return
    openProject(photo.projectId)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="full"
      hideClose
      label={photo ? `Photo: ${photo.caption}` : 'Photo viewer'}
      panelClassName="lightbox-panel"
    >
      {photo && (
        <div className="lightbox">
          <div className="lightbox-bar">
            <span className="lightbox-count">
              {index + 1} / {photos.length}
            </span>
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close photo viewer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox-stage">
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={goPrev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} aria-hidden="true" />
            </button>
            <img src={photo.src} alt={photo.alt} className="lightbox-img" />
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={goNext}
              aria-label="Next photo"
            >
              <ChevronRight size={26} aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox-caption">
            <span>{photo.caption}</span>
            {photo.projectId && (
              <button type="button" className="btn btn-primary btn-sm" onClick={handleOpenProject}>
                Open case study
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
