import { motion, useScroll, useTransform } from 'framer-motion'

export default function AnimatedBackground() {
  const { scrollYProgress } = useScroll()
  const yOne = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const yTwo = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const yThree = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <motion.div
        style={{ y: yOne }}
        className="absolute -left-28 top-24 h-96 w-96 rounded-full bg-primary/25 blur-[100px]"
      />
      <motion.div
        style={{ y: yTwo }}
        className="absolute -right-16 top-1/3 h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-[110px]"
      />
      <motion.div
        style={{ y: yThree }}
        className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-glow/20 blur-[95px]"
      />
      <div className="absolute inset-0 bg-aurora-mesh animate-aurora" />
      <div className="absolute inset-0 bg-radial-cinematic opacity-80" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(226,232,240,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.03)_1px,transparent_1px)] bg-[size:80px_80px] opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-transparent to-night/90" />
    </div>
  )
}
