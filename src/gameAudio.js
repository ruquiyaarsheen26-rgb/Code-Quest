
let audioContext = null
let masterVolume = 0.35
let musicVolume = 0.3
let effectsVolume = 0.65
let musicEnabled = true
let effectsEnabled = true
let activeMusic = []
let musicTimer = null

const melodies = {
  welcome: [261.63, 329.63, 392, 523.25, 392, 329.63],
  forest: [392, 440, 523.25, 659.25, 523.25, 440],
  cavern: [220, 261.63, 329.63, 392, 329.63, 261.63],
  dungeon: [146.83, 174.61, 220, 196, 174.61, 146.83]
}

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext

    if (!AudioContextClass) return null

    audioContext = new AudioContextClass()
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }

  return audioContext
}

function playTone(frequency, duration = 0.3, type = 'sine', volume = 0.2) {
  const context = getAudioContext()
  if (!context) return

  const oscillator = context.createOscillator()
  const gain = context.createGain()

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, context.currentTime)

  gain.gain.setValueAtTime(0.001, context.currentTime)
  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.001, volume * masterVolume),
    context.currentTime + 0.04
  )
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    context.currentTime + duration
  )

  oscillator.connect(gain)
  gain.connect(context.destination)

  oscillator.start()
  oscillator.stop(context.currentTime + duration + 0.05)
}

export function playGameSound(sound) {
  if (!effectsEnabled) return

  const sounds = {
    click: () => playTone(520, 0.08, 'sine', effectsVolume * 0.3),
    correct: () => {
      playTone(523, 0.18, 'sine', effectsVolume * 0.5)
      setTimeout(() => playTone(659, 0.2, 'sine', effectsVolume * 0.5), 120)
      setTimeout(() => playTone(784, 0.3, 'sine', effectsVolume * 0.5), 240)
    },
    wrong: () => {
      playTone(220, 0.25, 'triangle', effectsVolume * 0.45)
      setTimeout(() => playTone(185, 0.3, 'triangle', effectsVolume * 0.4), 150)
    },
    xp: () => {
      playTone(660, 0.15, 'sine', effectsVolume * 0.45)
      setTimeout(() => playTone(880, 0.25, 'sine', effectsVolume * 0.45), 120)
    },
    achievement: () => {
      playTone(523, 0.2, 'triangle', effectsVolume * 0.5)
      setTimeout(() => playTone(659, 0.2, 'triangle', effectsVolume * 0.5), 150)
      setTimeout(() => playTone(784, 0.2, 'triangle', effectsVolume * 0.5), 300)
      setTimeout(() => playTone(1046, 0.5, 'triangle', effectsVolume * 0.5), 450)
    },
    complete: () => {
      playTone(392, 0.25, 'sine', effectsVolume * 0.5)
      setTimeout(() => playTone(523, 0.25, 'sine', effectsVolume * 0.5), 180)
      setTimeout(() => playTone(659, 0.25, 'sine', effectsVolume * 0.5), 360)
      setTimeout(() => playTone(784, 0.6, 'sine', effectsVolume * 0.5), 540)
    },
    levelup: () => {
      playTone(523, 0.2, 'triangle', effectsVolume * 0.5)
      setTimeout(() => playTone(659, 0.2, 'triangle', effectsVolume * 0.5), 120)
      setTimeout(() => playTone(784, 0.2, 'triangle', effectsVolume * 0.5), 240)
      setTimeout(() => playTone(1046, 0.5, 'triangle', effectsVolume * 0.5), 360)
    }
  }

  sounds[sound]?.()
}

export function playBackgroundMusic(scene = 'welcome') {
  stopBackgroundMusic()

  if (!musicEnabled) return

  const context = getAudioContext()
  if (!context) return

  const melody = melodies[scene] || melodies.welcome
  let noteIndex = 0

  function playNextNote() {
    if (!musicEnabled || !musicTimer) return

    const frequency = melody[noteIndex % melody.length]
    const duration = scene === 'dungeon' ? 0.65 : 0.85

    const oscillator = context.createOscillator()
    const gain = context.createGain()

    oscillator.type = 'sine'
    oscillator.frequency.value = frequency

    gain.gain.setValueAtTime(0.001, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.001, musicVolume * masterVolume * 0.12),
      context.currentTime + 0.15
    )
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      context.currentTime + duration
    )

    oscillator.connect(gain)
    gain.connect(context.destination)

    oscillator.start()
    oscillator.stop(context.currentTime + duration + 0.05)

    activeMusic.push(oscillator)
    noteIndex++
  }

  musicTimer = true
  playNextNote()

  const interval = setInterval(() => {
    if (!musicTimer) {
      clearInterval(interval)
      return
    }

    playNextNote()
  }, 850)

  musicTimer = interval
}

export function stopBackgroundMusic() {
  if (musicTimer && musicTimer !== true) {
    clearInterval(musicTimer)
  }

  musicTimer = null

  activeMusic.forEach((oscillator) => {
    try {
      oscillator.stop()
    } catch {
      // Oscillator may already have stopped.
    }
  })

  activeMusic = []
}

export function setMusicVolume(value) {
  musicVolume = Math.max(0, Math.min(1, value))
}

export function setEffectsVolume(value) {
  effectsVolume = Math.max(0, Math.min(1, value))
}

export function toggleMusic(enabled) {
  musicEnabled = enabled

  if (!enabled) {
    stopBackgroundMusic()
  }
}

export function toggleEffects(enabled) {
  effectsEnabled = enabled
}
