import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import NeuronCanvas from './NeuronCanvas'
import Logo from './Logo'

export default function AuthShell({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 relative">
        <Link to="/" className="absolute top-8 left-6 sm:left-12 lg:left-20">
          <Logo size={26} />
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm mx-auto md:mx-0"
        >
          <span className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">{eyebrow}</span>
          <h1 className="mt-3 text-[28px] font-semibold tracking-tight text-on-surface">{title}</h1>
          {subtitle && <p className="mt-2 text-[14px] text-on-surface-variant">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-7 text-center text-[13.5px] text-on-surface-variant">{footer}</div>}
        </motion.div>
      </div>

      <div className="hidden md:block relative overflow-hidden bg-surface-container-lowest border-l border-brand-border/60">
        <NeuronCanvas className="absolute inset-0" interactive={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-12 left-10 right-10">
          <p className="text-[20px] leading-8 font-medium text-on-surface max-w-sm">
            "Your GitHub commits, project grades, and forum activity already tell your skill story — we just read it."
          </p>
          <p className="mt-4 text-[13px] text-on-surface-variant">Subconscious Skill Mining, NextGen Hub</p>
        </div>
      </div>
    </div>
  )
}
