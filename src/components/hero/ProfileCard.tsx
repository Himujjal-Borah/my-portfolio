import { PROFILE_IMAGE_PATH } from '@/utils/constants'

export function ProfileCard() {
  return (
    <div className="profile-card">
      <div className="profile-image">
        <img src={PROFILE_IMAGE_PATH} alt="Himujjal Borah" />
      </div>
      <div className="profile-info">
        <h3>Software Developer</h3>
        <p>B.Tech Computer Science</p>
      </div>
    </div>
  )
}
