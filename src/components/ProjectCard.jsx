import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Tag, Button, Tooltip } from 'antd'
import { GithubOutlined, LinkOutlined, ExpandOutlined, CalendarOutlined, UserOutlined } from '@ant-design/icons'
import { useTheme } from '../hooks/useTheme'

const statusConfig = {
  completed:     { label: 'Live',          color: '#10b981', bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.3)',  dot: '#10b981'  },
  'in-progress': { label: 'In Progress',   color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.3)',  dot: '#f59e0b'  },
  patent:        { label: 'Patent Filed',  color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.3)', dot: '#a78bfa'  },
  'open-source': { label: 'Open Source',   color: '#38bdf8', bg: 'rgba(56,189,248,0.1)',  border: 'rgba(56,189,248,0.3)',  dot: '#38bdf8'  },
}

export default function ProjectCard({ project, index, featured = false, onOpenModal }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const { dark } = useTheme()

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

  const cardBg = dark
    ? (featured ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.03)')
    : '#ffffff'

  const baseBorder = dark
    ? (featured ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.08)')
    : 'rgba(0,0,0,0.08)'

  const baseShadow = dark
    ? '0 4px 20px rgba(0,0,0,0.2)'
    : '0 4px 20px rgba(0,0,0,0.06)'

  const hoveredShadow = dark
    ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px ${g0}25, inset 0 1px 0 ${g0}20`
    : `0 16px 48px rgba(0,0,0,0.12), 0 0 0 1px ${g0}30`

  const projectIdColor = dark ? '#52525b' : '#a1a1aa'
  const descColor      = dark ? '#94a3b8' : '#52525b'
  const metaColor      = dark ? '#52525b' : '#a1a1aa'

  return (
    <motion.div
      ref={cardRef}
      className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer h-full"
      style={{
        background: cardBg,
        border: `1px solid ${hovered ? `${g0}35` : baseBorder}`,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        boxShadow: hovered ? hoveredShadow : baseShadow,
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

      {/* Screenshot / icon area */}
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
        <div
          className="absolute bottom-0 inset-x-0 h-20"
          style={{ background: `linear-gradient(to top, ${dark ? '#0a0f1e' : '#ffffff'}, transparent)` }}
        />

        {/* Status badge */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          <Tag
            style={{
              background: s.bg,
              borderColor: s.border,
              color: s.color,
              borderRadius: 100,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9,
              padding: '2px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <span className="inline-block rounded-full" style={{ width: 5, height: 5, background: s.dot }} />
            {s.label}
          </Tag>
          {project.patent && (
            <Tag
              style={{
                background: 'rgba(245,158,11,0.1)',
                borderColor: 'rgba(245,158,11,0.3)',
                color: '#f59e0b',
                borderRadius: 100,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                padding: '2px 8px',
              }}
            >
              🏆 Patent
            </Tag>
          )}
        </div>

        {/* Expand icon */}
        <motion.div
          className="absolute top-3 right-3 w-7 h-7 rounded-lg backdrop-blur-sm border flex items-center justify-center"
          style={{
            background: dark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.8)',
            borderColor: dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
            color: dark ? '#ffffff' : '#0d0d12',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.2 }}
        >
          <ExpandOutlined style={{ fontSize: 11 }} />
        </motion.div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Project # + category */}
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[9px] tracking-widest" style={{ color: projectIdColor }}>
            PROJECT / {project.id}
          </span>
          <span className="font-mono text-[9px] truncate max-w-[120px]" style={{ color: projectIdColor }}>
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
          <h3 className="font-display font-bold text-sm leading-tight mt-1" style={{ color: 'var(--text)' }}>
            {project.title}
          </h3>
        </div>

        {/* Short description */}
        <p className="text-xs leading-relaxed flex-1 mb-3 line-clamp-2" style={{ color: descColor }}>
          {project.shortDescription || project.description}
        </p>

        {/* Role + Date mini-meta */}
        <div className="flex items-center gap-3 mb-3 font-mono text-[10px]" style={{ color: metaColor }}>
          {project.role && (
            <span className="flex items-center gap-1">
              <UserOutlined style={{ fontSize: 9 }} /> {project.role}
            </span>
          )}
          {project.completedAt && (
            <span className="flex items-center gap-1">
              <CalendarOutlined style={{ fontSize: 9 }} /> {project.completedAt}
            </span>
          )}
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <Tag
              key={t}
              style={{
                background: 'var(--badge-bg)',
                borderColor: 'var(--badge-border)',
                color: 'var(--badge-text)',
                borderRadius: 6,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                padding: '1px 6px',
              }}
            >
              {t}
            </Tag>
          ))}
          {project.tech.length > 4 && (
            <Tag
              style={{
                background: 'var(--badge-bg)',
                borderColor: 'var(--badge-border)',
                color: 'var(--subtle)',
                borderRadius: 6,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                padding: '1px 6px',
              }}
            >
              +{project.tech.length - 4}
            </Tag>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto" onClick={(e) => e.stopPropagation()}>
          <Tooltip title="View on GitHub" placement="top">
            <Button
              href={project.github}
              target="_blank"
              rel="noreferrer"
              icon={<GithubOutlined />}
              style={{
                flex: 1,
                background: 'var(--badge-bg)',
                borderColor: 'var(--badge-border)',
                color: 'var(--muted)',
                fontSize: 11,
                fontFamily: "'JetBrains Mono', monospace",
                height: 34,
                borderRadius: 12,
              }}
              className="hover:!text-violet-500 hover:!border-violet-400"
            >
              GitHub
            </Button>
          </Tooltip>

          {project.demo && project.demo !== '#' ? (
            <Tooltip title="View live demo" placement="top">
              <Button
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                icon={<LinkOutlined />}
                style={{
                  flex: 1,
                  background: `linear-gradient(135deg, ${g0}, ${g1})`,
                  borderColor: 'transparent',
                  color: '#111',
                  fontWeight: 700,
                  fontSize: 11,
                  fontFamily: "'JetBrains Mono', monospace",
                  height: 34,
                  borderRadius: 12,
                  boxShadow: hovered ? `0 6px 20px ${g0}40` : 'none',
                }}
              >
                Live Demo
              </Button>
            </Tooltip>
          ) : (
            <div
              className="flex-1 flex items-center justify-center gap-1 rounded-xl font-mono text-[10px] border border-dashed cursor-default"
              style={{ height: 34, borderColor: 'var(--border)', color: 'var(--subtle)' }}
            >
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
