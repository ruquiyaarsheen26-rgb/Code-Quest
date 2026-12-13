
import { useEffect } from 'react'

function AchievementToast({ achievement, onClose }) {
  useEffect(() => {
    if (!achievement) return

    const timer = setTimeout(onClose, 3500)

    return () => clearTimeout(timer)
  }, [achievement, onClose])

  if (!achievement) return null

  return (
    <div className="achievement-toast">
      <div className="toast-icon">{achievement.icon}</div>

      <div className="toast-content">
        <span>ACHIEVEMENT UNLOCKED!</span>
        <h3>{achievement.name}</h3>
        <p>{achievement.description}</p>
      </div>

      <button onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  )
}

export default AchievementToast
