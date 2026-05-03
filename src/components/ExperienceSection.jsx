import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

export default function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section-wrapper">
      <SectionHeading
        eyebrow="Experience"
        title="Professional Journey"
        subtitle="Timeline-driven impact with scalable AI systems and production-grade integrations."
      />

      <div className="relative pl-10">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute left-3 top-0 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent shadow-glow"
        />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative rounded-3xl p-8"
        >
          <div className="absolute -left-[2.15rem] top-10 h-4 w-4 rounded-full bg-ember shadow-glow" />
          <p className="text-xs uppercase tracking-[0.22em] text-glow/90">{experience.duration}</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{experience.company}</h3>
          <ul className="mt-6 grid gap-3 text-sm text-zinc-300 sm:text-base">
            {experience.highlights.map((point) => (
              <li key={point} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
