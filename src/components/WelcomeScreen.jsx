
function WelcomeScreen({
  playerName = 'Adventurer',
  level = 1,
  completedQuests = 0,
  onEnter
}) {
  return (
    <main className="realm-welcome">
      <div className="welcome-stars">✦　✧　✦</div>

      <div className="welcome-content">
        <p className="welcome-eyebrow">
          ✦ THE REALM AWAITS ✦
        </p>

        <h1>Ready, {playerName}?</h1>

        <p className="welcome-description">
          Your journey through the coding realms continues.
          Sharpen your skills, conquer challenges and claim
          your place among the legends.
        </p>

        <div className="welcome-player-stats">
          <span>⚔ Level {level} Coder</span>
          <span>✧ 3 realms await</span>
          <span>📜 {completedQuests} quests conquered</span>
        </div>

        <button
          className="enter-realm-button"
          onClick={onEnter}
        >
          ENTER THE REALM
          <span> →</span>
        </button>

        <p className="welcome-footer">
          YOUR ADVENTURE. YOUR LEGACY.
        </p>
      </div>

      <div className="welcome-bottom-decoration">
        ✧ ━━━━━━━━━━━━━━━━━ ✧
      </div>
    </main>
  )
}

export default WelcomeScreen
