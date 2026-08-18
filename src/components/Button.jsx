import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2 font-medium text-[14px] leading-5 tracking-[0.02em] rounded-md transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap'

const variants = {
  primary: 'bg-primary-container text-[#faf2ff] hover:bg-brand-hover shadow-[0_0_0_1px_rgba(127,86,217,0.4)]',
  ghost: 'bg-transparent text-on-surface border border-brand-border hover:bg-brand-hover/40',
  subtle: 'bg-surface-container-high text-on-surface hover:bg-surface-bright',
  link: 'bg-transparent text-primary hover:text-secondary px-0',
  danger: 'bg-transparent text-error hover:bg-error-container/20',
}

const sizes = {
  sm: 'h-9 px-3.5 text-[13px]',
  md: 'h-11 px-5',
  lg: 'h-12 px-7 text-[15px]',
}

export function buttonClasses({ variant = 'primary', size = 'md', className = '' } = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
