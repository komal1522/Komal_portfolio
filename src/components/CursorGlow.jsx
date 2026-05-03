import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export default function CursorGlow() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 140, damping: 20 })
  const smoothY = useSpring(y, { stiffness: 140, damping: 20 })

  useEffect(() => {
    const handleMove = (event) => {
      x.set(event.clientX - 100)
      y.set(event.clientY - 100)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [x, y])

  return (
    <motion.div
      aria-hidden
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 z-10 h-52 w-52 rounded-full bg-gradient-to-br from-primary/25 via-accent/15 to-glow/20 blur-[70px]"
    />
  )
}
