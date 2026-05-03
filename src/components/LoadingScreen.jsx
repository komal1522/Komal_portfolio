import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-night"
    >
      <motion.div
        initial={{ opacity: 0.4, scale: 0.85 }}
        animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.08, 0.85] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="bg-gradient-to-br from-primary via-accent to-glow bg-clip-text text-4xl font-black uppercase tracking-[0.34em] text-transparent sm:text-6xl"
      >
        K
      </motion.div>
    </motion.div>
  )
}
