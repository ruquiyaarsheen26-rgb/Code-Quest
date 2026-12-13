
import { useState } from 'react'

function QuestCollection({
  title,
  subtitle,
  icon,
  quests,
  completedQuestIds = [],
  onComplete,
  onSound
}) {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [feedback, setFeedback] = useState({})

  const difficulties = ['Easy', 'Medium', 'Hard']

  function handleSubmit(quest) {
    const selected = selectedAnswers[quest.id]

    if (!selected || completedQuestIds.includes(quest.id)) return

    if (selected === quest.answer) {
      setFeedback(current => ({
        ...current,
        [quest.id]: 'correct'
      }))

      onComplete(quest.id, quest.reward)
    } else {
      onSound?.('wrong')

      setFeedback(current => ({
        ...current,
        [quest.id]: 'wrong'
      }))
    }
  }

  return (
    <section className="quest-section">

      <p className="eyebrow">
        {icon} {title.toUpperCase()} · QUEST COLLECTION
      </p>

      <h2>{title}</h2>
      <p>{subtitle}</p>

      {difficulties.map(difficulty => {
        const levelQuests = quests.filter(
          quest => quest.difficulty === difficulty
        )

        if (!levelQuests.length) return null

        const completed = levelQuests.filter(
          quest => completedQuestIds.includes(quest.id)
        ).length

        return (
          <section
            className="difficulty-section"
            key={difficulty}
          >

            <div className="difficulty-heading">

              <div>
                <p className="eyebrow">CHALLENGE LEVEL</p>
                <h3>{difficulty}</h3>
              </div>

              <span>
                {completed}/{levelQuests.length} COMPLETED
              </span>

            </div>

            <div className="quest-list">

              {levelQuests.map(quest => {
                const isCompleted = completedQuestIds.includes(quest.id)

                return (
                  <article
                    className="quest-card"
                    key={quest.id}
                  >

                    {/* QUEST HEADING */}
                    <div className="quest-card-heading">

                      <div>
                        <p className="eyebrow">
                          {quest.number}
                        </p>

                        <h3>{quest.title}</h3>

                        <span className="quest-topic">
                          {quest.topic}
                        </span>
                      </div>

                      <span className="quest-reward">
                        ✨ {quest.reward} XP
                      </span>

                    </div>

                    {/* DESCRIPTION */}
                    <p className="quest-description">
                      {quest.description}
                    </p>

                    {/* CODE */}
                    <div className="code-box">
                      <pre>{quest.code}</pre>
                    </div>

                    {/* QUESTION */}
                    <h4>{quest.question}</h4>

                    {/* ANSWER OPTIONS */}
                    <div className="answer-options">

                      {quest.options.map(option => (
                        <button
                          type="button"
                          key={option}
                          className={
                            selectedAnswers[quest.id] === option
                              ? 'selected'
                              : ''
                          }
                          disabled={isCompleted}
                          onClick={() => {
                            setSelectedAnswers(current => ({
                              ...current,
                              [quest.id]: option
                            }))

                            setFeedback(current => ({
                              ...current,
                              [quest.id]: ''
                            }))
                          }}
                        >
                          {option}
                        </button>
                      ))}

                    </div>

                    {/* COMPLETED STATE */}
                    {isCompleted ? (

                      <div className="quest-feedback success-message">

                        <strong>
                          ✓ Quest completed!
                        </strong>

                        <p>{quest.explanation}</p>

                      </div>

                    ) : (

                      <>

                        {/* SUBMIT */}
                        <button
                          type="button"
                          className="check-button"
                          disabled={!selectedAnswers[quest.id]}
                          onClick={() => handleSubmit(quest)}
                        >
                          Submit Answer
                        </button>

                        {/* WRONG ANSWER */}
                        {feedback[quest.id] === 'wrong' && (
                          <p className="error-message">
                            Not quite! Try again, adventurer.
                          </p>
                        )}

                        {/* CORRECT ANSWER */}
                        {feedback[quest.id] === 'correct' && (
                          <div className="quest-feedback success-message">

                            <strong>
                              🎉 Correct! You earned {quest.reward} XP!
                            </strong>

                            <p>{quest.explanation}</p>

                          </div>
                        )}

                      </>

                    )}

                  </article>
                )
              })}

            </div>
          </section>
        )
      })}

    </section>
  )
}

export default QuestCollection
