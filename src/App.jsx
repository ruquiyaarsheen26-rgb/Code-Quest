
import { useEffect, useMemo, useRef, useState } from 'react'

import MusicPlayer from './components/MusicPlayer'
import SoundEffects from './components/SoundEffects'
import WelcomeScreen from './components/WelcomeScreen'
import Quest from './components/Quest'
import LogicCavern from './components/LogicCavern'
import BugDungeon from './components/BugDungeon'
import Achievements from './components/Achievements'
import PlayerProfile from './components/PlayerProfile'
import AchievementToast from './components/AchievementToast'

import './App.css'

// ALL 27 QUESTS
const QUESTS = {
  syntax: [
    'missing-variable',
    'type-oracle',
    'logic-gate',
    'function-enchantment',
    'array-treasure',
    'loop-forest',
    'closure-guardian',
    'map-transformation',
    'callback-trial'
  ],

  logic: [
    'condition-keeper',
    'loop-lantern',
    'while-portal',
    'nested-guardian',
    'array-loop',
    'pattern-caster',
    'recursive-riddle',
    'filter-trial',
    'complexity-chamber'
  ],

  bug: [
    'broken-spell',
    'false-potion',
    'endless-loop',
    'missing-return',
    'off-by-one',
    'scope-trap',
    'async-spell',
    'mutation-mystery',
    'stale-state'
  ]
}

const ALL_QUEST_IDS = Object.values(QUESTS).flat()

// ACHIEVEMENTS
const ACHIEVEMENTS = [
  {
    id: 'first-step',
    title: 'First Steps',
    name: 'First Steps',
    description: 'Complete your first quest.',
    icon: '⚔️'
  },
  {
    id: 'forest-explorer',
    title: 'Forest Explorer',
    name: 'Forest Explorer',
    description: 'Conquer all nine Syntax Forest quests.',
    icon: '🌲'
  },
  {
    id: 'logic-master',
    title: 'Logic Master',
    name: 'Logic Master',
    description: 'Conquer all nine Logic Cavern quests.',
    icon: '🔮'
  },
  {
    id: 'bug-slayer',
    title: 'Bug Slayer',
    name: 'Bug Slayer',
    description: 'Conquer all nine Bug Dungeon quests.',
    icon: '🐉'
  },
  {
    id: 'legendary-coder',
    title: 'Legendary Coder',
    name: 'Legendary Coder',
    description: 'Complete all 27 quests.',
    icon: '👑'
  }
]

function readSavedValue(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved === null ? fallback : JSON.parse(saved)
  } catch {
    return fallback
  }
}

function getAchievements(completedIds) {
  const completed = new Set(completedIds)
  const unlocked = []

  if (completed.size >= 1) {
    unlocked.push('first-step')
  }

  if (QUESTS.syntax.every(id => completed.has(id))) {
    unlocked.push('forest-explorer')
  }

  if (QUESTS.logic.every(id => completed.has(id))) {
    unlocked.push('logic-master')
  }

  if (QUESTS.bug.every(id => completed.has(id))) {
    unlocked.push('bug-slayer')
  }

  if (ALL_QUEST_IDS.every(id => completed.has(id))) {
    unlocked.push('legendary-coder')
  }

  return unlocked
}

function ProgressBar({ completed, total, label }) {
  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100)

  return (
    <div className="world-progress">
      <div className="progress-label">
        <span>{label}</span>
        <span>{completed}/{total}</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function App() {
  // AUDIO REFERENCES
  const musicRef = useRef(null)
  const soundRef = useRef(null)

  const [hasEntered, setHasEntered] = useState(false)
  const [activeWorld, setActiveWorld] = useState(null)

  // XP
  const [xp, setXp] = useState(() =>
    readSavedValue('codeQuestXP', 0)
  )

  // COMPLETED QUESTS
  const [completedQuestIds, setCompletedQuestIds] = useState(() => {
    const saved = readSavedValue('codeQuestQuestIds', null)

    if (Array.isArray(saved)) return saved

    const oldCompleted = readSavedValue('codeQuestCompleted', [])
    return Array.isArray(oldCompleted) ? oldCompleted : []
  })

  // PLAYER PROFILE
  const [playerName, setPlayerName] = useState(() =>
    readSavedValue('codeQuestPlayerName', 'Adventurer')
  )

  const [avatar, setAvatar] = useState(() =>
    readSavedValue('codeQuestAvatar', '🧙')
  )

  // CELEBRATIONS AND NOTIFICATIONS
  const [xpCelebration, setXpCelebration] = useState(null)
  const [worldCelebration, setWorldCelebration] = useState(null)
  const [achievementToast, setAchievementToast] = useState(null)

  const [unlockedAchievements, setUnlockedAchievements] = useState(() =>
    readSavedValue('codeQuestUnlockedAchievements', [])
  )

  const completedSet = useMemo(
    () => new Set(completedQuestIds),
    [completedQuestIds]
  )

  const level = Math.floor(xp / 100) + 1

  // LEVEL-UP SOUND
  const previousLevelRef = useRef(level)

  useEffect(() => {
    if (level > previousLevelRef.current) {
      soundRef.current?.play('levelup')
    }

    previousLevelRef.current = level
  }, [level])

  // WORLD COMPLETION
  const syntaxCompleted = QUESTS.syntax.every(
    id => completedSet.has(id)
  )

  const logicCompleted = QUESTS.logic.every(
    id => completedSet.has(id)
  )

  const bugCompleted = QUESTS.bug.every(
    id => completedSet.has(id)
  )

  const logicUnlocked = syntaxCompleted
  const bugUnlocked = logicCompleted

  const totalCompleted = completedSet.size

  const currentAchievements = getAchievements(completedQuestIds)

  // SAVE XP
  useEffect(() => {
    localStorage.setItem('codeQuestXP', JSON.stringify(xp))
  }, [xp])

  // SAVE COMPLETED QUESTS
  useEffect(() => {
    localStorage.setItem(
      'codeQuestQuestIds',
      JSON.stringify(completedQuestIds)
    )

    localStorage.setItem(
      'codeQuestCompleted',
      JSON.stringify(completedQuestIds)
    )
  }, [completedQuestIds])

  // SAVE PLAYER NAME
  useEffect(() => {
    localStorage.setItem(
      'codeQuestPlayerName',
      JSON.stringify(playerName)
    )
  }, [playerName])

  // SAVE AVATAR
  useEffect(() => {
    localStorage.setItem(
      'codeQuestAvatar',
      JSON.stringify(avatar)
    )
  }, [avatar])

  // ACHIEVEMENT UNLOCKING AND SOUND
  useEffect(() => {
    const newlyUnlocked = currentAchievements.filter(
      id => !unlockedAchievements.includes(id)
    )

    if (newlyUnlocked.length === 0) return

    const updatedAchievements = [
      ...unlockedAchievements,
      ...newlyUnlocked
    ]

    setUnlockedAchievements(updatedAchievements)

    localStorage.setItem(
      'codeQuestUnlockedAchievements',
      JSON.stringify(updatedAchievements)
    )

    const achievement = ACHIEVEMENTS.find(
      item => item.id === newlyUnlocked[0]
    )

    if (achievement) {
      soundRef.current?.play('achievement')
      setAchievementToast(achievement)
    }
  }, [completedQuestIds, unlockedAchievements])

  // QUEST COMPLETION
  function handleQuestComplete(questId, reward = 30) {
    let id = questId
    let earnedXP = reward

    if (typeof questId === 'object' && questId !== null) {
      id = questId.id
      earnedXP = questId.xp ?? questId.reward ?? 30
    }

    if (!id || completedSet.has(id)) return

    const updatedIds = [...completedQuestIds, id]

    setCompletedQuestIds(updatedIds)

    const rewardXP = Number(earnedXP || 0)

    setXp(previous => previous + rewardXP)

    // CORRECT ANSWER / QUEST COMPLETION SOUND
    soundRef.current?.play('correct')

    setXpCelebration(rewardXP)

    window.setTimeout(() => {
      setXpCelebration(null)
    }, 1800)

    // CHECK WORLD COMPLETION
    const worldQuestIds = QUESTS[activeWorld] || []

    const worldIsNowComplete = worldQuestIds.every(
      quest => updatedIds.includes(quest)
    )

    if (worldIsNowComplete) {
      const worldNames = {
        syntax: 'Syntax Forest',
        logic: 'Logic Cavern',
        bug: 'Bug Dungeon'
      }

      setWorldCelebration(worldNames[activeWorld])

      window.setTimeout(() => {
        setWorldCelebration(null)
      }, 3500)
    }
  }

  // ENTER THE REALM
  function enterRealm() {
    setHasEntered(true)

    musicRef.current?.changeTrack('welcome')
    musicRef.current?.playMusic()
  }

  // ENTER A WORLD
  function enterWorld(world) {
    const questWorld = {
      forest: 'syntax',
      cavern: 'logic',
      dungeon: 'bug'
    }

    setActiveWorld(questWorld[world])

    musicRef.current?.changeTrack(world)
  }

  // RETURN TO GUILD
  function returnToGuild() {
    setActiveWorld(null)

    musicRef.current?.changeTrack('welcome')
  }

  // RENDER SELECTED WORLD
  function renderActiveWorld() {
    const sharedProps = {
      completedQuestIds,
      onComplete: handleQuestComplete,
      onSound: soundName => soundRef.current?.play(soundName)
    }

    if (activeWorld === 'syntax') {
      return <Quest {...sharedProps} />
    }

    if (activeWorld === 'logic') {
      return <LogicCavern {...sharedProps} />
    }

    if (activeWorld === 'bug') {
      return <BugDungeon {...sharedProps} />
    }

    return null
  }

  return (
    <div
      className="app"
      onClickCapture={event => {
        if (event.target.closest('button')) {
          soundRef.current?.play('click')
        }
      }}
    >

      {/* PERSISTENT AUDIO COMPONENTS */}
      <MusicPlayer ref={musicRef} />
      <SoundEffects ref={soundRef} />

      {!hasEntered ? (
        <WelcomeScreen
          playerName={playerName}
          level={level}
          completedQuests={totalCompleted}
          onEnter={enterRealm}
        />
      ) : (
        <>
          {/* XP CELEBRATION */}
          {xpCelebration !== null && (
            <div className="xp-celebration">
              <span>✦ +{xpCelebration} XP ✦</span>
            </div>
          )}

          {/* ACHIEVEMENT NOTIFICATION */}
          {achievementToast && (
            <AchievementToast
              achievement={achievementToast}
              onClose={() => setAchievementToast(null)}
            />
          )}

          {/* NAVIGATION */}
          <header className="navbar">
            <button
              className="brand"
              aria-label="Return to Code Quest home"
              onClick={returnToGuild}
            >
              <span className="brand-symbol">✦</span>
              <span>CODE <strong>QUEST</strong></span>
            </button>

            <div className="nav-links">
              <span className="nav-level">LEVEL {level}</span>
              <span className="nav-xp">{xp} XP</span>
            </div>
          </header>

          <main className="main-content">

            {activeWorld === null ? (
              <>
                {/* DASHBOARD HERO */}
                <section className="dashboard-hero">
                  <div className="hero-decoration">✦</div>

                  <p className="eyebrow">
                    THE ADVENTURE CONTINUES
                  </p>

                  <h1>
                    Welcome back,
                    <span> {playerName}</span>
                  </h1>

                  <p className="hero-description">
                    Three realms. Countless challenges.
                    One legendary coding journey.
                  </p>

                  <div className="hero-divider">
                    <span>✧</span>
                  </div>
                </section>

                {/* PLAYER PROFILE */}
                <PlayerProfile
                  xp={xp}
                  completedQuests={totalCompleted}
                  achievementsUnlocked={unlockedAchievements.length}
                  playerName={playerName}
                  setPlayerName={setPlayerName}
                  avatar={avatar}
                  setAvatar={setAvatar}
                />

                {/* PLAYER STATS */}
                <section className="stats-grid">

                  <div className="stat-card">
                    <span className="stat-icon">⚔</span>
                    <span className="stat-value">{level}</span>
                    <span className="stat-label">Coder Level</span>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">✧</span>
                    <span className="stat-value">{xp}</span>
                    <span className="stat-label">Total XP</span>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">📜</span>
                    <span className="stat-value">
                      {totalCompleted}/27
                    </span>
                    <span className="stat-label">Quests Conquered</span>
                  </div>

                  <div className="stat-card">
                    <span className="stat-icon">🏆</span>
                    <span className="stat-value">
                      {unlockedAchievements.length}
                    </span>
                    <span className="stat-label">Achievements</span>
                  </div>

                </section>

                {/* THREE WORLDS */}
                <section className="worlds-section">

                  <div className="section-heading">
                    <div>
                      <p className="eyebrow">
                        CHOOSE YOUR DESTINATION
                      </p>

                      <h2>The Three Realms</h2>
                    </div>

                    <span className="section-count">01 — 03</span>
                  </div>

                  <div className="world-grid">

                    {/* SYNTAX FOREST */}
                    <article className="world-card forest">

                      <div className="world-card-top">
                        <span className="world-icon">🌲</span>

                        <span className="world-status available">
                          {syntaxCompleted ? 'CONQUERED' : 'AVAILABLE'}
                        </span>
                      </div>

                      <p className="world-number">REALM I</p>

                      <h3>Syntax Forest</h3>

                      <p className="world-description">
                        Enter the ancient woods and master the
                        foundations of JavaScript.
                      </p>

                      <ProgressBar
                        completed={QUESTS.syntax.filter(
                          id => completedSet.has(id)
                        ).length}
                        total={QUESTS.syntax.length}
                        label="Realm Progress"
                      />

                      <button
                        className="world-button"
                        onClick={() => enterWorld('forest')}
                      >
                        {syntaxCompleted ? 'REVISIT REALM' : 'ENTER REALM'}
                        <span>→</span>
                      </button>

                    </article>

                    {/* LOGIC CAVERN */}
                    <article
                      className={`world-card cavern ${!logicUnlocked ? 'locked' : ''}`}
                    >

                      <div className="world-card-top">
                        <span className="world-icon">🔮</span>

                        <span className={`world-status ${logicUnlocked ? 'available' : 'locked-status'}`}>
                          {logicCompleted
                            ? 'CONQUERED'
                            : logicUnlocked
                              ? 'AVAILABLE'
                              : 'LOCKED'}
                        </span>
                      </div>

                      <p className="world-number">REALM II</p>

                      <h3>Logic Cavern</h3>

                      <p className="world-description">
                        Discover hidden paths through conditions,
                        loops and logical spells.
                      </p>

                      <ProgressBar
                        completed={QUESTS.logic.filter(
                          id => completedSet.has(id)
                        ).length}
                        total={QUESTS.logic.length}
                        label="Realm Progress"
                      />

                      <button
                        className="world-button"
                        disabled={!logicUnlocked}
                        onClick={() => enterWorld('cavern')}
                      >
                        {logicUnlocked ? 'ENTER REALM' : 'COMPLETE FOREST FIRST'}
                        <span>{logicUnlocked ? '→' : '🔒'}</span>
                      </button>

                    </article>

                    {/* BUG DUNGEON */}
                    <article
                      className={`world-card dungeon ${!bugUnlocked ? 'locked' : ''}`}
                    >

                      <div className="world-card-top">
                        <span className="world-icon">🐉</span>

                        <span className={`world-status ${bugUnlocked ? 'available' : 'locked-status'}`}>
                          {bugCompleted
                            ? 'CONQUERED'
                            : bugUnlocked
                              ? 'AVAILABLE'
                              : 'LOCKED'}
                        </span>
                      </div>

                      <p className="world-number">REALM III</p>

                      <h3>Bug Dungeon</h3>

                      <p className="world-description">
                        Face broken spells, uncover hidden errors
                        and become a debugging master.
                      </p>

                      <ProgressBar
                        completed={QUESTS.bug.filter(
                          id => completedSet.has(id)
                        ).length}
                        total={QUESTS.bug.length}
                        label="Realm Progress"
                      />

                      <button
                        className="world-button"
                        disabled={!bugUnlocked}
                        onClick={() => enterWorld('dungeon')}
                      >
                        {bugUnlocked ? 'ENTER REALM' : 'COMPLETE CAVERN FIRST'}
                        <span>{bugUnlocked ? '→' : '🔒'}</span>
                      </button>

                    </article>

                  </div>
                </section>

                {/* ACHIEVEMENTS */}
                <Achievements completedQuestIds={completedQuestIds} />

              </>
            ) : (

              /* ACTIVE WORLD */
              <section className="active-world">

                <button
                  className="back-button"
                  onClick={returnToGuild}
                >
                  <span>←</span> RETURN TO GUILD
                </button>

                <div className="active-world-heading">

                  <p className="eyebrow">
                    YOUR CHALLENGE AWAITS
                  </p>

                  <h1>
                    {activeWorld === 'syntax'
                      ? '🌲 Syntax Forest'
                      : activeWorld === 'logic'
                        ? '🔮 Logic Cavern'
                        : '🐉 Bug Dungeon'}
                  </h1>

                  <p>
                    {activeWorld === 'syntax'
                      ? 'Learn the language of the realm.'
                      : activeWorld === 'logic'
                        ? 'Think carefully. Every choice matters.'
                        : 'Find the flaw. Restore the code.'}
                  </p>

                </div>

                {renderActiveWorld()}

                {/* WORLD COMPLETION */}
                {worldCelebration && (
                  <div className="world-completion-banner">

                    <span className="world-completion-icon">✦</span>

                    <h2>{worldCelebration} Conquered!</h2>

                    <p>
                      You have mastered every challenge in this realm.
                    </p>

                    <span className="world-completion-reward">
                      YOUR LEGEND GROWS
                    </span>

                  </div>
                )}

              </section>
            )}

          </main>

          {/* FOOTER */}
          <footer className="site-footer">
            <span>✦</span>
            CODE QUEST
            <span>✦</span>

            <p>
              YOUR CODING JOURNEY, TURNED INTO AN ADVENTURE.
            </p>
          </footer>

        </>
      )}
    </div>
  )
}

export default App
