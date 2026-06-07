import { Space, Tooltip } from 'antd'
import { GithubOutlined, LinkedinOutlined, DownloadOutlined } from '@ant-design/icons'
import { useTheme } from '../hooks/useTheme'
import { personal } from '../data/portfolio'

const socials = [
  {
    icon: GithubOutlined,
    href: personal.github,
    label: 'GitHub',
    text: 'github.com/Dhvani20',
    download: false,
    hoverColor: '#a78bfa',
    hoverBorder: 'rgba(139,92,246,0.3)',
    hoverBg: 'rgba(139,92,246,0.08)',
  },
  {
    icon: LinkedinOutlined,
    href: personal.linkedin,
    label: 'LinkedIn',
    text: 'linkedin.com/in/dhvani-desai',
    download: false,
    hoverColor: '#60a5fa',
    hoverBorder: 'rgba(96,165,250,0.3)',
    hoverBg: 'rgba(96,165,250,0.08)',
  },
  {
    icon: DownloadOutlined,
    href: '/resume.pdf',
    label: 'Resume',
    text: 'Download Resume PDF',
    download: 'Dhvani_Desai_Resume.pdf',
    hoverColor: '#f59e0b',
    hoverBorder: 'rgba(245,158,11,0.35)',
    hoverBg: 'rgba(245,158,11,0.08)',
  },
]

export default function Footer() {
  const { dark } = useTheme()

  return (
    <footer
      className="relative z-10 py-8 sm:py-10"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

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
          <Space size={8} wrap>
            {socials.map(({ icon: Icon, href, label, text, download, hoverColor, hoverBorder, hoverBg }) => (
              <Tooltip key={label} title={text} placement="top">
                <a
                  href={href}
                  target={download ? '_self' : '_blank'}
                  rel={download ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  {...(download ? { download } : {})}
                >
                  <button
                    className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[10px] hover:-translate-y-0.5 transition-all duration-200"
                    style={{
                      background: 'var(--glass)',
                      border: '1px solid var(--border)',
                      color: 'var(--muted)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = hoverColor
                      e.currentTarget.style.borderColor = hoverBorder
                      e.currentTarget.style.background = hoverBg
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--muted)'
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'var(--glass)'
                    }}
                  >
                    <Icon style={{ fontSize: 12 }} />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                </a>
              </Tooltip>
            ))}
          </Space>

          <p className="font-mono text-[10px]" style={{ color: 'var(--subtle)' }}>
            © {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
