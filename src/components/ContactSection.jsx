import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import SectionHeading from './SectionHeading'

export default function ContactSection({ personal }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const githubId = personal.github.replace('https://github.com/', '@')
  const linkedinId = personal.linkedin.replace('https://www.linkedin.com/', '')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'Guest'}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section-wrapper pb-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Meaningful"
        subtitle="Open to AI/ML and frontend opportunities, collaborations, and freelance projects."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="grid gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-300/40"
              required
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder="Your Email"
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-300/40"
              required
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Your Message"
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-red-300/40"
              required
            />
            <button type="submit" className="glow-button mt-2 w-fit">
              Send Message
            </button>
          </div>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8"
        >
          <div className="space-y-4 text-sm text-zinc-300">
            <p>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-red-300">Phone</span>
              {personal.phone}
            </p>
            <p>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-red-300">Email</span>
              {personal.email}
            </p>
            <p>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-red-300">Location</span>
              {personal.location}
            </p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.35 }}
            >
              <span className="block text-[11px] uppercase tracking-[0.18em] text-red-300">GitHub ID</span>
              <motion.a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="inline-block transition hover:text-white hover:underline"
              >
                {githubId}
              </motion.a>
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.35 }}
            >
              <span className="block text-[11px] uppercase tracking-[0.18em] text-red-300">LinkedIn ID</span>
              <motion.a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="inline-block transition hover:text-white hover:underline"
              >
                {linkedinId}
              </motion.a>
            </motion.p>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:border-red-300/40 hover:shadow-glow"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:border-red-300/40 hover:shadow-glow"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
