/**
 * SceneBackground — Premium animated mesh gradient background.
 * Replaces the Three.js star-field/floating-polyhedra with a CSS-only
 * animated gradient that feels professional, modern, and performant.
 * All imports, exports, and the component signature are preserved.
 */
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function SceneBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base background */}
      <div className="absolute inset-0" style={{ background: '#0c0c0e' }} />

      {/* Animated gradient orbs — replaces Three.js canvas */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 900,
          height: 900,
          top: '-20%',
          left: '-15%',
          background: 'radial-gradient(circle, rgba(109,40,217,0.12) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)',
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
          background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, rgba(251,191,36,0.04) 40%, transparent 70%)',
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
          background: 'radial-gradient(circle, rgba(244,63,94,0.06) 0%, transparent 70%)',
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
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Top vignette */}
      <div
        className="absolute inset-x-0 top-0 h-48"
        style={{ background: 'linear-gradient(to bottom, #0c0c0e, transparent)' }}
      />
      {/* Bottom vignette */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{ background: 'linear-gradient(to top, #0c0c0e, transparent)' }}
      />
    </div>
  )
}
