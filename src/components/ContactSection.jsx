import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { SiNetlify } from 'react-icons/si'
import SectionHeading from './SectionHeading'

function ContactRow({ icon: Icon, label, href, children }) {
  const body = href ? (
    <a
      href={href}
      className="text-sm text-mist transition hover:text-glow hover:underline"
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  ) : (
    <span className="text-sm text-mist">{children}</span>
  )

  return (
    <div className="flex gap-4">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-glow"
        aria-hidden
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-accent/90">{label}</span>
        <div className="mt-1 break-words">{body}</div>
      </div>
    </div>
  )
}

export default function ContactSection({ personal }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sendStatus, setSendStatus] = useState('idle')
  const [sendError, setSendError] = useState('')
  const githubId = personal.github.replace('https://github.com/', '@')
  const linkedinId = personal.linkedin.replace('https://www.linkedin.com/', '')
  const netlifyLabel = personal.netlify.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const telHref = `tel:${personal.phone.replace(/\D/g, '')}`

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (sendStatus !== 'idle') setSendStatus('idle')
    if (sendError) setSendError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSendError('')
    setSendStatus('loading')

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio inquiry from ${form.name}`,
          _replyto: form.email,
          _captcha: 'false',
        }),
      })

      const data = await res.json().catch(() => ({}))
      const ok = res.ok && (data.success === true || data.success === 'true')

      if (ok) {
        setSendStatus('success')
        setForm({ name: '', email: '', message: '' })
        return
      }

      const msg =
        typeof data.message === 'string' ? data.message : 'Something went wrong. Please try again.'
      setSendStatus('error')
      setSendError(msg)
    } catch {
      setSendStatus('error')
      setSendError('Network error. Check your connection or email me directly.')
    }
  }

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'Guest'}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nReply email: ${form.email}`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section-wrapper pb-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Meaningful"
        subtitle="Open to AI/ML and frontend opportunities, collaborations, and freelance projects."
      />

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <p className="mb-5 text-sm text-mist/75">
            Your message is sent straight to{' '}
            <span className="text-glow/95">{personal.email}</span> — no extra
            steps after you click send.
          </p>
          <div className="grid gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="rounded-xl border border-white/10 bg-night/40 px-4 py-3 text-sm text-mist outline-none transition focus:border-primary/50"
              required
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder="Your Email"
              className="rounded-xl border border-white/10 bg-night/40 px-4 py-3 text-sm text-mist outline-none transition focus:border-primary/50"
              required
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Your Message"
              className="rounded-xl border border-white/10 bg-night/40 px-4 py-3 text-sm text-mist outline-none transition focus:border-primary/50"
              required
            />
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="submit"
                disabled={sendStatus === 'loading'}
                className="glow-button w-fit disabled:pointer-events-none disabled:opacity-60"
              >
                {sendStatus === 'loading' ? 'Sending…' : 'Send Message'}
              </button>
              {sendStatus === 'success' ? (
                <p className="text-sm text-glow" role="status">
                  Thanks — your message was sent. I&apos;ll get back to you soon.
                </p>
              ) : null}
              {sendStatus === 'error' ? (
                <div
                  className="flex flex-col gap-2 rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm text-mist"
                  role="alert"
                >
                  <span>{sendError}</span>
                  <button
                    type="button"
                    onClick={mailtoFallback}
                    className="w-fit text-left text-glow underline decoration-glow/50 underline-offset-2 hover:text-mist"
                  >
                    Open in your email app instead
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="glass-panel flex flex-col rounded-3xl p-6 sm:p-8"
        >
          <p className="mb-6 text-sm leading-relaxed text-mist/80">
            Prefer another channel? Use the details below — phone and email are one tap on mobile.
          </p>

          <div className="grid flex-1 grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
            <div className="flex flex-col gap-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-glow/90">Direct</h3>
              <ContactRow icon={FaPhone} label="Phone" href={telHref}>
                {personal.phone}
              </ContactRow>
              <ContactRow icon={FaEnvelope} label="Email" href={`mailto:${personal.email}`}>
                {personal.email}
              </ContactRow>
              <ContactRow icon={FaMapMarkerAlt} label="Location">
                {personal.location}
              </ContactRow>
            </div>

            <div className="flex flex-col gap-5 border-t border-white/10 pt-6 sm:border-l sm:border-t-0 sm:border-white/10 sm:pl-6 sm:pt-0 lg:pl-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-glow/90">Online</h3>
              <ContactRow icon={FaGithub} label="GitHub" href={personal.github}>
                {githubId}
              </ContactRow>
              <ContactRow icon={FaLinkedin} label="LinkedIn" href={personal.linkedin}>
                {linkedinId}
              </ContactRow>
              <ContactRow icon={SiNetlify} label="Netlify" href={personal.netlify}>
                {netlifyLabel}
              </ContactRow>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-accent/90 sm:text-left">
              Quick open
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-mist transition hover:border-primary/45 hover:text-primary hover:shadow-glow"
                aria-label="Open GitHub profile"
              >
                <FaGithub className="h-5 w-5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-mist transition hover:border-primary/45 hover:text-primary hover:shadow-glow"
                aria-label="Open LinkedIn profile"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a
                href={personal.netlify}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-mist transition hover:border-primary/45 hover:text-glow hover:shadow-glow"
                aria-label="Open Netlify site"
              >
                <SiNetlify className="h-5 w-5" />
              </a>
              <a
                href={telHref}
                className="rounded-full border border-white/10 bg-white/5 p-3 text-mist transition hover:border-primary/45 hover:text-glow hover:shadow-glow"
                aria-label="Call phone number"
              >
                <FaPhone className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="rounded-full border border-white/10 bg-white/5 p-3 text-mist transition hover:border-primary/45 hover:text-glow hover:shadow-glow"
                aria-label="Send email"
              >
                <FaEnvelope className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
