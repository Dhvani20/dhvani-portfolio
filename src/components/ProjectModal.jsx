import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiGithub, FiExternalLink, FiCalendar, FiClock, FiUsers, FiTag, FiBriefcase, FiCheckCircle } from 'react-icons/fi'

const statusConfig = {
  completed:   { label: 'Completed',   color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30', dot: 'bg-emerald-400' },
  'in-progress': { label: 'In Progress', color: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/30',   dot: 'bg-amber-400 animate-pulse' },
  patent:      { label: 'Patent Filed', color: 'text-violet-400', bg: 'bg-violet-400/10', border: 'border-violet-400/30', dot: 'bg-violet-400' },
  'open-source': { label: 'Open Source', color: 'text-sky-400',     bg: 'bg-sky-400/10',     border: 'border-sky-400/30',     dot: 'bg-sky-400' },
}

export default function ProjectModal({ project, onClose }) {
  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const s = statusConfig[project.status] ?? statusConfig.completed
  const [g0, g1] = project.gradient

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Blur overlay */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0a0f1e]/95 backdrop-blur-2xl shadow-[0_40px_120px_rgba(0,0,0,0.7)] scrollbar-none"
          style={{ scrollbarWidth: 'none' }}
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Gradient glow top */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${g0}80, ${g1}80, transparent)` }}
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.12] transition-all"
          >
            <FiX size={16} />
          </button>

          {/* Screenshot hero */}
          <div className="relative h-52 sm:h-72 overflow-hidden rounded-t-3xl">
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(135deg, ${g0}18, ${g1}18)` }}
            />
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top opacity-90"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-8xl">
                {project.icon}
              </div>
            )}
            {/* Gradient fade bottom */}
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0a0f1e]/95 to-transparent" />

            {/* Status & category badges over image */}
            <div className="absolute bottom-4 left-6 flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold border ${s.bg} ${s.border} ${s.color}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                {s.label}
              </span>
              {project.patent && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-amber-400/10 border border-amber-400/30 text-amber-400">
                  🏆 Patent Filed
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono bg-white/[0.06] border border-white/[0.12] text-slate-400">
                <FiTag size={10} /> {project.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-8 pb-8 pt-6">
            {/* Title */}
            <div className="flex items-start gap-3 mb-4">
              <span className="text-3xl">{project.icon}</span>
              <div>
                <p className="font-mono text-[10px] text-slate-600 tracking-wider mb-1">PROJECT / {project.id}</p>
                <h2 className="font-display font-black text-xl sm:text-2xl leading-tight text-white">
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Meta grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { icon: <FiBriefcase size={13} />, label: 'Role',      value: project.role },
                { icon: <FiClock size={13} />,     label: 'Duration',  value: project.duration },
                { icon: <FiUsers size={13} />,     label: 'Team',      value: project.teamSize },
                { icon: <FiCalendar size={13} />,  label: 'Completed', value: project.completedAt },
              ].map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="bg-white/[0.03] border border-white/[0.07] rounded-xl px-3 py-3"
                >
                  <div className="flex items-center gap-1.5 text-slate-500 mb-1 text-[10px]">
                    {icon} <span className="font-mono uppercase tracking-wider">{label}</span>
                  </div>
                  <p className="text-white text-xs font-semibold">{value}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            {project.features?.length > 0 && (
              <div className="mb-6">
                <h3 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-3">Key Features</h3>
                <div className="grid sm:grid-cols-2 gap-2">
                  {project.features.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm text-slate-300">
                      <FiCheckCircle size={14} className="mt-0.5 shrink-0" style={{ color: g0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech stack */}
            <div className="mb-8">
              <h3 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-slate-300"
                    style={{ borderColor: `${g0}30` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 group flex items-center justify-center gap-2 py-3 rounded-2xl font-mono text-sm bg-white/[0.05] border border-white/[0.12] text-slate-300 hover:text-white hover:bg-white/[0.1] hover:border-white/25 transition-all duration-300"
              >
                <FiGithub size={15} className="group-hover:rotate-12 transition-transform duration-300" />
                View on GitHub
              </a>

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-mono text-sm font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${g0}, ${g1})`,
                    boxShadow: `0 8px 32px ${g0}40`,
                  }}
                >
                  <FiExternalLink size={15} />
                  Live Demo
                </a>
              ) : (
                <div className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-mono text-xs border border-dashed border-white/[0.1] text-slate-600 cursor-not-allowed">
                  <FiExternalLink size={13} />
                  Live Demo Coming Soon
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
