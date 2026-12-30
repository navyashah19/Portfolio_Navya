import { UserRound } from 'lucide-react'

export interface ProfileAvatarProps {
  /** Real image URL once provided (e.g. '/profile.jpg' or imported asset). */
  src?: string
  /** Accessible alt text for the profile photograph. */
  alt: string
  /** Fallback monogram displayed while no photograph is set. */
  initials: string
  /** Optional subtitle displayed inside the placeholder frame. */
  placeholderLabel?: string
  className?: string
}

/**
 * Responsive profile photograph frame with a clean monogram placeholder.
 * Supply `src` in `src/data/profile.ts` to replace the placeholder with a real photo.
 */
export function ProfileAvatar({
  src,
  alt,
  initials,
  placeholderLabel = 'Photo placeholder',
  className = '',
}: ProfileAvatarProps) {
  return (
    <div
      className={[
        'relative mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[330px]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Soft ambient gradient glow behind frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-gradient-accent opacity-20 blur-2xl"
      />

      {/* Gradient hairline border wrapper */}
      <div className="relative rounded-[1.75rem] bg-gradient-to-br from-accent-blue/50 via-accent-indigo/35 to-accent-violet/50 p-px shadow-glow">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1.75rem-1px)] bg-surface/95 backdrop-blur-xl">
          {src ? (
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
          ) : (
            <div
              role="img"
              aria-label={`${alt} (${placeholderLabel})`}
              className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-40 [mask-image:radial-gradient(circle_at_center,black_20%,transparent_75%)]"
              />

              <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/20 via-surface-elevated to-accent-violet/20 shadow-[0_0_32px_-8px_rgba(99,102,241,0.5)] sm:h-28 sm:w-28">
                <span className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">
                  {initials}
                </span>
              </div>

              <span className="relative inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated/80 px-3 py-1 font-mono text-[11px] font-medium text-ink-muted">
                <UserRound aria-hidden="true" className="h-3.5 w-3.5 text-accent-blue" />
                {placeholderLabel}
              </span>

              <p className="relative mt-3 max-w-[180px] text-[11px] leading-relaxed text-ink-muted/80">
                Add <code className="font-mono text-ink-secondary">photoUrl</code> in{' '}
                <code className="font-mono text-ink-secondary">profile.ts</code> to display your
                photo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
