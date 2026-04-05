import { motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'

type Props = {
  text: string
  selected: boolean
  onSelect: () => void
  index: number
}

export function MemoryCard({ text, selected, onSelect, index }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ rx: py * -14, ry: px * 14 })
  }, [])

  const onLeave = useCallback(() => setTilt({ rx: 0, ry: 0 }), [])

  return (
    <div className="[perspective:1200px]">
      <motion.button
        ref={ref}
        type="button"
        disabled={selected}
        onClick={onSelect}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: 36 }}
        animate={{
          opacity: 1,
          y: 0,
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          scale: selected ? 0.96 : 1,
        }}
        transition={{ delay: index * 0.15, type: 'spring', stiffness: 80, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative min-h-[120px] w-full max-w-[280px] rounded-2xl border px-6 py-5 text-left text-base leading-relaxed transition-shadow md:min-h-[140px] md:max-w-[300px] ${
        selected
          ? 'border-[#d4a853]/70 bg-[#d4a853]/15 shadow-[0_0_40px_rgba(212,168,83,0.25)]'
          : 'border-white/20 bg-[#0f2744]/60 hover:border-[#d4a853]/45 hover:shadow-[0_0_32px_rgba(212,168,83,0.18)]'
      } backdrop-blur-md`}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden
      />
      <span className="relative z-10 text-white/95">{text}</span>
      {selected && (
        <motion.span
          className="absolute right-3 top-3 text-xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          aria-hidden
        >
          ✓
        </motion.span>
      )}
      </motion.button>
    </div>
  )
}
