import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Tag, Row, Col, Tooltip } from 'antd'
import { useTheme } from '../hooks/useTheme'
import { skills } from '../data/portfolio'

const colorMap = {
  green:  { icon: 'rgba(16,185,129,0.12)',  text: '#10b981', tag: 'rgba(16,185,129,0.08)',  tagBorder: 'rgba(16,185,129,0.2)'  },
  blue:   { icon: 'rgba(56,189,248,0.12)',  text: '#38bdf8', tag: 'rgba(56,189,248,0.08)',  tagBorder: 'rgba(56,189,248,0.2)'  },
  purple: { icon: 'rgba(139,92,246,0.12)',  text: '#8b5cf6', tag: 'rgba(139,92,246,0.08)', tagBorder: 'rgba(139,92,246,0.2)' },
  pink:   { icon: 'rgba(244,63,94,0.12)',   text: '#f43f5e', tag: 'rgba(244,63,94,0.08)',  tagBorder: 'rgba(244,63,94,0.2)'  },
}

export function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const { dark } = useTheme()

  const cardBg = dark ? 'rgba(255,255,255,0.025)' : '#ffffff'
  const cardBorder = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)'
  const cardShadow = dark ? 'none' : '0 4px 20px rgba(0,0,0,0.06)'

  return (
    <section id="skills" className="py-20 sm:py-24 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">Tech Stack</div>
          <h2
            className="font-display font-black text-3xl sm:text-4xl xl:text-5xl tracking-tight mb-2"
            style={{ color: 'var(--text)' }}
          >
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
        <Row gutter={[20, 20]}>
          {skills.map((s, i) => {
            const c = colorMap[s.color]
            return (
              <Col xs={24} sm={12} key={s.category}>
                <motion.div
                  className="rounded-2xl p-7 h-full"
                  style={{
                    background: cardBg,
                    border: `1px solid ${cardBorder}`,
                    backdropFilter: 'blur(16px)',
                    boxShadow: cardShadow,
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  whileHover={{
                    y: -4,
                    boxShadow: dark
                      ? '0 8px 32px rgba(0,0,0,0.3)'
                      : '0 12px 40px rgba(0,0,0,0.1)',
                    borderColor: dark ? 'rgba(255,255,255,0.14)' : 'rgba(139,92,246,0.2)',
                  }}
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: c.icon }}
                    >
                      {s.icon}
                    </div>
                    <span
                      className="font-display font-bold text-lg"
                      style={{ color: 'var(--text)' }}
                    >
                      {s.category}
                    </span>
                  </div>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <Tooltip key={item} title={item} placement="top">
                        <Tag
                          style={{
                            background: c.tag,
                            borderColor: c.tagBorder,
                            color: c.text,
                            borderRadius: 8,
                            padding: '4px 10px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 11,
                            cursor: 'default',
                          }}
                        >
                          {item}
                        </Tag>
                      </Tooltip>
                    ))}
                  </div>
                </motion.div>
              </Col>
            )
          })}
        </Row>
      </div>
    </section>
  )
}
