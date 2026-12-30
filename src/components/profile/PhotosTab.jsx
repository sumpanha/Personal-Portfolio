import { useState } from 'react'
import { Camera, Images } from 'lucide-react'
import { PHOTOS } from '../../data/photos'
import Lightbox from './Lightbox'
import Reveal from '../common/Reveal'

export default function PhotosTab() {
  const [index, setIndex] = useState(null)

  return (
    <div className="tab-single">
      <Reveal as="section" className="fb-card fb-card-pad">
        <div className="card-head-row">
          <div>
            <h2 className="fb-section-title">
              <Images size={19} className="title-icon" aria-hidden="true" />
              Photos
            </h2>
            <p className="meta-text">
              A portrait, a manga-bookstore moment, and preview cards for every project.
            </p>
          </div>
          <span className="chip photos-count-chip">
            <Camera size={13} aria-hidden="true" />
            {PHOTOS.length} photos
          </span>
        </div>

        <div className="photos-grid">
          {PHOTOS.map((photo, photoIndex) => (
            <button
              type="button"
              key={photo.id}
              className={`photos-grid-item photos-grid-item-${photo.kind}`}
              onClick={() => setIndex(photoIndex)}
              aria-label={`Open photo: ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="photos-grid-caption">{photo.caption}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Lightbox
        photos={PHOTOS}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </div>
  )
}
