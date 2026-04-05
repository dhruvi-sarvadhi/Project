import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

/** Royalty-free ambient preview (Mixkit). Replace `src` with your own file in /public if preferred. */
const AMBIENT_SRC =
  'https://assets.mixkit.co/music/preview/mixkit-dreaming-big-30.mp3'

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [on, setOn] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const a = new Audio()
    a.crossOrigin = 'anonymous'
    a.src = AMBIENT_SRC
    a.loop = true
    a.volume = 0.22
    audioRef.current = a
    return () => {
      a.pause()
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const a = audioRef.current
    if (!a) return
    if (on) {
      a.pause()
      setOn(false)
      return
    }
    try {
      await a.play()
      setOn(true)
      setBlocked(false)
    } catch {
      setBlocked(true)
      setOn(false)
    }
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="fixed top-5 right-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-[#0f2744]/80 px-4 py-2 text-sm text-white/90 backdrop-blur-md transition-shadow hover:border-[#d4a853]/40 hover:shadow-[0_0_24px_rgba(212,168,83,0.2)]"
      aria-pressed={on}
      aria-label={on ? 'Turn off background music' : 'Turn on background music'}
    >
      <span className="text-lg" aria-hidden>
        {on ? '🔊' : '🔈'}
      </span>
      <span className="hidden sm:inline font-medium tracking-wide">
        {blocked ? 'Tap to try music' : on ? 'Music on' : 'Music'}
      </span>
    </motion.button>
  )
}
