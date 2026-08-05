import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'violet' | 'cyan' | 'mono' | 'platform'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variants: Record<BadgeVariant, string> = {
  violet: 'bg-[rgba(124,58,237,0.12)] border border-[rgba(124,58,237,0.3)] text-[var(--c-violet)]',
  cyan: 'bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.3)] text-[var(--c-cyan)]',
  mono: 'bg-[var(--c-surface-2)] border border-[var(--c-border)] text-[var(--c-muted)]',
  platform: 'bg-[rgba(124,58,237,0.8)] text-white',
}

export default function Badge({ children, variant = 'mono', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-mono text-[10px] tracking-widest px-2.5 py-1 rounded-full uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
