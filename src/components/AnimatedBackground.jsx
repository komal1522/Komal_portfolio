import { motion, useScroll, useTransform } from 'framer-motion'

export default function AnimatedBackground() {
  const { scrollYProgress } = useScroll()
  const yOne = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const yTwo = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <motion.div
        style={{ y: yOne }}
        className="absolute -left-28 top-24 h-96 w-96 rounded-full bg-ember/20 blur-[100px]"
      />
      <motion.div
        style={{ y: yTwo }}
        className="absolute -right-16 top-1/3 h-[26rem] w-[26rem] rounded-full bg-rose-500/20 blur-[110px]"
      />
      <div className="absolute inset-0 bg-radial-cinematic" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px] opacity-40" />
    </div>
  )
}
