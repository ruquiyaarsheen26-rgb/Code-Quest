
import { useState } from 'react'

function PlayerProfile({
  xp = 0,
  completedQuests = 0,
  achievementsUnlocked = 0,
  playerName,
  setPlayerName,
  avatar,
  setAvatar
}) {
  const [editing, setEditing] = useState(false)

  const level = Math.floor(xp / 100) + 1
  const currentLevelXP = xp % 100

  const avatars = ['🧙', '🧝', '🧛', '🧚', '🧑‍🚀', '🥷']

  function saveProfile() {
    if (!playerName.trim()) {
      setPlayerName('Adventurer')
    }

    setEditing(false)
  }

  return (
    <section className="profile-section">
      <div className="section-heading">
        <p className="eyebrow">YOUR CHARACTER</p>
        <h2>Player Profile</h2>
      </div>

      <div className="profile-card">
        <div className="profile-main">
          <div className="profile-avatar">{avatar}</div>

          <div className="profile-details">
            {editing ? (
              <input
                className="profile-name-input"
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                maxLength={20}
                placeholder="Enter your name"
              />
            ) : (
              <h3>{playerName}</h3>
            )}

            <p>Level {level} Adventurer</p>
            <span>⚔ Code Quest Explorer</span>
          </div>

          <button
            className="profile-edit-button"
            onClick={() => {
              if (editing) {
                saveProfile()
              } else {
                setEditing(true)
              }
            }}
          >
            {editing ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>

        {editing && (
          <div className="avatar-picker">
            <p>Choose your avatar</p>

            <div className="avatar-options">
              {avatars.map((item) => (
                <button
                  key={item}
                  className={avatar === item ? 'selected-avatar' : ''}
                  onClick={() => setAvatar(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="profile-xp">
          <div className="profile-xp-heading">
            <span>Level {level} Progress</span>
            <span>{currentLevelXP}/100 XP</span>
          </div>

          <div className="profile-xp-track">
            <div
              className="profile-xp-fill"
              style={{ width: `${currentLevelXP}%` }}
            />
          </div>

          <p>{100 - currentLevelXP} XP needed for the next level</p>
        </div>

        <div className="profile-stats">
          <div>
            <strong>{xp}</strong>
            <span>Total XP</span>
          </div>

          <div>
            <strong>{completedQuests}</strong>
            <span>Quests Done</span>
          </div>

          <div>
            <strong>{achievementsUnlocked}</strong>
            <span>Achievements</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlayerProfile
