import { motion } from 'framer-motion'

// Cards — no shadows, solid surface-container bg, subtle top-light border
// (per DESIGN.md "Components > Cards")
export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`relative rounded-lg bg-surface-container border border-brand-border/70 ${
        hover ? 'transition-transform duration-300 hover:-translate-y-0.5 hover:border-primary-container/60' : ''
      } ${className}`}
      {...props}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {children}
    </div>
  )
}

export function GlassCard({ children, className = '', ...props }) {
  return (
    <div className={`glass rounded-lg ${className}`} {...props}>
      {children}
    </div>
  )
}

// Pills / status chips — low-opacity violet bg, high-contrast violet text
export function Pill({ children, tone = 'primary', className = '' }) {
  const tones = {
    primary: 'bg-primary-container/15 text-primary',
    secondary: 'bg-secondary-container/25 text-secondary',
    success: 'bg-[#7fba00]/15 text-[#a8e05f]',
    warn: 'bg-[#f7ca57]/15 text-[#f7ca57]',
    error: 'bg-error-container/20 text-error',
    neutral: 'bg-surface-container-high text-on-surface-variant',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium tracking-[0.04em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function ProgressBar({ value, tone = 'primary', className = '' }) {
  const fill = {
    primary: 'bg-gradient-to-r from-primary-container to-primary',
    warn: 'bg-gradient-to-r from-[#f7ca57] to-[#f2b13a]',
  }
  return (
    <div className={`h-1.5 w-full rounded-full bg-surface-container-high overflow-hidden ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full rounded-full ${fill[tone] ?? fill.primary}`}
      />
    </div>
  )
}

export function SectionEyebrow({ children }) {
  return (
    <span className="text-label-sm uppercase text-primary tracking-[0.18em] text-[12px] font-medium">
      {children}
    </span>
  )
}

export function Divider({ className = '' }) {
  return <div className={`h-px w-full bg-outline-variant/60 ${className}`} />
}
