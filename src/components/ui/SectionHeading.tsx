import { MotionReveal } from './MotionReveal'

export interface SectionHeadingProps {
  /** Small uppercase mono label above the title. */
  eyebrow?: string
  /** Main section title text. */
  title: string
  /** Optional trailing phrase rendered with the blue-to-purple gradient. */
  highlightedText?: string
  /** Supporting one- or two-line summary below the heading. */
  subtitle?: string
  /** Horizontal text alignment. */
  align?: 'left' | 'center'
  /** Heading element id for aria-labelledby association on the parent Section. */
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  highlightedText,
  subtitle,
  align = 'left',
  id,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <MotionReveal
      className={[
        'mb-10 sm:mb-12',
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow ? (
        <div
          className={[
            'mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 font-mono text-xs font-medium tracking-wide text-accent-blue',
            isCentered ? 'mx-auto' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gradient-accent" />
          <span>{eyebrow}</span>
        </div>
      ) : null}

      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl"
      >
        {title}
        {highlightedText ? (
          <>
            {' '}
            <span className="text-gradient">{highlightedText}</span>
          </>
        ) : null}
      </h2>

      <div
        aria-hidden="true"
        className={[
          'mt-4 h-0.5 w-14 rounded-full bg-gradient-accent opacity-80',
          isCentered ? 'mx-auto' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      />

      {subtitle ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">{subtitle}</p>
      ) : null}
    </MotionReveal>
  )
}
