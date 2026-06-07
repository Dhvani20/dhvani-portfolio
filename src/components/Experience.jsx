import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Timeline, Tag } from 'antd'
import { CodeOutlined } from '@ant-design/icons'
import { useTheme } from '../hooks/useTheme'
import { experience } from '../data/portfolio'

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const { dark } = useTheme()

  const cardBg     = dark ? 'rgba(255,255,255,0.025)' : '#ffffff'
  const cardBorder = dark ? 'rgba(255,255,255,0.08)'  : 'rgba(0,0,0,0.08)'
  const cardShadow = dark ? 'none'                    : '0 4px 20px rgba(0,0,0,0.06)'

  const timelineItems = experience.map((exp, i) => ({
    dot: (
      <div
        className="w-3 h-3 rounded-full mt-1"
        style={{ background: '#8b5cf6', boxShadow: '0 0 0 4px rgba(139,92,246,0.15)' }}
      />
    ),
    children: (
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: i * 0.15 }}
      >
        <div
          className="rounded-2xl p-6 sm:p-8 mb-4 transition-all duration-300 hover:-translate-y-0.5"
          style={{
            background: cardBg,
            border: `1px solid ${cardBorder}`,
            backdropFilter: 'blur(16px)',
            boxShadow: cardShadow,
          }}
        >
          {/* Header row */}
          <div className="flex flex-wrap justify-between gap-3 mb-3">
            <h3
              className="font-display font-bold text-lg sm:text-xl"
              style={{ color: 'var(--text)' }}
            >
              {exp.title}
            </h3>
            <Tag
              style={{
                color: '#8b5cf6',
                background: 'rgba(139,92,246,0.1)',
                borderColor: 'rgba(139,92,246,0.25)',
                borderRadius: 100,
                padding: '2px 12px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                alignSelf: 'flex-start',
                whiteSpace: 'nowrap',
              }}
            >
              {exp.period}
            </Tag>
          </div>

          <p className="font-semibold mb-3 flex items-center gap-2" style={{ color: '#8b5cf6' }}>
            <CodeOutlined style={{ fontSize: 13 }} />
            {exp.company}
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
            {exp.description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {exp.skills.map((skill) => (
              <Tag
                key={skill}
                style={{
                  background: 'var(--badge-bg)',
                  borderColor: 'var(--badge-border)',
                  color: 'var(--badge-text)',
                  borderRadius: 8,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                }}
              >
                {skill}
              </Tag>
            ))}
          </div>
        </div>
      </motion.div>
    ),
  }))

  return (
    <section id="experience" className="py-20 sm:py-24 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">Experience</div>
          <h2
            className="font-display font-black text-3xl sm:text-4xl xl:text-5xl tracking-tight mb-12"
            style={{ color: 'var(--text)' }}
          >
            Work{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}
            >
              History
            </span>
          </h2>
        </motion.div>

        {/* AntD Timeline */}
        <Timeline items={timelineItems} style={{ paddingLeft: 8 }} />
      </div>
    </section>
  )
}
