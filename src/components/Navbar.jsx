import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { Drawer, Tooltip, Space } from 'antd'
import { MenuOutlined, CloseOutlined, BulbOutlined, MoonOutlined } from '@ant-design/icons'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { useTheme } from '../hooks/useTheme'

const links = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Navbar() {
  const { scrolled } = useScrollProgress()
  const { dark, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'border-b' : ''}`}
        style={scrolled ? {
          background: 'var(--nav-bg)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderColor: 'var(--nav-border)',
        } : {}}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between">

          {/* Wordmark */}
          <Link to="hero" smooth spy className="cursor-pointer flex items-center gap-3 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-display font-black text-sm select-none"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
            >
              DD
            </div>
            <span
              className="font-display font-bold text-[15px] group-hover:text-violet-500 transition-colors duration-200 hidden sm:inline"
              style={{ color: 'var(--text)', opacity: 0.85 }}
            >
              Dhvani Desai
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l}>
                <Link
                  to={l}
                  smooth
                  spy
                  className="relative font-mono text-[11px] uppercase tracking-wider cursor-pointer px-4 py-2 rounded-lg transition-colors duration-200 hover:text-violet-500"
                  style={{ color: 'var(--muted)' }}
                  activeClass="!text-violet-500"
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>

          <Space size={8}>
            {/* Theme toggle */}
            <Tooltip title={dark ? 'Switch to light mode' : 'Switch to dark mode'} placement="bottom">
              <button
                onClick={toggle}
                className="w-9 h-9 rounded-full flex items-center justify-center text-base transition-all duration-200 hover:scale-110"
                style={{
                  background: 'var(--glass)',
                  border: '1px solid var(--border2)',
                  color: dark ? '#c4b5fd' : '#f59e0b',
                }}
                aria-label="Toggle theme"
              >
                {dark ? <MoonOutlined style={{ fontSize: 14 }} /> : <BulbOutlined style={{ fontSize: 14 }} />}
              </button>
            </Tooltip>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: 'var(--glass)',
                border: '1px solid var(--border2)',
                color: 'var(--muted)',
              }}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <MenuOutlined style={{ fontSize: 14 }} />
            </button>
          </Space>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        width="100%"
        closeIcon={null}
        styles={{ body: { padding: 0 }, wrapper: { boxShadow: 'none' } }}
        style={{ background: 'var(--drawer-bg)', backdropFilter: 'blur(20px)' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10 relative">
          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border)',
              color: 'var(--muted)',
            }}
            aria-label="Close menu"
          >
            <CloseOutlined style={{ fontSize: 16 }} />
          </button>

          {links.map((l, i) => (
            <motion.div
              key={l}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                to={l}
                smooth
                spy
                onClick={() => setOpen(false)}
                className="font-display font-bold text-4xl cursor-pointer capitalize hover:text-violet-500 transition-colors"
                style={{ color: 'var(--text)' }}
              >
                {l}
              </Link>
            </motion.div>
          ))}
        </div>
      </Drawer>
    </>
  )
}
