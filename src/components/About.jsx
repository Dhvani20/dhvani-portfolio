import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stats = [
  { num: '5+', label: 'Projects' },
  { num: '1',  label: 'Patent Project' },
]

const tags = [
  { label: 'Full Stack Dev',  style: { color: '#10b981', background: 'rgba(16,185,129,0.08)',  borderColor: 'rgba(16,185,129,0.2)' } },
  { label: 'Python Expert',   style: { color: '#38bdf8', background: 'rgba(56,189,248,0.08)',  borderColor: 'rgba(56,189,248,0.2)' } },
  { label: 'AI / NLP',        style: { color: '#a78bfa', background: 'rgba(167,139,250,0.08)', borderColor: 'rgba(167,139,250,0.2)' } },
  { label: 'Cloud (Azure)',   style: { color: '#f59e0b', background: 'rgba(245,158,11,0.08)',  borderColor: 'rgba(245,158,11,0.2)' } },
  { label: 'Open Source',     style: { color: '#10b981', background: 'rgba(16,185,129,0.08)',  borderColor: 'rgba(16,185,129,0.2)' } },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="about" className="py-28 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* ── Identity card ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div
              className="relative rounded-3xl p-10 overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)' }}
              />
              <div
                className="absolute -top-20 -right-20 w-48 h-48 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)', filter: 'blur(30px)' }}
              />

              {/* Monogram */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-black text-3xl text-white mb-6"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
              >
                DD
              </div>

              <p className="font-display font-bold text-xl text-white mb-1">Dhvani Desai</p>
              <p className="font-mono text-xs mb-8" style={{ color: '#8b5cf6' }}>
                Full Stack Developer · Python · AI/NLP
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl p-4 text-center"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <p
                      className="font-display font-black text-2xl bg-clip-text text-transparent"
                      style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #f59e0b)' }}
                    >
                      {s.num}
                    </p>
                    <p className="font-mono text-[10px] mt-1 uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Text ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="section-tag">About Me</div>
            <h2 className="font-display font-black text-4xl xl:text-5xl tracking-tight leading-tight mb-6">
              Turning ideas into
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #f59e0b)' }}
              >
                digital reality
              </span>
            </h2>

            <div className="space-y-4 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              <p>
                I'm Dhvani Desai, a passionate Full Stack Developer and AI enthusiast
                currently pursuing my MSc in Computer Science &amp; IT at Jain University.
                I love building elegant, functional applications that solve real-world problems.
              </p>
              <p>
                My journey spans full-stack web development with React.js and Flask, backend
                engineering with Python, and applied AI/NLP research — including a patented
                Plant Disease Detection system. I thrive at the intersection of software
                engineering and artificial intelligence.
              </p>
              <p>
                Currently exploring cloud technologies on Azure and sharpening my skills in
                machine learning and natural language processing to build smarter, more impactful systems.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-7">
              {tags.map((t) => (
                <span
                  key={t.label}
                  className="px-4 py-1.5 rounded-full font-mono text-xs border"
                  style={t.style}
                >
                  {t.label}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
