import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { CursorHearts } from './components/CursorHearts'
import { FallingParticles } from './components/FallingParticles'
import { MemoryCard } from './components/MemoryCard'
import { MusicToggle } from './components/MusicToggle'
import { StarField } from './components/StarField'
import { TypingText } from './components/TypingText'

type Level =
  | 'welcome'
  | 'memory'
  | 'realization'
  | 'confession'
  | 'final'
  | 'closing'

const memories = [
  'Remember all our stupid jokes?',
  'Those late night conversations',
  'All the times you supported me',
]

function GlowingHeart({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`relative mx-auto ${className}`}
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        viewBox="0 0 200 180"
        className="h-32 w-32 drop-shadow-[0_0_28px_rgba(212,168,83,0.55)] md:h-44 md:w-44"
        aria-hidden
      >
        <defs>
          <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0d78c" />
            <stop offset="50%" stopColor="#d4a853" />
            <stop offset="100%" stopColor="#8b5a2b" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          filter="url(#glow)"
          fill="url(#heartGrad)"
          d="M100 155c-35-22-60-45-60-78 0-22 18-40 40-40 15 0 28 8 35 20 7-12 20-20 35-20 22 0 40 18 40 40 0 33-25 56-60 78l-15 10-15-10z"
        />
      </svg>
    </motion.div>
  )
}

function HeartBurstOverlay({ active }: { active: boolean }) {
  const angles = useMemo(() => [...Array(20)].map((_, i) => (i / 20) * Math.PI * 2), [])
  if (!active) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-hidden>
      {angles.map((a, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-[42%] text-2xl md:top-[45%] md:text-3xl"
          style={{ marginLeft: '-0.5em', marginTop: '-0.5em' }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.3 }}
          animate={{
            x: Math.cos(a) * (180 + i * 12),
            y: Math.sin(a) * (180 + i * 12),
            opacity: 0,
            scale: 1.4,
          }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        >
          💙
        </motion.span>
      ))}
    </div>
  )
}

function sectionVariants() {
  return {
    initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, y: -20, filter: 'blur(6px)' },
  }
}

export default function App() {
  const [level, setLevel] = useState<Level>('welcome')
  const [welcomeLine, setWelcomeLine] = useState(0)
  const [memoryKeys, setMemoryKeys] = useState<string[]>([])
  const [sliderVal, setSliderVal] = useState(0)
  const [confessionTyped, setConfessionTyped] = useState(false)
  const [easterVisible, setEasterVisible] = useState(false)
  const [burst, setBurst] = useState(false)

  const memoryUnlocked = memoryKeys.length >= 3
  const sliderUnlocked = sliderVal >= 98

  const toggleMemory = useCallback((key: string) => {
    setMemoryKeys((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }, [])

  const fireConfetti = useCallback(() => {
    const count = 140
    const defaults = { origin: { y: 0.65 }, zIndex: 200 }

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        colors: ['#d4a853', '#f5f7fa', '#1e4a7a', '#e8c97a'],
      })
    }

    fire(0.25, { spread: 26, startVelocity: 55 })
    fire(0.2, { spread: 60 })
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
    fire(0.1, { spread: 120, startVelocity: 45 })
  }, [])

  const onForgive = useCallback(() => {
    setBurst(true)
    fireConfetti()
    window.setTimeout(() => {
      setLevel('closing')
      setBurst(false)
    }, 1600)
  }, [fireConfetti])

  return (
    <div className="relative z-10 min-h-screen">
      <StarField onEasterStarClick={() => setEasterVisible(true)} />
      <CursorHearts />
      <MusicToggle />
      <HeartBurstOverlay active={burst} />

      <AnimatePresence>
        {easterVisible && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Hidden message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setEasterVisible(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md rounded-2xl border border-[#d4a853]/40 bg-[#0f2744]/95 p-8 text-center shadow-[0_0_48px_rgba(212,168,83,0.2)]"
            >
              <p className="text-lg text-white/95">
                You found the secret in the stars.
              </p>
              <p className="mt-4 font-shayari text-2xl text-[#e8c97a]">
                I knew you&apos;d poke around everywhere — that&apos;s exactly why you&apos;re my person.
              </p>
              <button
                type="button"
                onClick={() => setEasterVisible(false)}
                className="mt-6 rounded-full border border-white/20 px-6 py-2 text-sm text-white/90 hover:border-[#d4a853]/50 hover:shadow-[0_0_20px_rgba(212,168,83,0.15)]"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-5 py-16 text-center md:px-8">
        <AnimatePresence mode="wait">
          {level === 'welcome' && (
            <motion.section
              key="welcome"
              {...sectionVariants()}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d4a853]/80">
                Unlock My Apology
              </p>
              <div className="space-y-6 text-lg leading-relaxed text-white/90 md:text-xl">
                {welcomeLine >= 0 && (
                  <p className="glow-text min-h-[3.5rem] md:min-h-[4rem]">
                    <TypingText
                      key="intro-line-a"
                      text="Some friendships are too special to lose…"
                      onComplete={() => setWelcomeLine(1)}
                    />
                  </p>
                )}
                {welcomeLine >= 1 && (
                  <p className="glow-text min-h-[3.5rem] text-white/85 md:min-h-[4rem]">
                    <TypingText
                      key="intro-line-b"
                      text="And some apologies deserve more than just words."
                      onComplete={() => setWelcomeLine(2)}
                    />
                  </p>
                )}
              </div>
              <motion.button
                type="button"
                disabled={welcomeLine < 2}
                onClick={() => setLevel('memory')}
                whileHover={welcomeLine >= 2 ? { scale: 1.03 } : {}}
                whileTap={welcomeLine >= 2 ? { scale: 0.98 } : {}}
                className={`rounded-full px-10 py-3.5 text-base font-semibold tracking-wide transition-all md:px-12 md:py-4 ${
                  welcomeLine >= 2
                    ? 'bg-gradient-to-r from-[#c9a227] via-[#d4a853] to-[#e8c97a] text-[#0a1628] glow-gold hover:shadow-[0_0_40px_rgba(212,168,83,0.45)]'
                    : 'cursor-not-allowed bg-white/10 text-white/40'
                }`}
              >
                Start Unlocking
              </motion.button>
            </motion.section>
          )}

          {level === 'memory' && (
            <motion.section
              key="memory"
              {...sectionVariants()}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full max-w-2xl flex-col items-center gap-10"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d4a853]/90">
                Level 1 — The Memory Lock
              </h2>
              <p className="text-white/70">
                Tap each memory to unlock what comes next. ({memoryKeys.length}/3)
              </p>
              <div className="grid w-full gap-5 md:grid-cols-3 md:gap-4">
                {memories.map((m, i) => (
                  <MemoryCard
                    key={m}
                    text={m}
                    index={i}
                    selected={memoryKeys.includes(m)}
                    onSelect={() => toggleMemory(m)}
                  />
                ))}
              </div>

              <AnimatePresence>
                {memoryUnlocked && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-8"
                  >
                    <GlowingHeart />
                    <p className="font-shayari text-2xl leading-relaxed text-[#f0e6d2] md:text-3xl">
                      दोस्ती कोई शब्द नहीं जो लिख दिया जाए,
                      <br />
                      ये एहसास है जो हर पल महसूस किया जाए।
                    </p>
                    <motion.button
                      type="button"
                      onClick={() => setLevel('realization')}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="rounded-full bg-gradient-to-r from-[#c9a227] via-[#d4a853] to-[#e8c97a] px-10 py-3.5 text-base font-semibold text-[#0a1628] glow-gold hover:shadow-[0_0_40px_rgba(212,168,83,0.45)]"
                    >
                      Unlock the Next Truth
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {level === 'realization' && (
            <motion.section
              key="realization"
              {...sectionVariants()}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full max-w-lg flex-col items-center gap-10"
            >
              <FallingParticles />
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d4a853]/90">
                Level 2 — The Realization
              </h2>
              <p className="text-lg text-white/88">
                Slide to see how much your friendship means to me.
              </p>
              <div className="w-full px-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderVal}
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  className="slider-emotional"
                  aria-valuetext={`${sliderVal} percent`}
                />
                <div className="mt-2 flex justify-between text-xs text-white/40">
                  <span>Quiet</span>
                  <span>Everything</span>
                </div>
              </div>

              <AnimatePresence>
                {sliderUnlocked && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-8"
                  >
                    <p className="font-shayari text-2xl leading-relaxed text-[#f0e6d2] md:text-3xl">
                      गलती मेरी थी, ये मान लिया है मैंने,
                      <br />
                      दोस्ती तेरी थी, उसे खोना नहीं चाहता मैं।
                    </p>
                    <motion.button
                      type="button"
                      onClick={() => setLevel('confession')}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="rounded-full bg-gradient-to-r from-[#c9a227] via-[#d4a853] to-[#e8c97a] px-10 py-3.5 text-base font-semibold text-[#0a1628] glow-gold hover:shadow-[0_0_40px_rgba(212,168,83,0.45)]"
                    >
                      Open My Heart
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {level === 'confession' && (
            <motion.section
              key="confession"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="flex w-full max-w-xl flex-col items-center gap-8"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d4a853]/90">
                Level 3 — The Confession
              </h2>
              <motion.article
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="w-full rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f2744]/90 to-[#0a1628]/95 p-8 shadow-[0_0_60px_rgba(0,0,0,0.35)] backdrop-blur-md md:p-10"
              >
                <p className="mb-2 text-left text-xs uppercase tracking-widest text-[#d4a853]/70">
                  For you
                </p>
                <div className="min-h-[120px] text-left text-lg leading-relaxed text-white/92 md:text-xl">
                  <TypingText
                    key="confession-letter"
                    text={
                      "I know I hurt you.\nAnd I regret it more than I can explain."
                    }
                    className="whitespace-pre-line"
                    speedMs={38}
                    onComplete={() => setConfessionTyped(true)}
                  />
                </div>
                <AnimatePresence>
                  {confessionTyped && (
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 border-t border-white/10 pt-8 text-left font-shayari text-2xl leading-relaxed text-[#e8c97a] md:text-3xl"
                    >
                      कभी-कभी अपने ही सबसे ज़्यादा दुख दे जाते हैं,
                      <br />
                      पर वही अपने दिल के सबसे करीब होते हैं।
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.article>
              {confessionTyped && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => setLevel('final')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-full bg-gradient-to-r from-[#c9a227] via-[#d4a853] to-[#e8c97a] px-10 py-3.5 text-base font-semibold text-[#0a1628] glow-gold hover:shadow-[0_0_40px_rgba(212,168,83,0.45)]"
                >
                  Unlock Final Message
                </motion.button>
              )}
            </motion.section>
          )}

          {level === 'final' && (
            <motion.section
              key="final"
              {...sectionVariants()}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center gap-10"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d4a853]/90">
                Final — The Apology
              </h2>
              <GlowingHeart className="scale-110" />
              <div className="space-y-4">
                <p className="text-2xl font-semibold text-white glow-text md:text-3xl">
                  I am truly sorry.
                </p>
                <p className="text-lg text-white/85 md:text-xl">
                  Our friendship means more to me than my ego ever will.
                </p>
              </div>
              <p className="max-w-lg font-shayari text-2xl leading-relaxed text-[#f0e6d2] md:text-3xl">
                अगर दोस्ती सच्ची हो तो माफ़ी भी मिल जाती है,
                <br />
                दिल साफ़ हो तो दूरी भी मिट जाती है।
              </p>
              <motion.button
                type="button"
                onClick={onForgive}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full bg-gradient-to-r from-[#c9a227] via-[#d4a853] to-[#e8c97a] px-10 py-3.5 text-base font-semibold text-[#0a1628] glow-gold hover:shadow-[0_0_48px_rgba(212,168,83,0.5)]"
              >
                Will You Forgive Me?
              </motion.button>
            </motion.section>
          )}

          {level === 'closing' && (
            <motion.section
              key="closing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex max-w-lg flex-col items-center gap-8"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="text-6xl"
                aria-hidden
              >
                💙
              </motion.div>
              <p className="text-2xl font-semibold leading-snug text-white md:text-3xl">
                No matter what happens…
              </p>
              <p className="text-xl text-[#e8c97a] md:text-2xl">
                You will always be my best friend.
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
