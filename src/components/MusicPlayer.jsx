
import {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle
} from 'react'

const MUSIC_TRACKS = {
  welcome: '/music/welcome.mp3',
  forest: '/music/forest.mp3',
  cavern: '/music/cavern.mp3',
  dungeon: '/music/dungeon.mp3'
}

const MusicPlayer = forwardRef(function MusicPlayer(props, ref) {
  const audioRef = useRef(null)

  const [menuOpen, setMenuOpen] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [volume, setVolume] = useState(30)
  const [message, setMessage] = useState('Music is ready')
  const [currentTrack, setCurrentTrack] = useState('welcome')

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  async function playMusic() {
    const audio = audioRef.current
    if (!audio) return

    try {
      await audio.play()
      setMusicOn(true)
      setMessage('Now playing')
    } catch (error) {
      console.error('Music playback error:', error)
      setMusicOn(false)
      setMessage('Unable to play music')
    }
  }

  function pauseMusic() {
    const audio = audioRef.current
    if (!audio) return

    audio.pause()
    setMusicOn(false)
    setMessage('Music paused')
  }

  function toggleMusic() {
    if (musicOn) {
      pauseMusic()
    } else {
      playMusic()
    }
  }

  async function changeTrack(trackName) {
    const audio = audioRef.current
    const newTrack = MUSIC_TRACKS[trackName]

    if (!audio || !newTrack) return

    const wasPlaying = !audio.paused

    if (audio.src.endsWith(newTrack)) {
      if (wasPlaying) return
      await playMusic()
      return
    }

    audio.pause()
    audio.src = newTrack
    audio.load()

    setCurrentTrack(trackName)
    setMusicOn(false)
    setMessage('Changing soundtrack...')

    if (wasPlaying) {
      await playMusic()
    } else {
      setMessage('Music is ready')
    }
  }

  useImperativeHandle(ref, () => ({
    playMusic,
    pauseMusic,
    changeTrack
  }))

  return (
    <div className="audio-controls">
      <audio
        ref={audioRef}
        src={MUSIC_TRACKS.welcome}
        loop
        preload="auto"
        onPlay={() => {
          setMusicOn(true)
          setMessage('Now playing')
        }}
        onPause={() => setMusicOn(false)}
        onError={() => {
          setMusicOn(false)
          setMessage('Audio file could not be loaded')
        }}
      />

      <button
        type="button"
        className={`audio-orb ${menuOpen ? 'audio-orb-active' : ''}`}
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Audio settings"
      >
        {musicOn ? '♫' : '♪'}
      </button>

      {menuOpen && (
        <div className="audio-panel">
          <div className="audio-panel-heading">
            <div>
              <span className="eyebrow">REALM SETTINGS</span>
              <h3>Sound & Music</h3>
            </div>

            <button
              type="button"
              className="audio-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close audio settings"
            >
              ×
            </button>
          </div>

          <div className="audio-setting">
            <div className="audio-setting-heading">
              <span>Background Music</span>

              <button type="button" onClick={toggleMusic}>
                {musicOn ? 'ON' : 'OFF'}
              </button>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(event) =>
                setVolume(Number(event.target.value))
              }
            />

            <span className="audio-volume-label">
              Volume: {volume}%
            </span>
          </div>

          <p className="audio-status">
            {message}
          </p>
        </div>
      )}
    </div>
  )
})

export default MusicPlayer
