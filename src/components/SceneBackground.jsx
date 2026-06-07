/**
 * SceneBackground — Theme-aware animated mesh gradient background.
 * Uses CSS variables so it adapts automatically to light / dark mode.
 * All imports, exports, and the component signature are preserved.
 */
import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

export default function SceneBackground() {
  const { dark } = useTheme()

  // Orb intensities — stronger in dark, subtle in light
  const orb1 = dark
    ? 'radial-gradient(circle, rgba(109,40,217,0.12) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)'
    : 'radial-gradient(circle, rgba(109,40,217,0.07) 0%, rgba(139,92,246,0.04) 40%, transparent 70%)'

  const orb2 = dark
    ? 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, rgba(251,191,36,0.04) 40%, transparent 70%)'
    : 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, rgba(251,191,36,0.03) 40%, transparent 70%)'

  const orb3 = dark
    ? 'radial-gradient(circle, rgba(244,63,94,0.06) 0%, transparent 70%)'
    : 'radial-gradient(circle, rgba(244,63,94,0.04) 0%, transparent 70%)'

  const gridLine = dark
    ? 'rgba(255,255,255,0.015)'
    : 'rgba(0,0,0,0.04)'

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base background — uses CSS variable, not hardcoded colour */}
      <div className="absolute inset-0" style={{ background: 'var(--bg)', transition: 'background 0.3s ease' }} />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 900,
          height: 900,
          top: '-20%',
          left: '-15%',
          background: orb1,
          filter: 'blur(60px)',
        }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          bottom: '-10%',
          right: '-10%',
          background: orb2,
          filter: 'blur(80px)',
        }}
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      <motion.div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          top: '40%',
          right: '20%',
          background: orb3,
          filter: 'blur(70px)',
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${gridLine} 1px, transparent 1px),
            linear-gradient(90deg, ${gridLine} 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Top vignette */}
      <div
        className="absolute inset-x-0 top-0 h-48"
        style={{ background: `linear-gradient(to bottom, var(--bg), transparent)` }}
      />
      {/* Bottom vignette */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{ background: `linear-gradient(to top, var(--bg), transparent)` }}
      />
    </div>
  )
}
