import { useEffect, useState } from 'react'

export interface UseActiveSectionOptions {
  /** Margin around the viewport root used to trigger active state changes. */
  rootMargin?: string
  /** Visibility ratios that trigger the observer callback. */
  threshold?: number | number[]
  /** Fallback section id used before any intersection is observed. */
  initialSection?: string
}

/**
 * Tracks which section element matching the provided IDs is currently active
 * in the viewport using IntersectionObserver.
 */
export function useActiveSection(
  sectionIds: readonly string[],
  options: UseActiveSectionOptions = {},
): string {
  const {
    rootMargin = '-20% 0px -55% 0px',
    threshold = [0, 0.25, 0.5, 0.75],
    initialSection,
  } = options

  const idsKey = sectionIds.join('|')
  const thresholdKey = Array.isArray(threshold) ? threshold.join(',') : String(threshold)

  const [activeSection, setActiveSection] = useState<string>(
    () => initialSection ?? sectionIds[0] ?? '',
  )

  useEffect(() => {
    if (typeof window === 'undefined' || !idsKey) return

    const ids = idsKey.split('|').filter(Boolean)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const visibleRatios = new Map<string, number>()

    const parsedThreshold = thresholdKey.includes(',')
      ? thresholdKey.split(',').map(Number)
      : Number(thresholdKey)

    const pickActiveSection = () => {
      let bestId = ''
      let bestRatio = -1

      for (const id of ids) {
        const ratio = visibleRatios.get(id) ?? 0
        if (ratio > bestRatio && ratio > 0) {
          bestRatio = ratio
          bestId = id
        }
      }

      if (bestId) {
        setActiveSection(bestId)
        return
      }

      // Near the top of the page, default to the first tracked section.
      if (window.scrollY < 80) {
        setActiveSection(ids[0])
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const targetId = entry.target.id
          if (!targetId) continue

          if (entry.isIntersecting) {
            visibleRatios.set(targetId, entry.intersectionRatio)
          } else {
            visibleRatios.delete(targetId)
          }
        }

        pickActiveSection()
      },
      { rootMargin, threshold: parsedThreshold },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    const handleScrollBoundary = () => {
      const scrollBottom = window.innerHeight + window.scrollY
      const pageHeight = document.documentElement.scrollHeight

      if (pageHeight - scrollBottom <= 4) {
        setActiveSection(ids[ids.length - 1])
      } else if (window.scrollY < 80) {
        setActiveSection(ids[0])
      }
    }

    window.addEventListener('scroll', handleScrollBoundary, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollBoundary)
    }
  }, [idsKey, rootMargin, thresholdKey])

  return activeSection
}
