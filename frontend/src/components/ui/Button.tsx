import { type ReactNode, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
}

const base =
  'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer select-none'

const variants: Record<Variant, string> = {
  primary:
    'text-white border-none',
  ghost:
    'bg-transparent border-none text-[var(--c-muted)] hover:text-[var(--c-text)]',
  outline:
    'bg-transparent border border-[var(--c-border)] text-[var(--c-text)] hover:border-[var(--c-violet)] hover:text-[var(--c-violet)]',
}

const sizes: Record<Size, string> = {
  sm: 'text-xs px-3 py-1.5 rounded-lg gap-1.5',
  md: 'text-sm px-5 py-2.5 rounded-[10px] gap-2',
  lg: 'text-base px-8 py-3.5 rounded-[10px] gap-2.5',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  as,
  href,
  target,
  rel,
  style,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  const primaryStyle =
    variant === 'primary'
      ? { background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', ...style }
      : style

  if (as === 'a' || href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        style={primaryStyle}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={classes} style={primaryStyle} {...props}>
      {children}
    </button>
  )
}
