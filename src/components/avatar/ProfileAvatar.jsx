import profileManga from '../../assets/images/profile-manga.jpg'
import { PROFILE } from '../../data/profile'

export default function ProfileAvatar() {
  return (
    <span className="profile-avatar">
      <img
        className="profile-avatar-img"
        src={profileManga}
        alt={PROFILE.avatarPhotoAlt}
        draggable="false"
      />
    </span>
  )
}
