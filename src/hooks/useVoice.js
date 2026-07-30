import { useCallback } from 'react'

const LINES = {
  perfect: [
    'Hurray! Perfect score! You are an M L star!',
    'Congratulations! You crushed it! You are an M L star!',
    'Woohoo! Flawless quiz! Keep shining, M L star!',
  ],
  pass: [
    'Hurray! Level cleared! New path unlocked!',
    'Nice work! You cleared the quiz! Keep going!',
    'Congratulations! That was excellent!',
  ],
  fail: [
    'Almost there! Practice makes perfect. Try again!',
    'Do not give up! Review the flashcards and retry!',
  ],
  flash: ['Flash deck complete! Your brain just leveled up!'],
  interview: ['Interview round done! You sound hire ready!'],
  coding: ['Coding challenge solved! You are an M L star!'],
  badge: ['New badge unlocked! Collect them all!'],
  level: ['Level cleared! New path unlocked ahead!'],
}

export function useVoice() {
  const speak = useCallback((text, rate = 1.02) => {
    try {
      if (typeof window === 'undefined' || !window.speechSynthesis) return
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = rate
      u.pitch = 1.05
      u.volume = 1
      const voices = window.speechSynthesis.getVoices()
      const prefer =
        voices.find((v) => /en/i.test(v.lang) && /female|zira|samantha|google us/i.test(v.name)) ||
        voices.find((v) => v.lang?.startsWith('en'))
      if (prefer) u.voice = prefer
      window.speechSynthesis.speak(u)
    } catch {
      /* ignore */
    }
  }, [])

  const cheer = useCallback(
    (kind) => {
      const list = LINES[kind] || LINES.pass
      const line = list[Math.floor(Math.random() * list.length)]
      // Warm up voices on some browsers
      if (window.speechSynthesis?.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => speak(line)
      }
      speak(line)
      return line
    },
    [speak],
  )

  return { speak, cheer }
}
