import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

export default function EducationSection({ education }) {
  return (
    <section id="education" className="section-wrapper">
      <SectionHeading eyebrow="Education" title="Academic Foundation" />
      <motion.article
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="glass-panel rounded-3xl p-8"
      >
        <h3 className="text-2xl font-bold text-white">{education.college}</h3>
        <p className="mt-3 text-base text-zinc-200">{education.degree}</p>
        <p className="mt-2 text-sm uppercase tracking-[0.16em] text-primary/90">CGPA: {education.cgpa}</p>
      </motion.article>
    </section>
  )
}
