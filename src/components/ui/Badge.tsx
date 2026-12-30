import type { HTMLAttributes, ReactNode } from 'react'

export type BadgeVariant = 'default' | 'accent' | 'outline' | 'muted'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  mono?: boolean
  icon?: ReactNode
  children: ReactNode
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'border-line bg-surface-elevated/80 text-ink-secondary',
  accent: 'border-accent-indigo/35 bg-accent-indigo/12 text-blue-200',
  outline: 'border-line-hover/70 bg-transparent text-ink-secondary',
  muted: 'border-line/70 bg-surface/60 text-ink-muted',
}

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-[11px] gap-1',
  md: 'px-3 py-1 text-xs gap-1.5',
}

export function Badge({
  variant = 'default',
  size = 'md',
  mono = false,
  icon,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full border font-medium whitespace-nowrap transition-colors duration-200',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        mono ? 'font-mono' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  )
}
