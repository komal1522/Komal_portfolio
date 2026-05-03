import { motion, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'
import useTypewriter from '../hooks/useTypewriter'

export default function HeroSection({ personal, heroLines, profileImage }) {
  const typedText = useTypewriter(heroLines)
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 600], [0, 90])
  const [photoBroken, setPhotoBroken] = useState(false)

  return (
    <section id="home" className="section-wrapper flex min-h-screen items-center py-16">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-emberSoft/95">
            {personal.location}
          </p>
          <h1 className="text-4xl font-black leading-tight text-mist sm:text-6xl">
            {typedText}
            <span className="ml-1 inline-block h-10 w-[3px] animate-pulse bg-ember align-middle sm:h-14" />
          </h1>
          <p className="mt-6 max-w-xl text-base text-zinc-300 sm:text-lg">{personal.role}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="glow-button">
              View Projects
            </a>
            <a
              href="/Komal_Singh_Resume.pdf"
              className="rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-mist transition hover:bg-primary/20 hover:shadow-glow"
              download="Komal_Singh_Resume.pdf"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div style={{ y: imageY }} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-primary/45 via-accent/35 to-glow/30 blur-2xl" />
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass-panel relative overflow-hidden rounded-[2rem] p-2 shadow-glow"
          >
            {!photoBroken ? (
              <img
                src={profileImage}
                alt="Komal Singh"
                className="h-[29rem] w-full rounded-[1.5rem] object-cover object-top"
                onError={() => setPhotoBroken(true)}
              />
            ) : (
              <div className="flex h-[29rem] w-full items-center justify-center rounded-[1.5rem] bg-gradient-to-b from-zinc-900 to-black text-5xl font-black text-ember">
                KS
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
