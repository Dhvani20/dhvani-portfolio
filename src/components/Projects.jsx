import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiStar, FiGrid } from 'react-icons/fi'
import { projects } from '../data/portfolio'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

const featuredProjects = projects.filter((p) => p.featured)
const allProjects      = projects

export default function Projects() {
  const [ref, inView]         = useInView({ threshold: 0.05, triggerOnce: true })
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter]       = useState('all')

  const categories = ['all', ...new Set(projects.map((p) => p.category))]
  const filtered   =
    activeFilter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter)

  return (
    <>
      <section id="projects" className="py-24 relative z-10" ref={ref}>
        {/* Ambient glows */}
        <div className="pointer-events-none absolute top-1/4 left-0 w-80 h-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)' }} />
        <div className="pointer-events-none absolute bottom-1/4 right-0 w-72 h-72 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.05), transparent 70%)' }} />

        <div className="max-w-6xl mx-auto px-8">

          {/* ── Section header ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="section-tag">Portfolio</div>
            <h2 className="font-display font-black text-4xl xl:text-5xl tracking-tight mb-2">
              Featured{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}>
                Projects
              </span>
            </h2>
            <p className="text-slate-400 max-w-lg">
              A showcase of work that reflects my passion for building impactful,
              well-engineered applications at the intersection of software & AI.
            </p>
          </motion.div>

          {/* ── Featured strip ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <FiStar size={13} className="text-amber-400" />
              <span className="font-mono text-[11px] text-slate-500 tracking-widest uppercase">
                Featured
              </span>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {featuredProjects.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  featured
                  onOpenModal={setSelectedProject}
                />
              ))}
            </div>
          </motion.div>

          {/* ── All Projects ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Divider + label */}
            <div className="flex items-center gap-2 mb-5 mt-14">
              <FiGrid size={13} className="text-slate-500" />
              <span className="font-mono text-[11px] text-slate-500 tracking-widest uppercase">
                All Projects
              </span>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2 mb-7">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`font-mono text-[10px] px-3.5 py-1.5 rounded-full border transition-all duration-250
                    ${activeFilter === cat
                      ? 'bg-white/[0.1] border-white/25 text-white'
                      : 'bg-white/[0.03] border-white/[0.08] text-slate-500 hover:text-slate-300 hover:border-white/15'
                    }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>

            {/* Project grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  onOpenModal={setSelectedProject}
                />
              ))}
            </div>
          </motion.div>

          {/* ── Stats bar ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { value: `${projects.length}+`, label: 'Projects Built' },
              { value: '1',                   label: 'Patent Filed' },
              { value: '4+',                  label: 'Tech Stacks' },
              { value: '100%',                label: 'Open to Collaborate' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-4 text-center"
              >
                <p className="font-display font-black text-2xl bg-clip-text text-transparent mb-1" style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}>
                  {value}
                </p>
                <p className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Project Detail Modal ── */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  )
}
