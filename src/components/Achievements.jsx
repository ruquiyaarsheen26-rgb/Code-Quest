
function Achievements({ completedQuestIds = [] }) {
  const syntaxQuestIds = [
    'missing-variable',
    'type-oracle',
    'logic-gate'
  ]

  const logicQuestIds = [
    'condition-keeper',
    'loop-lantern',
    'while-portal'
  ]

  const bugQuestIds = [
    'broken-spell',
    'false-potion',
    'endless-loop'
  ]

  const hasCompleted = (ids) =>
    ids.every((id) => completedQuestIds.includes(id))

  const achievements = [
    {
      id: 'first-steps',
      icon: '🌱',
      name: 'First Steps',
      description: 'Complete your first quest.',
      unlocked: completedQuestIds.length >= 1
    },
    {
      id: 'forest-explorer',
      icon: '🌲',
      name: 'Forest Explorer',
      description: 'Complete all Syntax Forest quests.',
      unlocked: hasCompleted(syntaxQuestIds)
    },
    {
      id: 'logic-master',
      icon: '🔮',
      name: 'Logic Master',
      description: 'Complete all Logic Cavern quests.',
      unlocked: hasCompleted(logicQuestIds)
    },
    {
      id: 'bug-slayer',
      icon: '🐉',
      name: 'Bug Slayer',
      description: 'Complete all Bug Dungeon quests.',
      unlocked: hasCompleted(bugQuestIds)
    },
    {
      id: 'legendary-coder',
      icon: '👑',
      name: 'Legendary Coder',
      description: 'Complete every quest in Code Quest.',
      unlocked:
        hasCompleted(syntaxQuestIds) &&
        hasCompleted(logicQuestIds) &&
        hasCompleted(bugQuestIds)
    }
  ]

  const unlockedCount = achievements.filter(
    (achievement) => achievement.unlocked
  ).length

  return (
    <section className="achievements-section">
      <div className="section-heading">
        <p className="eyebrow">YOUR REWARDS</p>
        <h2>Achievements</h2>
        <p>
          Unlock badges as you progress through your adventure.
        </p>
      </div>

      <div className="achievement-summary">
        🏆 {unlockedCount} / {achievements.length} Achievements Unlocked
      </div>

      <div className="achievement-grid">
        {achievements.map((achievement) => (
          <article
            key={achievement.id}
            className={`achievement-card ${
              achievement.unlocked ? 'unlocked' : 'locked'
            }`}
          >
            <div className="achievement-icon">
              {achievement.unlocked ? achievement.icon : '🔒'}
            </div>

            <h3>{achievement.name}</h3>

            <p>{achievement.description}</p>

            <span>
              {achievement.unlocked
                ? 'Unlocked ✓'
                : 'Not unlocked yet'}
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Achievements
