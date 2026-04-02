import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

export default function CertificationsSection({ certifications }) {
  return (
    <section id="certifications" className="section-wrapper">
      <SectionHeading
        eyebrow="Certifications"
        title="Credentials"
        subtitle="Validated learning milestones across cloud, software engineering, and frontend craft."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {certifications.map((item, index) => (
          <motion.article
            key={item}
            initial={{ opacity: 0, rotateX: -10, y: 15 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass-panel rounded-2xl p-6"
          >
            <p className="text-lg font-semibold text-white">{item}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
