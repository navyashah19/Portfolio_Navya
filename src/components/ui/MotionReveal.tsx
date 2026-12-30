import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none'

export interface MotionRevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'whileInView'> {
  children: ReactNode
  direction?: RevealDirection
  distance?: number
  delay?: number
  duration?: number
  /** Percentage of the element that must enter the viewport before revealing. */
  amount?: 'some' | 'all' | number
  /** Animate immediately on mount rather than waiting for scroll intersection. */
  immediate?: boolean
}

function getOffset(direction: RevealDirection, distance: number): { x: number; y: number } {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance }
    case 'down':
      return { x: 0, y: -distance }
    case 'left':
      return { x: distance, y: 0 }
    case 'right':
      return { x: -distance, y: 0 }
    case 'none':
      return { x: 0, y: 0 }
  }
}

const EASE_OUT_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function MotionReveal({
  children,
  direction = 'up',
  distance = 20,
  delay = 0,
  duration = 0.5,
  amount = 0.15,
  immediate = false,
  className = '',
  ...rest
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const offset = prefersReducedMotion ? { x: 0, y: 0 } : getOffset(direction, distance)

  const initialState = prefersReducedMotion
    ? { opacity: 1, x: 0, y: 0 }
    : { opacity: 0, x: offset.x, y: offset.y }

  const visibleState = { opacity: 1, x: 0, y: 0 }

  return (
    <motion.div
      initial={initialState}
      animate={immediate ? visibleState : undefined}
      whileInView={immediate ? undefined : visibleState}
      viewport={immediate ? undefined : { once: true, amount }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration, delay, ease: EASE_OUT_SMOOTH }
      }
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
