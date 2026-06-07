import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import emailjs from '@emailjs/browser'
import { Form, Input, Row, Col, notification } from 'antd'
import {
  MailOutlined, PhoneOutlined, LinkedinOutlined, GithubOutlined, MessageOutlined,
  ArrowRightOutlined, EnvironmentOutlined, ClockCircleOutlined,
  CheckCircleOutlined, CloseCircleOutlined, SendOutlined, LoadingOutlined,
} from '@ant-design/icons'
import { useTheme } from '../hooks/useTheme'
import { personal } from '../data/portfolio'

/* ─── EmailJS config ──────────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID  = 'service_qz7ay2s'
const EMAILJS_TEMPLATE_ID = 'template_l7eui7j'
const EMAILJS_PUBLIC_KEY  = 'wN5pe6o3yCndTdpiO'

/* ─── Data ────────────────────────────────────────────────────────────────── */
const contactCards = [
  {
    icon: MailOutlined,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    description: 'Drop me an email anytime',
    borderHover: 'rgba(52,211,153,0.4)',
    iconColor: '#10b981',
    iconBg: 'rgba(16,185,129,0.1)',
    gradientFrom: 'rgba(16,185,129,0.07)',
    external: false,
  },
  {
    icon: PhoneOutlined,
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, '')}`,
    description: 'Call or WhatsApp me',
    borderHover: 'rgba(56,189,248,0.4)',
    iconColor: '#38bdf8',
    iconBg: 'rgba(56,189,248,0.1)',
    gradientFrom: 'rgba(56,189,248,0.07)',
    external: false,
  },
  {
    icon: LinkedinOutlined,
    label: 'LinkedIn',
    value: 'dhvani-desai-a9106a27b',
    href: personal.linkedin,
    description: 'Connect professionally',
    borderHover: 'rgba(96,165,250,0.4)',
    iconColor: '#60a5fa',
    iconBg: 'rgba(96,165,250,0.1)',
    gradientFrom: 'rgba(96,165,250,0.07)',
    external: true,
  },
  {
    icon: GithubOutlined,
    label: 'GitHub',
    value: 'github.com/Dhvani20',
    href: personal.github,
    description: 'View my projects & code',
    borderHover: 'rgba(167,139,250,0.4)',
    iconColor: '#a78bfa',
    iconBg: 'rgba(167,139,250,0.1)',
    gradientFrom: 'rgba(167,139,250,0.07)',
    external: true,
  },
  {
    icon: MessageOutlined,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: personal.whatsapp,
    description: 'Quick message me',
    borderHover: 'rgba(74,222,128,0.4)',
    iconColor: '#4ade80',
    iconBg: 'rgba(74,222,128,0.1)',
    gradientFrom: 'rgba(74,222,128,0.07)',
    external: true,
  },
]

const availableFor = [
  { label: 'Full Stack Developer Roles', color: '#10b981', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)',  dot: '#10b981' },
  { label: 'Python Developer Roles',     color: '#38bdf8', bg: 'rgba(56,189,248,0.08)',  border: 'rgba(56,189,248,0.2)',  dot: '#38bdf8' },
  { label: 'AI / ML Internship',         color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)', dot: '#a78bfa' },
  { label: 'Freelance Projects',         color: '#f472b6', bg: 'rgba(244,114,182,0.08)', border: 'rgba(244,114,182,0.2)', dot: '#f472b6' },
  { label: 'Remote Opportunities',       color: '#f59e0b', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.2)',  dot: '#f59e0b' },
]

/* ─── Floating Particle ───────────────────────────────────────────────────── */
function Particle({ style }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={style}
      animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
      transition={{ duration: style.duration, repeat: Infinity, ease: 'easeInOut', delay: style.delay }}
    />
  )
}

/* ─── Magnetic Button (preserved exactly) ────────────────────────────────── */
function MagneticButton({ children, className, style, disabled, type, 'aria-label': ariaLabel }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 20 })
  const springY = useSpring(y, { stiffness: 300, damping: 20 })

  const handleMouseMove = useCallback((e) => {
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * 0.35)
    y.set((e.clientY - cy) * 0.35)
  }, [x, y])

  const handleMouseLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{ x: springX, y: springY, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.button>
  )
}

/* ─── Contact Card ────────────────────────────────────────────────────────── */
function ContactCard({ card, index, inView, dark }) {
  const [hovered, setHovered] = useState(false)
  const Icon = card.icon

  return (
    <motion.a
      href={card.href}
      target={card.external ? '_blank' : undefined}
      rel={card.external ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex items-center gap-4 rounded-2xl p-4 backdrop-blur-xl cursor-pointer overflow-hidden"
      style={{
        background: hovered
          ? card.gradientFrom
          : (dark ? 'rgba(255,255,255,0.03)' : '#ffffff'),
        border: `1px solid ${hovered ? card.borderHover : (dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)')}`,
        boxShadow: hovered
          ? `0 8px 32px ${card.gradientFrom}`
          : (dark ? 'none' : '0 2px 12px rgba(0,0,0,0.06)'),
        transition: 'all 0.3s ease',
      }}
      aria-label={`Contact via ${card.label}`}
    >
      {/* Icon */}
      <div
        className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: card.iconBg,
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.3s ease',
        }}
      >
        <Icon style={{ fontSize: 20, color: card.iconColor }} />
      </div>

      {/* Text */}
      <div className="relative z-10 flex-1 min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-widest mb-0.5" style={{ color: 'var(--muted)' }}>
          {card.label}
        </p>
        <p className="text-sm font-semibold truncate" style={{ color: 'var(--text)' }}>
          {card.value}
        </p>
        <p className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
          {card.description}
        </p>
      </div>

      {/* Arrow */}
      <motion.div
        className="relative z-10"
        animate={{ x: hovered ? 4 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <ArrowRightOutlined style={{ fontSize: 14, color: card.iconColor, opacity: hovered ? 1 : 0, transition: 'opacity 0.2s' }} />
      </motion.div>
    </motion.a>
  )
}

/* ─── Main Component ──────────────────────────────────────────────────────── */
export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  const [form] = Form.useForm()
  const [status, setStatus] = useState('idle')
  const [notifApi, notifContextHolder] = notification.useNotification()
  const { dark } = useTheme()

  const availCardBg = dark ? 'rgba(255,255,255,0.03)' : '#ffffff'
  const availCardBorder = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
  const formCardBg     = dark ? 'rgba(255,255,255,0.03)' : '#ffffff'
  const formCardBorder = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
  const formCardShadow = dark ? 'none' : '0 8px 32px rgba(0,0,0,0.08)'

  /* Floating particles */
  const particles = Array.from({ length: 12 }, (_, i) => ({
    width: `${Math.random() * 6 + 2}px`,
    height: `${Math.random() * 6 + 2}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    background: ['#8b5cf6', '#f59e0b', '#f43f5e', '#38bdf8'][i % 4],
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 3,
  }))

  const handleSubmit = async (values) => {
    setStatus('sending')

    const templateParams = {
      from_name:  values.name,
      from_email: values.email,
      reply_to:   values.email,
      subject:    values.subject,
      message:    values.message,
      sent_at:    new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }

    try {
      const res = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      console.log('EmailJS success:', res)
      setStatus('success')
      notifApi.success({
        message: 'Message Sent!',
        description: "I'll reply within 24 hours 🚀",
        icon: <CheckCircleOutlined style={{ color: '#10b981' }} />,
        placement: 'bottomRight',
        duration: 5,
        style: {
          background: dark ? '#1a1a1f' : '#ffffff',
          border: '1px solid rgba(16,185,129,0.25)',
          borderRadius: 16,
        },
      })
      form.resetFields()
      setTimeout(() => setStatus('idle'), 3000)
    } catch (err) {
      const detail = err?.text || err?.message || JSON.stringify(err)
      console.error('EmailJS error:', err)
      setStatus('error')
      notifApi.error({
        message: 'Failed to Send',
        description: `Error: ${detail}`,
        icon: <CloseCircleOutlined style={{ color: '#f43f5e' }} />,
        placement: 'bottomRight',
        duration: 6,
        style: {
          background: dark ? '#1a1a1f' : '#ffffff',
          border: '1px solid rgba(244,63,94,0.25)',
          borderRadius: 16,
        },
      })
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const getButtonStyle = () => {
    if (status === 'success') return { background: 'linear-gradient(135deg, #10b981, #059669)', borderColor: 'transparent', color: '#fff' }
    if (status === 'error')   return { background: 'linear-gradient(135deg, #f43f5e, #e11d48)', borderColor: 'transparent', color: '#fff' }
    return { background: 'linear-gradient(135deg, #6ee7b7, #38bdf8, #a78bfa)', borderColor: 'transparent', color: '#111' }
  }

  const getButtonContent = () => {
    if (status === 'sending') return <><LoadingOutlined spin /> Sending…</>
    if (status === 'success') return <><CheckCircleOutlined /> Message Sent Successfully 🚀</>
    if (status === 'error')   return <><CloseCircleOutlined /> Failed — Try Again</>
    return <><SendOutlined /> Send Message</>
  }

  return (
    <section id="contact" className="py-20 sm:py-24 pb-40 relative z-10 overflow-hidden" ref={ref}>
      {notifContextHolder}

      {/* Floating particles — only in dark, too distracting in light */}
      {dark && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((p, i) => <Particle key={i} style={p} />)}
        </div>
      )}

      {/* Ambient glows */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)' }} />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.05), transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="section-tag mb-4">Get In Touch</div>
          <h2 className="font-display font-black text-3xl sm:text-4xl xl:text-5xl tracking-tight mb-3" style={{ color: 'var(--text)' }}>
            Let's{' '}
            <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="max-w-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
            Always open to exciting projects, full-time roles, or creative collaborations.
            Reach out — I'd love to hear from you!
          </p>

          {/* Status bar */}
          <div className="flex flex-wrap items-center gap-4 mt-5">
            <div className="flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-emerald-500 text-xs font-mono font-semibold">Open to Work</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono" style={{ color: 'var(--muted)' }}>
              <EnvironmentOutlined style={{ fontSize: 12 }} />
              {personal.location}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono" style={{ color: 'var(--muted)' }}>
              <ClockCircleOutlined style={{ fontSize: 12 }} />
              Responds within 24 hours
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <Row gutter={[48, 48]} align="top">

          {/* LEFT: Availability + Contact Cards */}
          <Col xs={24} lg={12}>
            <div className="flex flex-col gap-4">

              {/* Availability card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-2xl p-5 backdrop-blur-xl"
                style={{
                  background: availCardBg,
                  border: `1px solid ${availCardBorder}`,
                  boxShadow: dark ? 'none' : '0 2px 12px rgba(0,0,0,0.06)',
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>
                  Available For
                </p>
                <div className="flex flex-col gap-2">
                  {availableFor.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -15 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl"
                      style={{ background: item.bg, border: `1px solid ${item.border}` }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: item.dot, boxShadow: `0 0 8px ${item.dot}` }}
                      />
                      <span className="text-xs font-semibold" style={{ color: item.color }}>{item.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Contact cards */}
              {contactCards.map((card, i) => (
                <ContactCard key={card.label} card={card} index={i} inView={inView} dark={dark} />
              ))}
            </div>
          </Col>

          {/* RIGHT: AntD Form */}
          <Col xs={24} lg={12}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden"
              style={{
                background: formCardBg,
                border: `1px solid ${formCardBorder}`,
                boxShadow: formCardShadow,
              }}
            >
              {/* Subtle inner glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

              <h3 className="font-display font-black text-xl mb-1" style={{ color: 'var(--text)' }}>
                Send a Message
              </h3>
              <p className="text-sm mb-7" style={{ color: 'var(--muted)' }}>
                Fill in the form and I'll get back to you promptly.
              </p>

              <Form form={form} layout="vertical" onFinish={handleSubmit} noValidate requiredMark={false}>

                <Form.Item name="name" label="Your Name"
                  rules={[{ required: true, message: 'Name is required' }]}>
                  <Input placeholder="Jane Smith" size="large" autoComplete="name" />
                </Form.Item>

                <Form.Item name="email" label="Email Address"
                  rules={[
                    { required: true, message: 'Email is required' },
                    { type: 'email', message: 'Enter a valid email address' },
                  ]}>
                  <Input placeholder="jane@example.com" type="email" size="large" autoComplete="email" />
                </Form.Item>

                <Form.Item name="subject" label="Subject"
                  rules={[{ required: true, message: 'Subject is required' }]}>
                  <Input placeholder="Full Stack Role — Inquiry" size="large" />
                </Form.Item>

                <Form.Item name="message" label="Message"
                  rules={[{ required: true, message: 'Message cannot be empty' }]}>
                  <Input.TextArea
                    placeholder="Tell me about the role, project, or idea..."
                    rows={5}
                    style={{ resize: 'vertical', minHeight: 120 }}
                  />
                </Form.Item>

                {/* Magnetic Submit button — fully preserved */}
                <Form.Item style={{ marginBottom: 8 }}>
                  <MagneticButton
                    type="submit"
                    disabled={status === 'sending'}
                    aria-label="Send message"
                    className="relative w-full py-4 rounded-full font-display font-black text-sm overflow-hidden
                      focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400
                      disabled:opacity-80 flex items-center justify-center gap-2"
                    style={{ transition: 'all 0.3s ease', ...getButtonStyle() }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={status}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center gap-2"
                      >
                        {getButtonContent()}
                      </motion.span>
                    </AnimatePresence>
                  </MagneticButton>
                </Form.Item>

                <p className="text-center text-[11px] font-mono" style={{ color: 'var(--subtle)' }}>
                  ✦ Your information is kept private and never shared
                </p>
              </Form>
            </motion.div>
          </Col>
        </Row>
      </div>
    </section>
  )
}
