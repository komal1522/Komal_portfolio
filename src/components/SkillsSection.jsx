import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

export default function SkillsSection({ skills }) {
  const groups = Object.entries(skills)

  return (
    <section id="skills" className="section-wrapper">
      <SectionHeading
        eyebrow="Skills"
        title="Toolkit & Core Strengths"
        subtitle="A balanced stack across product design, frontend engineering, and practical AI deployment."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {groups.map(([category, stack], index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-panel rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white">{category}</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {stack.map((skill) => (
                <motion.span
                  key={`${category}-${skill}`}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="rounded-full border border-red-200/20 bg-red-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-zinc-100"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
