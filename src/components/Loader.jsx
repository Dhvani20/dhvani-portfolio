import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => {
        if (p >= 100) { clearInterval(id); return 100 }
        return p + 2
      })
    }, 30)
    const timer = setTimeout(() => setVisible(false), 2000)
    return () => { clearInterval(id); clearTimeout(timer) }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6"
          style={{ background: '#0c0c0e' }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          {/* Monogram */}
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-black text-2xl text-white"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            DD
          </motion.div>

          {/* Progress bar */}
          <div
            className="w-48 h-0.5 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #8b5cf6, #f59e0b)' }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>

          <p className="font-mono text-xs tracking-[3px] uppercase" style={{ color: 'var(--muted)' }}>
            Initializing Portfolio
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
