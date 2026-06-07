import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import { personal } from '../data/portfolio'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.23, 1, 0.32, 1] },
})

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-8 w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Left — editorial typography */}
        <div>
          {/* Available badge */}
          <motion.div {...fadeUp(0.2)}>
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono mb-8"
              style={{
                background: 'rgba(16,185,129,0.08)',
                border: '1px solid rgba(16,185,129,0.2)',
                color: '#10b981',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for Opportunities
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            className="font-display font-black leading-[1.06] tracking-tight text-5xl xl:text-6xl mb-5"
            {...fadeUp(0.35)}
          >
            Building the
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 55%, #f59e0b 100%)' }}
            >
              Future with
            </span>
            <br />
            Code &amp; AI
          </motion.h1>

          {/* Typewriter role */}
          <motion.div className="mb-7" {...fadeUp(0.5)}>
            <div className="font-mono text-sm flex items-center gap-1.5 mb-3" style={{ color: 'var(--muted)' }}>
              <span style={{ color: 'var(--violet)', opacity: 0.7 }}>//</span>
              <TypeAnimation
                sequence={[
                  'Full Stack Developer', 2000,
                  'Python Developer', 2000,
                  'AI & NLP Enthusiast', 2000,
                  'Problem Solver', 2000,
                ]}
                repeat={Infinity}
                cursor
                style={{ display: 'inline-block' }}
              />
            </div>
            <p className="text-[15px] leading-relaxed max-w-md" style={{ color: 'var(--muted)' }}>
              Passionate about crafting full-stack solutions and exploring the frontiers
              of AI &amp; Natural Language Processing.
            </p>
          </motion.div>

          {/* CTA buttons — all hrefs/logic preserved */}
          <motion.div className="flex flex-wrap gap-3" {...fadeUp(0.65)}>
            <Link to="projects" smooth>
              <button className="btn-primary">
                View Projects <span aria-hidden>→</span>
              </button>
            </Link>
            <Link to="contact" smooth>
              <button className="btn-outline">Contact Me</button>
            </Link>
            <a
              href="/resume.pdf"
              download="Dhvani_Desai_Resume.pdf"
              className="btn-outline"
            >
              <span aria-hidden>↓</span> Resume
            </a>
          </motion.div>

          {/* Quick stats row */}
          <motion.div
            className="flex flex-wrap gap-6 mt-10 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
            {...fadeUp(0.8)}
          >
            {[
              { value: '5+', label: 'Projects' },
              { value: '1',  label: 'Patent Filed' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display font-black text-xl text-white">{value}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--muted)' }}>
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — identity card */}
        <motion.div
          className="hidden md:flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="relative w-[340px]">
            {/* Main card */}
            <motion.div
              className="relative rounded-3xl p-8 overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.09)',
                backdropFilter: 'blur(24px)',
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Card glow */}
              <div
                className="absolute top-0 left-0 w-full h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)' }}
              />
              <div
                className="absolute -top-32 -right-32 w-64 h-64 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)', filter: 'blur(30px)' }}
              />

              {/* Avatar monogram */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-black text-3xl text-white mb-6"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
              >
                DD
              </div>

              <p className="font-display font-bold text-xl text-white mb-1">{personal.name}</p>
              <p className="font-mono text-xs mb-6" style={{ color: 'var(--violet)', opacity: 0.85 }}>
                Full Stack Dev · Python · AI/NLP
              </p>

              {/* Tech chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Python', 'Flask', 'TensorFlow', 'NLP', 'Azure'].map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] px-2.5 py-1 rounded-md"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.09)',
                      color: '#a1a1aa',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Location */}
              <div className="flex items-center gap-2">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#10b981' }}
                />
                <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                  {personal.location}
                </span>
              </div>
            </motion.div>

            {/* Floating accent cards */}
            <motion.div
              className="absolute -top-4 -right-4 px-3 py-2 rounded-xl font-mono text-[10px]"
              style={{
                background: 'rgba(139,92,246,0.12)',
                border: '1px solid rgba(139,92,246,0.25)',
                color: '#c4b5fd',
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              🏆 Patent Filed
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl font-mono text-[10px]"
              style={{
                background: 'rgba(245,158,11,0.1)',
                border: '1px solid rgba(245,158,11,0.2)',
                color: '#fcd34d',
              }}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              ⚡ Open to Work
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — preserved exactly */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <div className="w-6 h-9 rounded-full relative" style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
          <motion.div
            className="w-1 h-1 rounded-full absolute left-1/2 -translate-x-1/2"
            style={{ background: 'var(--violet)' }}
            animate={{ top: ['25%', '65%', '25%'], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
        <span className="font-mono text-[9px] tracking-[3px] uppercase" style={{ color: 'var(--subtle)' }}>Scroll</span>
      </motion.div>
    </section>
  )
}
