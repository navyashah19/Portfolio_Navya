import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Code2, Menu, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useActiveSection } from '../../hooks/useActiveSection'
import type { NavItem, SocialLink } from '../../types/portfolio'
import { SocialLinks } from '../ui/SocialLinks'

export interface NavbarProps {
  /** Navigation links rendered in desktop bar and mobile drawer. */
  items: readonly NavItem[]
  /** Brand wordmark displayed on the left side of the header. */
  brandLabel?: string
  /** Optional anchor href for the brand mark. */
  brandHref?: string
  /** Optional compact social links shown on desktop and inside the mobile menu. */
  socials?: readonly SocialLink[]
}

const MOBILE_MENU_ID = 'mobile-navigation'

export function Navbar({
  items,
  brandLabel = 'DevPortfolio',
  brandHref = '#top',
  socials = [],
}: NavbarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const sectionIds = useMemo(() => items.map((item) => item.id), [items])
  const activeSection = useActiveSection(sectionIds)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMobileOpen])

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId)
    if (!target) return

    event.preventDefault()
    setIsMobileOpen(false)
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', `#${targetId}`)
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-lg bg-gradient-accent px-4 py-2 text-sm font-medium text-white shadow-glow focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>

      <header
        className={[
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          isScrolled || isMobileOpen
            ? 'border-b border-line bg-canvas/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        ].join(' ')}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Brand mark */}
          <a
            href={brandHref}
            onClick={(event) => {
              const targetId = brandHref.startsWith('#') ? brandHref.slice(1) : ''
              if (targetId && document.getElementById(targetId)) {
                handleNavClick(event, targetId)
              } else if (brandHref === '#top') {
                event.preventDefault()
                setIsMobileOpen(false)
                window.scrollTo({
                  top: 0,
                  behavior: prefersReducedMotion ? 'auto' : 'smooth',
                })
              }
            }}
            className="group inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-indigo"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-accent text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.7)] transition-transform duration-200 group-hover:scale-105">
              <Code2 aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-ink sm:text-[15px]">
              {brandLabel}
            </span>
          </a>

          {/* Desktop navigation */}
          {items.length > 0 ? (
            <nav aria-label="Primary navigation" className="hidden lg:block">
              <ul className="flex items-center gap-1 rounded-full border border-line bg-surface/70 p-1 backdrop-blur-md">
                {items.map((item) => {
                  const isActive = activeSection === item.id

                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(event) => handleNavClick(event, item.id)}
                        className={[
                          'relative inline-flex items-center rounded-full px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 xl:px-3',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo',
                          isActive ? 'text-white' : 'text-ink-muted hover:text-ink',
                        ].join(' ')}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="navbar-active-pill"
                            aria-hidden="true"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                            className="absolute inset-0 -z-10 rounded-full bg-gradient-accent opacity-90 shadow-[0_4px_16px_-4px_rgba(99,102,241,0.55)]"
                          />
                        ) : null}
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ) : null}

          {/* Desktop right-side social links (shown at xl so 8 nav links stay uncrowded at 1024px) */}
          {socials.length > 0 ? (
            <div className="hidden xl:block">
              <SocialLinks links={socials} size="sm" ariaLabel="Header social links" />
            </div>
          ) : null}

          {/* Mobile menu toggle */}
          {items.length > 0 ? (
            <button
              type="button"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileOpen}
              aria-controls={MOBILE_MENU_ID}
              onClick={() => setIsMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface/80 text-ink-secondary transition-colors duration-200 hover:border-line-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo lg:hidden"
            >
              {isMobileOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          ) : null}
        </div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {isMobileOpen && items.length > 0 ? (
            <motion.nav
              id={MOBILE_MENU_ID}
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0 } : { duration: 0.24, ease: 'easeOut' }
              }
              className="overflow-hidden border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
            >
              <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
                {items.map((item) => {
                  const isActive = activeSection === item.id

                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(event) => handleNavClick(event, item.id)}
                        className={[
                          'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo',
                          isActive
                            ? 'border border-accent-indigo/35 bg-accent-indigo/15 text-white'
                            : 'text-ink-secondary hover:bg-surface hover:text-ink',
                        ].join(' ')}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-gradient-accent"
                          />
                        ) : null}
                      </a>
                    </li>
                  )
                })}
              </ul>
              {socials.length > 0 ? (
                <div className="mx-auto max-w-6xl border-t border-line/60 px-4 pt-3 pb-4 sm:px-6">
                  <SocialLinks
                    links={socials}
                    size="sm"
                    showLabels
                    ariaLabel="Mobile menu social links"
                  />
                </div>
              ) : null}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  )
}
