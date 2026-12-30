import { useEffect, useRef, useState } from 'react'
import { COVER_MEDIA } from '../../data/coverMedia'
import CoverScene from './CoverScene'

export default function CoverVideo({ theme, paused, reducedMotion }) {
  const [failed, setFailed] = useState(false)
  const dayRef = useRef(null)
  const nightRef = useRef(null)

  useEffect(() => {
    const videos = [dayRef.current, nightRef.current]
    videos.forEach((video) => {
      if (!video) return
      if (paused || reducedMotion) {
        video.pause()
      } else {
        const attempt = video.play()
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
      }
    })
  }, [paused, reducedMotion, theme])

  if (!COVER_MEDIA.enabled || failed) {
    return (
      <div className="cover-scene-layer">
        <CoverScene />
      </div>
    )
  }

  const active = theme === 'dark' ? 'night' : 'day'

  return (
    <div className={`cover-video-layer ${paused ? 'is-paused' : ''}`}>
      {['day', 'night'].map((slot) => {
        const media = COVER_MEDIA[slot]
        return (
          <video
            key={slot}
            ref={slot === 'day' ? dayRef : nightRef}
            className={`cover-video ${active === slot ? 'is-active' : ''}`}
            src={media.video}
            poster={media.poster}
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
            onError={() => setFailed(true)}
          />
        )
      })}
    </div>
  )
}
