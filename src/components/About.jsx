import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Tag, Row, Col, Card, Statistic } from 'antd'
import { useTheme } from '../hooks/useTheme'

const tags = [
  { label: 'Full Stack Dev',  color: '#10b981', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)' },
  { label: 'Python Expert',   color: '#38bdf8', bg: 'rgba(56,189,248,0.08)',  border: 'rgba(56,189,248,0.2)' },
  { label: 'AI / NLP',        color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)' },
  { label: 'Cloud (Azure)',   color: '#f59e0b', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.2)' },
  { label: 'Open Source',     color: '#10b981', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)' },
]

const stats = [
  { num: '5+', label: 'Projects' },
  { num: '1',  label: 'Patent Project' },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })
  const { dark } = useTheme()

  const cardBg = dark ? 'rgba(255,255,255,0.025)' : '#ffffff'
  const cardBorder = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
  const cardShadow = dark ? 'none' : '0 8px 32px rgba(0,0,0,0.08)'
  const statCellBg = dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'
  const statCellBorder = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'

  return (
    <section id="about" className="py-24 sm:py-28 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <Row gutter={[64, 48]} align="middle">

          {/* ── Identity card ── */}
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div
                className="relative rounded-3xl p-10 overflow-hidden"
                style={{
                  background: cardBg,
                  border: `1px solid ${cardBorder}`,
                  backdropFilter: 'blur(20px)',
                  boxShadow: cardShadow,
                }}
              >
                {/* Top glow line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)' }}
                />
                <div
                  className="absolute -top-20 -right-20 w-48 h-48 rounded-full pointer-events-none"
                  style={{
                    background: dark
                      ? 'radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)'
                      : 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)',
                    filter: 'blur(30px)',
                  }}
                />

                {/* Monogram */}
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-black text-3xl text-white mb-6"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
                >
                  DD
                </div>

                <p className="font-display font-bold text-xl mb-1" style={{ color: 'var(--text)' }}>
                  Dhvani Desai
                </p>
                <p className="font-mono text-xs mb-8" style={{ color: '#8b5cf6' }}>
                  Full Stack Developer · Python · AI/NLP
                </p>

                {/* Stats grid */}
                <Row gutter={12}>
                  {stats.map((s) => (
                    <Col xs={12} key={s.label}>
                      <div
                        className="rounded-2xl p-4 text-center"
                        style={{ background: statCellBg, border: `1px solid ${statCellBorder}` }}
                      >
                        <Statistic
                          value={s.num}
                          title={s.label}
                          valueStyle={{
                            backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #f59e0b)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontFamily: "'Syne', sans-serif",
                            fontWeight: 900,
                            fontSize: 26,
                          }}
                          style={{ textAlign: 'center' }}
                        />
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </motion.div>
          </Col>

          {/* ── Text ── */}
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="section-tag">About Me</div>
              <h2
                className="font-display font-black text-3xl sm:text-4xl xl:text-5xl tracking-tight leading-tight mb-6"
                style={{ color: 'var(--text)' }}
              >
                Turning ideas into
                <br />
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #f59e0b)' }}
                >
                  digital reality
                </span>
              </h2>

              <div className="space-y-4 text-[15px] leading-relaxed mb-7" style={{ color: 'var(--muted)' }}>
                <p>
                  I'm Dhvani Desai, a passionate Full Stack Developer and AI enthusiast
                  currently pursuing my MSc in Computer Science &amp; IT at Jain University.
                  I love building elegant, functional applications that solve real-world problems.
                </p>
                <p>
                  My journey spans full-stack web development with React.js and Flask, backend
                  engineering with Python, and applied AI/NLP research — including a patented
                  Plant Disease Detection system. I thrive at the intersection of software
                  engineering and artificial intelligence.
                </p>
                <p>
                  Currently exploring cloud technologies on Azure and sharpening my skills in
                  machine learning and natural language processing to build smarter, more impactful systems.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <Tag
                    key={t.label}
                    style={{
                      color: t.color,
                      background: t.bg,
                      borderColor: t.border,
                      borderRadius: 100,
                      padding: '4px 14px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11,
                    }}
                  >
                    {t.label}
                  </Tag>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>
      </div>
    </section>
  )
}
