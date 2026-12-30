import type { HTMLAttributes, ReactNode } from 'react'

export type SectionSpacing = 'default' | 'compact' | 'hero'

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  spacing?: SectionSpacing
  containerClassName?: string
  /** Add a subtle horizontal divider along the top edge of the section. */
  withDivider?: boolean
}

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  default: 'py-20 sm:py-24 lg:py-28',
  compact: 'py-12 sm:py-16',
  hero: 'pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28',
}

export function Section({
  children,
  spacing = 'default',
  className = '',
  containerClassName = '',
  withDivider = false,
  ...rest
}: SectionProps) {
  return (
    <section
      className={[
        'relative scroll-mt-20 px-4 sm:px-6 lg:px-8',
        SPACING_CLASSES[spacing],
        withDivider ? 'border-t border-line/70' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <div className={['mx-auto w-full max-w-6xl', containerClassName].filter(Boolean).join(' ')}>
        {children}
      </div>
    </section>
  )
}
