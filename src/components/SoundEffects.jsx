
import {
  forwardRef,
  useImperativeHandle,
  useRef
} from 'react'

const SOUND_FILES = {
  click: '/music/click.mp3',
  correct: '/music/complete.mp3',
  wrong: '/music/forestwrong.mp3',
  achievement: '/music/achievement.mp3',
  levelup: '/music/levelup.mp3'
}

const SoundEffects = forwardRef(function SoundEffects(props, ref) {
  const audioRefs = useRef({})

  function play(soundName) {
    const audio = audioRefs.current[soundName]

    if (!audio) return

    audio.pause()
    audio.currentTime = 0

    audio.play().catch(error => {
      console.error(`Unable to play ${soundName}:`, error)
    })
  }

  useImperativeHandle(ref, () => ({
    play
  }))

  return (
    <div style={{ display: 'none' }}>
      {Object.entries(SOUND_FILES).map(([name, src]) => (
        <audio
          key={name}
          ref={element => {
            audioRefs.current[name] = element
          }}
          src={src}
          preload="auto"
        />
      ))}
    </div>
  )
})

export default SoundEffects
