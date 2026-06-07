import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tag } from 'antd'
import { GithubOutlined, LinkOutlined, CloseOutlined, CalendarOutlined, ClockCircleOutlined, TeamOutlined, TagOutlined, UserOutlined, CheckCircleOutlined } from '@ant-design/icons'
import { useTheme } from '../hooks/useTheme'

const statusConfig = {
  completed:   { label: 'Completed',   color: '#10b981', bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.3)',  dot: 'bg-emerald-400' },
  'in-progress': { label: 'In Progress', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.3)',  dot: 'bg-amber-400'   },
  patent:      { label: 'Patent Filed', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.3)', dot: 'bg-violet-400'  },
  'open-source': { label: 'Open Source', color: '#38bdf8', bg: 'rgba(56,189,248,0.1)',  border: 'rgba(56,189,248,0.3)',  dot: 'bg-sky-400'     },
}

export default function ProjectModal({ project, onClose }) {
  const { dark } = useTheme()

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

  const panelBg     = dark ? 'rgba(10,15,30,0.95)' : 'rgba(255,255,255,0.98)'
  const panelBorder = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'
  const metaCellBg  = dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'
  const metaBorder  = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'
  const techTagBg   = dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'
  const techTagBdr  = dark ? 'rgba(255,255,255,0.1)'  : 'rgba(0,0,0,0.1)'
  const techTagClr  = dark ? '#cbd5e1' : '#374151'
  const closeBtnBg  = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'
  const closeBtnBdr = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'
  const ghBtnBg     = dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
  const ghBtnBdr    = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'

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
        <div
          className="absolute inset-0"
          style={{ background: dark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)', backdropFilter: 'blur(20px)' }}
        />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl"
          style={{
            background: panelBg,
            border: `1px solid ${panelBorder}`,
            backdropFilter: 'blur(24px)',
            boxShadow: dark
              ? '0 40px 120px rgba(0,0,0,0.7)'
              : '0 40px 120px rgba(0,0,0,0.2)',
            scrollbarWidth: 'none',
          }}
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
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: closeBtnBg,
              border: `1px solid ${closeBtnBdr}`,
              color: 'var(--muted)',
            }}
          >
            <CloseOutlined style={{ fontSize: 14 }} />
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
            <div
              className="absolute bottom-0 inset-x-0 h-24"
              style={{ background: `linear-gradient(to top, ${panelBg}, transparent)` }}
            />

            {/* Status & category badges */}
            <div className="absolute bottom-4 left-6 flex items-center gap-2 flex-wrap">
              <Tag
                style={{
                  background: s.bg,
                  borderColor: s.border,
                  color: s.color,
                  borderRadius: 100,
                  padding: '3px 12px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span className="inline-block rounded-full" style={{ width: 6, height: 6, background: s.color }} />
                {s.label}
              </Tag>
              {project.patent && (
                <Tag
                  style={{
                    background: 'rgba(245,158,11,0.1)',
                    borderColor: 'rgba(245,158,11,0.3)',
                    color: '#f59e0b',
                    borderRadius: 100,
                    padding: '3px 12px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                  }}
                >
                  🏆 Patent Filed
                </Tag>
              )}
              <Tag
                style={{
                  background: dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
                  borderColor: dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
                  color: 'var(--muted)',
                  borderRadius: 100,
                  padding: '3px 12px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <TagOutlined style={{ fontSize: 10 }} /> {project.category}
              </Tag>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-8 pb-8 pt-6">
            {/* Title */}
            <div className="flex items-start gap-3 mb-4">
              <span className="text-3xl">{project.icon}</span>
              <div>
                <p className="font-mono text-[10px] tracking-wider mb-1" style={{ color: 'var(--subtle)' }}>
                  PROJECT / {project.id}
                </p>
                <h2 className="font-display font-black text-xl sm:text-2xl leading-tight" style={{ color: 'var(--text)' }}>
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              {project.description}
            </p>

            {/* Meta grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { icon: <UserOutlined style={{ fontSize: 13 }} />,        label: 'Role',      value: project.role },
                { icon: <ClockCircleOutlined style={{ fontSize: 13 }} />, label: 'Duration',  value: project.duration },
                { icon: <TeamOutlined style={{ fontSize: 13 }} />,        label: 'Team',      value: project.teamSize },
                { icon: <CalendarOutlined style={{ fontSize: 13 }} />,    label: 'Completed', value: project.completedAt },
              ].map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl px-3 py-3"
                  style={{ background: metaCellBg, border: `1px solid ${metaBorder}` }}
                >
                  <div className="flex items-center gap-1.5 mb-1 text-[10px]" style={{ color: 'var(--muted)' }}>
                    {icon} <span className="font-mono uppercase tracking-wider">{label}</span>
                  </div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{value}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            {project.features?.length > 0 && (
              <div className="mb-6">
                <h3 className="font-mono text-[10px] uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>
                  Key Features
                </h3>
                <div className="grid sm:grid-cols-2 gap-2">
                  {project.features.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text)' }}>
                      <CheckCircleOutlined style={{ fontSize: 14, color: g0, marginTop: 2, flexShrink: 0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech stack */}
            <div className="mb-8">
              <h3 className="font-mono text-[10px] uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Tag
                    key={t}
                    style={{
                      background: techTagBg,
                      borderColor: techTagBdr,
                      color: techTagClr,
                      borderRadius: 8,
                      padding: '4px 12px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11,
                    }}
                  >
                    {t}
                  </Tag>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 group flex items-center justify-center gap-2 py-3 rounded-2xl font-mono text-sm transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: ghBtnBg,
                  border: `1px solid ${ghBtnBdr}`,
                  color: 'var(--text)',
                }}
              >
                <GithubOutlined style={{ fontSize: 15 }} />
                View on GitHub
              </a>

              {project.demo && project.demo !== '#' ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-mono text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${g0}, ${g1})`,
                    color: '#111',
                    boxShadow: `0 8px 32px ${g0}40`,
                  }}
                >
                  <LinkOutlined style={{ fontSize: 15 }} />
                  Live Demo
                </a>
              ) : (
                <div
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-mono text-xs border border-dashed cursor-not-allowed"
                  style={{ borderColor: 'var(--border)', color: 'var(--subtle)' }}
                >
                  <LinkOutlined style={{ fontSize: 13 }} />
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
