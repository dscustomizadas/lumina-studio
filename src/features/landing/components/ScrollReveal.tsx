import type { PropsWithChildren } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type ScrollRevealProps = PropsWithChildren<{
  className?: string
}>

function ScrollReveal({ children, className }: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const shouldAnimate = prefersReducedMotion === false

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 1, y: 10 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.16 }}
      transition={
        shouldAnimate
          ? { duration: 0.42, ease: 'easeOut' }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
