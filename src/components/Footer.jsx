import { FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi'
import { personal } from '../data/portfolio'

const socials = [
  { icon: FiGithub,   href: personal.github,   label: 'GitHub',   text: 'github.com/Dhvani20',          download: false },
  { icon: FiLinkedin, href: personal.linkedin,  label: 'LinkedIn', text: 'linkedin.com/in/dhvani-desai',  download: false },
  { icon: FiDownload, href: '/resume.pdf',       label: 'Resume',   text: 'Download Resume PDF',           download: 'Dhvani_Desai_Resume.pdf' },
]

export default function Footer() {
  return (
    <footer
      className="relative z-10 py-10"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center font-display font-black text-xs text-white"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
          >
            DD
          </div>
          <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
            Designed &amp; Built by{' '}
            <span style={{ color: '#8b5cf6' }}>Dhvani Desai</span>
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label, text, download }) => (
            <a
              key={label}
              href={href}
              target={download ? '_self' : '_blank'}
              rel={download ? undefined : 'noopener noreferrer'}
              aria-label={label}
              title={text}
              {...(download ? { download } : {})}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#71717a',
              }}
              onMouseEnter={(e) => {
                const isResume = label === 'Resume'
                e.currentTarget.style.color = isResume ? '#f59e0b' : '#8b5cf6'
                e.currentTarget.style.borderColor = isResume ? 'rgba(245,158,11,0.35)' : 'rgba(139,92,246,0.3)'
                e.currentTarget.style.background = isResume ? 'rgba(245,158,11,0.08)' : 'rgba(139,92,246,0.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#71717a'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <Icon size={12} />
              <span className="font-mono text-[10px] hidden sm:block">{label}</span>
            </a>
          ))}
        </div>

        <p className="font-mono text-[10px]" style={{ color: 'var(--subtle)' }}>
          © 2026 All rights reserved
        </p>
      </div>
    </footer>
  )
}
