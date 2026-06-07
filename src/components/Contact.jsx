import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import emailjs from '@emailjs/browser'
import {
  FiMail, FiPhone, FiLinkedin, FiGithub, FiMessageCircle,
  FiArrowRight, FiMapPin, FiClock, FiCheckCircle, FiAlertCircle,
  FiSend, FiLoader,
} from 'react-icons/fi'
import { personal } from '../data/portfolio'

/* ─── EmailJS config ──────────────────────────────────────────────────────── */
// Replace these with your actual EmailJS credentials from https://www.emailjs.com/
const EMAILJS_SERVICE_ID = 'service_qz7ay2s'
const EMAILJS_TEMPLATE_ID = 'template_l7eui7j'
const EMAILJS_PUBLIC_KEY = 'wN5pe6o3yCndTdpiO'

/* ─── Data ────────────────────────────────────────────────────────────────── */
const contactCards = [
  {
    icon: FiMail,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    description: 'Drop me an email anytime',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    border: 'hover:border-emerald-400/40',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-400/10',
    glow: 'hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]',
    external: false,
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, '')}`,
    description: 'Call or WhatsApp me',
    gradient: 'from-sky-500/20 to-cyan-500/20',
    border: 'hover:border-sky-400/40',
    iconColor: 'text-sky-400',
    iconBg: 'bg-sky-400/10',
    glow: 'hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]',
    external: false,
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'dhvani-desai-a9106a27b',
    href: personal.linkedin,
    description: 'Connect professionally',
    gradient: 'from-blue-500/20 to-sky-500/20',
    border: 'hover:border-blue-400/40',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-400/10',
    glow: 'hover:shadow-[0_0_30px_rgba(96,165,250,0.15)]',
    external: true,
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'github.com/Dhvani20',
    href: personal.github,
    description: 'View my projects & code',
    gradient: 'from-violet-500/20 to-purple-500/20',
    border: 'hover:border-violet-400/40',
    iconColor: 'text-violet-400',
    iconBg: 'bg-violet-400/10',
    glow: 'hover:shadow-[0_0_30px_rgba(167,139,250,0.15)]',
    external: true,
  },
  {
    icon: FiMessageCircle,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: personal.whatsapp,
    description: 'Quick message me',
    gradient: 'from-green-500/20 to-emerald-500/20',
    border: 'hover:border-green-400/40',
    iconColor: 'text-green-400',
    iconBg: 'bg-green-400/10',
    glow: 'hover:shadow-[0_0_30px_rgba(74,222,128,0.15)]',
    external: true,
  },
]

const availableFor = [
  { label: 'Full Stack Developer Roles', color: 'emerald' },
  { label: 'Python Developer Roles', color: 'sky' },
  { label: 'AI / ML Internship', color: 'violet' },
  { label: 'Freelance Projects', color: 'pink' },
  { label: 'Remote Opportunities', color: 'amber' },
]

const colorMap = {
  emerald: { bg: 'bg-emerald-400/10', text: 'text-emerald-400', dot: 'bg-emerald-400', ring: 'ring-emerald-400/20' },
  sky: { bg: 'bg-sky-400/10', text: 'text-sky-400', dot: 'bg-sky-400', ring: 'ring-sky-400/20' },
  violet: { bg: 'bg-violet-400/10', text: 'text-violet-400', dot: 'bg-violet-400', ring: 'ring-violet-400/20' },
  pink: { bg: 'bg-pink-400/10', text: 'text-pink-400', dot: 'bg-pink-400', ring: 'ring-pink-400/20' },
  amber: { bg: 'bg-amber-400/10', text: 'text-amber-400', dot: 'bg-amber-400', ring: 'ring-amber-400/20' },
}

/* ─── Floating Particle ───────────────────────────────────────────────────── */
function Particle({ style }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={style}
      animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3], scale: [1, 1.2, 1] }}
      transition={{ duration: style.duration, repeat: Infinity, ease: 'easeInOut', delay: style.delay }}
    />
  )
}

/* ─── Magnetic Button ─────────────────────────────────────────────────────── */
function MagneticButton({ children, className, ...props }) {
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
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  )
}

/* ─── Toast ───────────────────────────────────────────────────────────────── */
function Toast({ type, message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4500)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className={`fixed bottom-8 right-8 z-[200] flex items-center gap-3 px-5 py-4 rounded-2xl backdrop-blur-xl border shadow-2xl
        ${type === 'success'
          ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-400'
          : 'bg-red-500/10 border-red-400/30 text-red-400'}`}
    >
      {type === 'success'
        ? <FiCheckCircle size={20} />
        : <FiAlertCircle size={20} />}
      <p className="text-sm font-medium">{message}</p>
    </motion.div>
  )
}

/* ─── Contact Card ────────────────────────────────────────────────────────── */
function ContactCard({ card, index, inView }) {
  const [hovered, setHovered] = useState(false)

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
      className={`relative flex items-center gap-4 bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4
        backdrop-blur-xl transition-all duration-300 group cursor-pointer overflow-hidden
        ${card.border} ${card.glow}`}
      aria-label={`Contact via ${card.label}`}
    >
      {/* Gradient hover bg */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Icon */}
      <div className={`relative z-10 w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center flex-shrink-0
        transition-transform duration-300 group-hover:scale-110`}>
        <card.icon size={20} className={card.iconColor} />
      </div>

      {/* Text */}
      <div className="relative z-10 flex-1 min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-0.5">{card.label}</p>
        <p className="text-sm font-semibold text-slate-200 truncate">{card.value}</p>
        <p className="text-[11px] text-slate-500 mt-0.5">{card.description}</p>
      </div>

      {/* Arrow */}
      <motion.div
        className="relative z-10"
        animate={{ x: hovered ? 4 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <FiArrowRight size={16} className={`${card.iconColor} opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />
      </motion.div>
    </motion.a>
  )
}

/* ─── Main Component ──────────────────────────────────────────────────────── */
export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [toast, setToast] = useState(null)
  const [errors, setErrors] = useState({})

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

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message cannot be empty'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('sending')

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      reply_to: form.email,
      subject: form.subject,
      message: form.message,
      sent_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }

    try {
      const res = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      console.log('EmailJS success:', res)
      setStatus('success')
      setToast({ type: 'success', message: 'Message sent successfully! I\'ll reply within 24 hours 🚀' })
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 3000)
    } catch (err) {
      const detail = err?.text || err?.message || JSON.stringify(err)
      console.error('EmailJS error:', err)
      setStatus('error')
      setToast({ type: 'error', message: `Error: ${detail}` })
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const fields = [
    { key: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Smith' },
    { key: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@example.com' },
    { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Full Stack Role — Inquiry' },
  ]

  return (
    <section id="contact" className="py-24 pb-40 relative z-10 overflow-hidden" ref={ref}>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => <Particle key={i} style={p} />)}
      </div>

      {/* Ambient glows */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)' }} />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.05), transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="section-tag mb-4">Get In Touch</div>
          <h2 className="font-display font-black text-4xl xl:text-5xl tracking-tight mb-3">
            Let's{' '}
            <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-slate-400 max-w-lg leading-relaxed">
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
              <span className="text-emerald-400 text-xs font-mono font-semibold">Open to Work</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono">
              <FiMapPin size={12} className="text-slate-400" />
              {personal.location}
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono">
              <FiClock size={12} className="text-slate-400" />
              Responds within 24 hours
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* ── LEFT: Availability (top) + Contact Cards ── */}
          <div className="flex flex-col gap-4">

            {/* Availability card — at the top */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 backdrop-blur-xl"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-4">
                Available For
              </p>
              <div className="flex flex-col gap-2">
                {availableFor.map((item, i) => {
                  const c = colorMap[item.color]
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -15 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl ring-1 ${c.bg} ${c.ring}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot} shadow-lg`}
                        style={{ boxShadow: `0 0 8px currentColor` }} />
                      <span className={`text-xs font-semibold ${c.text}`}>{item.label}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Contact cards */}
            {contactCards.map((card, i) => (
              <ContactCard key={card.label} card={card} index={i} inView={inView} />
            ))}

          </div>


          {/* ── RIGHT: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 backdrop-blur-xl
              relative overflow-hidden"
          >
            {/* Subtle inner glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

            <h3 className="font-display font-black text-xl mb-1 text-slate-100">Send a Message</h3>
            <p className="text-slate-500 text-sm mb-7">Fill in the form and I'll get back to you promptly.</p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
              {fields.map((f, i) => (
                <motion.div
                  key={f.key}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
                >
                  <label
                    htmlFor={f.key}
                    className="block font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-2"
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.key}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => handleChange(f.key, e.target.value)}
                    aria-invalid={!!errors[f.key]}
                    aria-describedby={errors[f.key] ? `${f.key}-error` : undefined}
                    className={`w-full bg-white/[0.03] border rounded-xl px-4 py-3 text-sm text-slate-200
                      placeholder-slate-600 outline-none transition-all duration-200
                      ${errors[f.key]
                        ? 'border-red-400/50 focus:border-red-400/70 bg-red-400/[0.03]'
                        : 'border-white/[0.08] focus:border-emerald-400/50 focus:bg-emerald-400/[0.02]'}`}
                  />
                  <AnimatePresence>
                    {errors[f.key] && (
                      <motion.p
                        id={`${f.key}-error`}
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mt-1.5 text-[11px] text-red-400 flex items-center gap-1"
                      >
                        <FiAlertCircle size={11} /> {errors[f.key]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}

              {/* Message textarea */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.46 }}
              >
                <label
                  htmlFor="message"
                  className="block font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Tell me about the role, project, or idea..."
                  value={form.message}
                  onChange={e => handleChange('message', e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  rows={5}
                  className={`w-full bg-white/[0.03] border rounded-xl px-4 py-3 text-sm text-slate-200
                    placeholder-slate-600 outline-none transition-all duration-200 resize-y min-h-[120px]
                    ${errors.message
                      ? 'border-red-400/50 focus:border-red-400/70 bg-red-400/[0.03]'
                      : 'border-white/[0.08] focus:border-emerald-400/50 focus:bg-emerald-400/[0.02]'}`}
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      id="message-error"
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-1.5 text-[11px] text-red-400 flex items-center gap-1"
                    >
                      <FiAlertCircle size={11} /> {errors.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Submit button */}
              <MagneticButton
                type="submit"
                disabled={status === 'sending'}
                aria-label="Send message"
                className={`relative w-full py-4 rounded-full font-display font-black text-sm overflow-hidden
                  transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400
                  ${status === 'success'
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-gray-900'
                    : status === 'error'
                      ? 'bg-gradient-to-r from-red-400 to-rose-500 text-white'
                      : 'bg-gradient-to-r from-emerald-300 via-sky-400 to-violet-400 text-gray-900 hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(110,231,183,0.3)] active:scale-[0.98]'}
                  disabled:opacity-80`}
              >
                <AnimatePresence mode="wait">
                  {status === 'sending' && (
                    <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2">
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                        <FiLoader size={16} />
                      </motion.span>
                      Sending…
                    </motion.span>
                  )}
                  {status === 'success' && (
                    <motion.span key="success" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2">
                      <FiCheckCircle size={16} /> Message Sent Successfully 🚀
                    </motion.span>
                  )}
                  {status === 'error' && (
                    <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2">
                      <FiAlertCircle size={16} /> Failed — Try Again
                    </motion.span>
                  )}
                  {status === 'idle' && (
                    <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2">
                      <FiSend size={15} /> Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </MagneticButton>

              <p className="text-center text-[11px] text-slate-600 font-mono">
                ✦ Your information is kept private and never shared
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast notifications */}
      <AnimatePresence>
        {toast && (
          <Toast
            key="toast"
            type={toast.type}
            message={toast.message}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
