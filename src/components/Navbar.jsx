import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { useTheme } from '../hooks/useTheme'

const links = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Navbar() {
  const { scrolled } = useScrollProgress()
  const { dark, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled
            ? 'border-b'
            : ''
        }`}
        style={scrolled ? {
          background: 'rgba(12,12,14,0.85)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderColor: 'rgba(255,255,255,0.07)',
        } : {}}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">

          {/* Wordmark */}
          <Link
            to="hero"
            smooth
            spy
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-display font-black text-sm"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
            >
              DD
            </div>
            <span className="font-display font-bold text-[15px] text-white/80 group-hover:text-white transition-colors duration-200">
              Dhvani Desai
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l}>
                <Link
                  to={l}
                  smooth
                  spy
                  className="relative font-mono text-[11px] text-zinc-500 uppercase tracking-wider cursor-pointer px-4 py-2 rounded-lg transition-colors duration-200 hover:text-white"
                  activeClass="text-white"
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {/* Dark mode toggle — full logic preserved */}
            <button
              onClick={toggle}
              className="w-9 h-9 rounded-full flex items-center justify-center text-base transition-all duration-200 hover:scale-110"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
              aria-label="Toggle theme"
            >
              {dark ? '🌙' : '☀️'}
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
            >
              <span className={`block w-5 h-0.5 bg-zinc-300 rounded transition-transform duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-zinc-300 rounded transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-zinc-300 rounded transition-transform duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu — all logic preserved */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-10"
            style={{ background: 'rgba(12,12,14,0.98)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0, clipPath: 'circle(0% at 95% 3%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 95% 3%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 95% 3%)' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={l}
                  smooth
                  spy
                  onClick={() => setOpen(false)}
                  className="font-display font-bold text-4xl text-zinc-200 cursor-pointer capitalize hover:text-violet-400 transition-colors"
                >
                  {l}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
