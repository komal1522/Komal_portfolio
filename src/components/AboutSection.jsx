import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

export default function AboutSection({ summary, stats }) {
  return (
    <section id="about" className="section-wrapper pt-12">
      <SectionHeading eyebrow="About" title="Crafting intelligent, user-first products" subtitle={summary} />
      <div className="grid gap-6 sm:grid-cols-3">
        {stats.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-panel rounded-2xl p-7"
          >
            <p className="text-3xl font-extrabold text-white sm:text-4xl">{item.value}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-400">{item.label}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
