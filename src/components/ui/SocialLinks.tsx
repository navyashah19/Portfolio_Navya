import { Code2, Globe, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SocialLink } from '../../types/portfolio'

export type SocialLinksSize = 'sm' | 'md'

export interface SocialLinksProps {
  links: readonly SocialLink[]
  size?: SocialLinksSize
  /** Optional text labels rendered beside each icon. */
  showLabels?: boolean
  className?: string
  ariaLabel?: string
}

function GithubGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  )
}

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function renderPlatformIcon(platform: SocialLink['platform'], iconClass: string): ReactNode {
  switch (platform) {
    case 'github':
      return <GithubGlyph className={iconClass} />
    case 'linkedin':
      return <LinkedinGlyph className={iconClass} />
    case 'email':
      return <Mail aria-hidden="true" className={iconClass} />
    case 'leetcode':
      return <Code2 aria-hidden="true" className={iconClass} />
    case 'website':
      return <Globe aria-hidden="true" className={iconClass} />
  }
}

export function SocialLinks({
  links,
  size = 'md',
  showLabels = false,
  className = '',
  ariaLabel = 'Social links',
}: SocialLinksProps) {
  if (links.length === 0) return null

  const iconClass = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'
  const controlSize = showLabels
    ? size === 'sm'
      ? 'h-9 px-3 gap-2'
      : 'h-10 px-3.5 gap-2'
    : size === 'sm'
      ? 'h-9 w-9'
      : 'h-10 w-10'

  return (
    <ul aria-label={ariaLabel} className={['flex flex-wrap items-center gap-2.5', className].filter(Boolean).join(' ')}>
      {links.map((link) => {
        const isExternal = /^https?:\/\//i.test(link.href)

        return (
          <li key={`${link.platform}-${link.label}`}>
            <a
              href={link.href}
              aria-label={showLabels ? undefined : link.label}
              title={showLabels ? undefined : link.label}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className={[
                'inline-flex items-center justify-center rounded-xl border border-line bg-surface/75 text-ink-secondary',
                'transition-all duration-200 ease-out',
                'hover:-translate-y-0.5 hover:border-line-hover hover:bg-surface-elevated hover:text-ink',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo',
                controlSize,
              ].join(' ')}
            >
              {renderPlatformIcon(link.platform, iconClass)}
              {showLabels ? <span className="text-xs font-medium">{link.label}</span> : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/** Exported platform glyphs for reuse in UI previews or cards without duplicating SVG paths. */
export { GithubGlyph, LinkedinGlyph }
