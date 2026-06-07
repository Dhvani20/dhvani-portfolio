import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiMaximize2, FiCalendar, FiBriefcase } from 'react-icons/fi'

const statusConfig = {
  completed:     { label: 'Live',          color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30', dot: 'bg-emerald-400' },
  'in-progress': { label: 'In Progress',   color: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/30',   dot: 'bg-amber-400 animate-pulse' },
  patent:        { label: 'Patent Filed',  color: 'text-violet-400',  bg: 'bg-violet-400/10',  border: 'border-violet-400/30',  dot: 'bg-violet-400' },
  'open-source': { label: 'Open Source',   color: 'text-sky-400',     bg: 'bg-sky-400/10',     border: 'border-sky-400/30',     dot: 'bg-sky-400' },
}

export default function ProjectCard({ project, index, featured = false, onOpenModal }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const [g0, g1] = project.gradient
  const s = statusConfig[project.status] ?? statusConfig.completed

  /* 3-D tilt on mouse move */
  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    setTilt({ x: y * -12, y: x * 12 })
  }
  const resetTilt = () => { setTilt({ x: 0, y: 0 }); setHovered(false) }

  return (
    <motion.div
      ref={cardRef}
      className={`group relative flex flex-col rounded-2xl border border-white/[0.08] overflow-hidden cursor-pointer
        ${featured ? 'bg-white/[0.05]' : 'bg-white/[0.03]'}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px ${g0}25, inset 0 1px 0 ${g0}20`
          : '0 4px 20px rgba(0,0,0,0.2)',
        borderColor: hovered ? `${g0}35` : undefined,
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={resetTilt}
      onClick={() => onOpenModal(project)}
    >
      {/* Gradient glow border top */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${g0}90, ${g1}90, transparent)`,
          opacity: hovered ? 1 : 0.35,
        }}
      />

      {/* Screenshot with zoom */}
      <div className="relative overflow-hidden h-44 shrink-0">
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, ${g0}20, ${g1}12)` }}
        />
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out"
            style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {project.icon}
          </div>
        )}
        {/* Bottom gradient */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0a0f1e] to-transparent" />

        {/* Status badge */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono font-semibold border ${s.bg} ${s.border} ${s.color}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
            {s.label}
          </span>
          {project.patent && (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-semibold bg-amber-400/10 border border-amber-400/30 text-amber-400">
              🏆 Patent
            </span>
          )}
        </div>

        {/* Expand icon on hover */}
        <motion.div
          className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.2 }}
        >
          <FiMaximize2 size={12} />
        </motion.div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Project # + category */}
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[9px] text-slate-600 tracking-widest">
            PROJECT / {project.id}
          </span>
          <span className="font-mono text-[9px] text-slate-600 truncate max-w-[120px]">
            {project.category}
          </span>
        </div>

        {/* Icon + Title */}
        <div className="flex items-start gap-2.5 mb-2.5">
          <div
            className="w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-xl"
            style={{
              background: `linear-gradient(135deg, ${g0}22, ${g1}22)`,
              border: `1px solid ${g0}30`,
            }}
          >
            {project.icon}
          </div>
          <h3 className="font-display font-bold text-sm leading-tight text-white mt-1">
            {project.title}
          </h3>
        </div>

        {/* Short description */}
        <p className="text-slate-400 text-xs leading-relaxed flex-1 mb-3 line-clamp-2">
          {project.shortDescription || project.description}
        </p>

        {/* Role + Date mini-meta */}
        <div className="flex items-center gap-3 mb-3 text-[10px] text-slate-600 font-mono">
          <span className="flex items-center gap-1">
            <FiBriefcase size={9} /> {project.role}
          </span>
          <span className="flex items-center gap-1">
            <FiCalendar size={9} /> {project.completedAt}
          </span>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-500"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-600">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto" onClick={(e) => e.stopPropagation()}>
          {/* GitHub */}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 group/gh flex items-center justify-center gap-1.5 py-2 rounded-xl font-mono text-[11px]
                       bg-white/[0.04] border border-white/[0.1] text-slate-400
                       hover:text-white hover:border-white/20 transition-all duration-300"
            title="View on GitHub"
          >
            <FiGithub size={12} className="group-hover/gh:rotate-12 transition-transform duration-300" />
            GitHub
          </a>

          {/* Live Demo */}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-mono text-[11px] font-semibold
                         text-gray-900 transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${g0}, ${g1})`,
                boxShadow: hovered ? `0 6px 20px ${g0}40` : 'none',
              }}
            >
              <FiExternalLink size={12} />
              Live Demo
            </a>
          ) : (
            <div
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl font-mono text-[10px]
                         border border-dashed border-white/[0.08] text-slate-700 cursor-default"
            >
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
