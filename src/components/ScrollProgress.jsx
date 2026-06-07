import { useScrollProgress } from '../hooks/useScrollProgress'

export default function ScrollProgress() {
  const { progress } = useScrollProgress()
  return (
    <div
      className="fixed top-0 left-0 h-0.5 z-[200] transition-all duration-100"
      style={{
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #8b5cf6, #a78bfa, #f59e0b)',
        boxShadow: '0 0 8px rgba(139,92,246,0.5)',
      }}
    />
  )
}
