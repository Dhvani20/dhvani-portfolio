import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experience } from '../data/portfolio'

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="experience" className="py-24 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">Experience</div>
          <h2 className="font-display font-black text-4xl xl:text-5xl tracking-tight mb-12">
            Work{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}
            >
              History
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-6">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, #8b5cf6, #6d28d9, transparent)' }}
          />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              className="relative mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-9 top-8 w-2.5 h-2.5 rounded-full"
                style={{
                  background: '#8b5cf6',
                  boxShadow: '0 0 0 4px rgba(139,92,246,0.15)',
                }}
              />

              {/* Card */}
              <div
                className="rounded-2xl p-8 transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <div className="flex flex-wrap justify-between gap-4 mb-3">
                  <h3 className="font-display font-bold text-xl text-white">{exp.title}</h3>
                  <span
                    className="font-mono text-xs rounded-full px-3 py-1.5 self-start"
                    style={{
                      color: '#8b5cf6',
                      background: 'rgba(139,92,246,0.1)',
                      border: '1px solid rgba(139,92,246,0.25)',
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p className="font-semibold mb-3" style={{ color: '#38bdf8' }}>
                  {exp.company}
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded-lg"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.09)',
                        color: '#a1a1aa',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
