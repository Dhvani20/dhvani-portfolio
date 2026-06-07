// Skills.jsx
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills } from '../data/portfolio'

const colorMap = {
  green:  { icon: 'rgba(16,185,129,0.12)',  text: '#10b981', tag: 'rgba(16,185,129,0.08)',  tagBorder: 'rgba(16,185,129,0.2)'  },
  blue:   { icon: 'rgba(56,189,248,0.12)',  text: '#38bdf8', tag: 'rgba(56,189,248,0.08)',  tagBorder: 'rgba(56,189,248,0.2)'  },
  purple: { icon: 'rgba(139,92,246,0.12)',  text: '#8b5cf6', tag: 'rgba(139,92,246,0.08)', tagBorder: 'rgba(139,92,246,0.2)' },
  pink:   { icon: 'rgba(244,63,94,0.12)',   text: '#f43f5e', tag: 'rgba(244,63,94,0.08)',  tagBorder: 'rgba(244,63,94,0.2)'  },
}

export function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" className="py-24 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">Tech Stack</div>
          <h2 className="font-display font-black text-4xl xl:text-5xl tracking-tight mb-2">
            Skills &amp;{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}
            >
              Technologies
            </span>
          </h2>
          <p className="mb-12 text-[15px]" style={{ color: 'var(--muted)' }}>
            A curated toolkit built through projects, internships, and continuous learning.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {skills.map((s, i) => {
            const c = colorMap[s.color]
            return (
              <motion.div
                key={s.category}
                className="rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(16px)',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ borderColor: 'rgba(255,255,255,0.14)' }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: c.icon }}
                  >
                    {s.icon}
                  </div>
                  <span className="font-display font-bold text-lg text-white">{s.category}</span>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 font-mono text-xs rounded-lg transition-all duration-200 cursor-default"
                      style={{
                        background: c.tag,
                        border: `1px solid ${c.tagBorder}`,
                        color: c.text,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
