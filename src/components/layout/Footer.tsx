import { useReducedMotion } from 'framer-motion'
import { ArrowUp, Code2 } from 'lucide-react'
import type { NavItem, SocialLink } from '../../types/portfolio'
import { SocialLinks } from '../ui/SocialLinks'

export interface FooterProps {
  /** Brand wordmark displayed in the footer. */
  brandLabel?: string
  /** Optional short role or tagline beneath the brand wordmark. */
  tagline?: string
  /** Optional quick navigation links rendered in the footer. */
  items?: readonly NavItem[]
  /** Social links rendered on the right side of the footer. */
  socials?: readonly SocialLink[]
  /** Optional custom copyright owner string. */
  copyrightOwner?: string
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({
  brandLabel = 'DevPortfolio',
  tagline = 'Built with React, TypeScript, Tailwind CSS & Framer Motion.',
  items = [],
  socials = [],
  copyrightOwner,
}: FooterProps) {
  const prefersReducedMotion = useReducedMotion()

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId)
    if (!target) return

    event.preventDefault()
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', `#${targetId}`)
  }

  return (
    <footer className="relative border-t border-line/80 bg-surface/40 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          {/* Brand & tagline */}
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-accent text-white">
                <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-ink">{brandLabel}</span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-ink-muted sm:text-sm">{tagline}</p>
          </div>

          {/* Social links & back-to-top */}
          <div className="flex flex-wrap items-center gap-3">
            {socials.length > 0 ? (
              <SocialLinks links={socials} size="sm" ariaLabel="Footer social links" />
            ) : null}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface/80 px-3 text-xs font-medium text-ink-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-line-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo"
            >
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {items.length > 0 ? (
          <nav aria-label="Footer navigation" className="mt-8 border-t border-line/60 pt-6">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleNavClick(event, item.id)}
                    className="text-xs font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-line/60 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {copyrightOwner ?? brandLabel}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-ink-muted/80">
            Java Backend Developer Portfolio
          </p>
        </div>
      </div>
    </footer>
  )
}
