import type { HTMLAttributes, ReactNode } from 'react'

export type CardPadding = 'none' | 'sm' | 'md' | 'lg'
export type CardElement = 'div' | 'article' | 'li'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement
  padding?: CardPadding
  /** Enables subtle border highlight and lift on hover. */
  interactive?: boolean
  /** Renders a thin blue-to-purple gradient accent strip along the top edge. */
  accentTop?: boolean
  children: ReactNode
}

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

export function Card({
  as = 'div',
  padding = 'md',
  interactive = false,
  accentTop = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  const Component = as

  return (
    <Component
      className={[
        'glass-card relative overflow-hidden rounded-2xl',
        PADDING_CLASSES[padding],
        interactive ? 'hover:-translate-y-0.5 hover:shadow-glow' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {accentTop ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-accent opacity-80"
        />
      ) : null}
      {children}
    </Component>
  )
}
