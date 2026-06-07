import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Row, Col, Segmented, Empty, Statistic } from 'antd'
import { StarFilled, AppstoreOutlined } from '@ant-design/icons'
import { useTheme } from '../hooks/useTheme'
import { projects } from '../data/portfolio'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

const featuredProjects = projects.filter((p) => p.featured)
const allProjects      = projects

export default function Projects() {
  const [ref, inView]         = useInView({ threshold: 0.05, triggerOnce: true })
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter]       = useState('all')
  const { dark } = useTheme()

  const categories = ['all', ...new Set(projects.map((p) => p.category).filter(Boolean))]
  const filtered   =
    activeFilter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter)

  const segmentedOptions = categories.map((cat) => ({
    label: cat === 'all' ? 'All' : cat,
    value: cat,
  }))

  const statCellBg     = dark ? 'rgba(255,255,255,0.03)'  : 'rgba(0,0,0,0.03)'
  const statCellBorder = dark ? 'rgba(255,255,255,0.07)'  : 'rgba(0,0,0,0.07)'

  return (
    <>
      <section id="projects" className="py-20 sm:py-24 relative z-10" ref={ref}>
        {/* Ambient glows */}
        <div className="pointer-events-none absolute top-1/4 left-0 w-80 h-80 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)' }} />
        <div className="pointer-events-none absolute bottom-1/4 right-0 w-72 h-72 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.05), transparent 70%)' }} />

        <div className="max-w-6xl mx-auto px-6 sm:px-8">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <div className="section-tag">Portfolio</div>
            <h2
              className="font-display font-black text-3xl sm:text-4xl xl:text-5xl tracking-tight mb-2"
              style={{ color: 'var(--text)' }}
            >
              Featured{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}>
                Projects
              </span>
            </h2>
            <p className="max-w-lg" style={{ color: 'var(--muted)' }}>
              A showcase of work that reflects my passion for building impactful,
              well-engineered applications at the intersection of software &amp; AI.
            </p>
          </motion.div>

          {/* Featured strip */}
          {featuredProjects.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-5">
                <StarFilled style={{ color: '#f59e0b', fontSize: 13 }} />
                <span className="font-mono text-[11px] tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
                  Featured
                </span>
                <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
              </div>
              <Row gutter={[20, 20]}>
                {featuredProjects.map((p, i) => (
                  <Col xs={24} sm={12} lg={8} key={p.id}>
                    <ProjectCard project={p} index={i} featured onOpenModal={setSelectedProject} />
                  </Col>
                ))}
              </Row>
            </motion.div>
          )}

          {/* All Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-5 mt-14">
              <AppstoreOutlined style={{ color: 'var(--subtle)', fontSize: 13 }} />
              <span className="font-mono text-[11px] tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
                All Projects
              </span>
              <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
            </div>

            {/* Category filter */}
            <div className="mb-7 overflow-x-auto pb-2">
              <Segmented
                options={segmentedOptions}
                value={activeFilter}
                onChange={setActiveFilter}
                style={{ maxWidth: '100%' }}
              />
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
              <Row gutter={[20, 20]}>
                {filtered.map((p, i) => (
                  <Col xs={24} sm={12} lg={6} key={p.id}>
                    <ProjectCard project={p} index={i} onOpenModal={setSelectedProject} />
                  </Col>
                ))}
              </Row>
            ) : (
              <Empty
                description={
                  <span style={{ color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                    No projects in this category yet
                  </span>
                }
                style={{ margin: '40px 0' }}
              />
            )}
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14"
          >
            <Row gutter={[16, 16]}>
              {[
                { value: `${projects.length}+`, label: 'Projects Built' },
                { value: '1',                   label: 'Patent Filed' },
                { value: '4+',                  label: 'Tech Stacks' },
                { value: '100%',                label: 'Open to Collaborate' },
              ].map(({ value, label }) => (
                <Col xs={12} sm={6} key={label}>
                  <div
                    className="rounded-2xl px-5 py-4 text-center"
                    style={{ background: statCellBg, border: `1px solid ${statCellBorder}` }}
                  >
                    <Statistic
                      value={value}
                      title={label}
                      valueStyle={{
                        backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 900,
                        fontSize: 24,
                      }}
                      style={{ textAlign: 'center' }}
                    />
                  </div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  )
}
