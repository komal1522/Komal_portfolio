import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { FaPaperPlane, FaRobot, FaTimes } from 'react-icons/fa'

const quickPrompts = [
  'Tell me about Komal',
  'What are her key skills?',
  'What projects has she built?',
  'Is she available for full-time roles?',
  'How can I contact her?',
]

function buildReply(text, portfolio) {
  const query = text.toLowerCase()
  const { personal, aboutSummary, experience, projects, skills, certifications, education, chatbotMeta } = portfolio

  if (
    query.includes('about') ||
    query.includes('introduce') ||
    query.includes('who is') ||
    query.includes('profile')
  ) {
    return `${personal.name} is an ${personal.role} based in ${personal.location}. ${aboutSummary}`
  }

  if (query.includes('skill') || query.includes('stack') || query.includes('technology')) {
    const skillSummary = Object.entries(skills)
      .map(([group, values]) => `${group}: ${values.join(', ')}`)
      .join(' | ')
    return `Her skill set includes ${skillSummary}.`
  }

  if (query.includes('project') || query.includes('portfolio') || query.includes('build')) {
    const projectSummary = projects
      .map((item) => `${item.title} (${item.subtitle})`)
      .join(', ')
    return `Key projects include ${projectSummary}. I can also describe any one project in detail if you mention its name.`
  }

  if (query.includes('experience') || query.includes('ampcus') || query.includes('timeline')) {
    return `${personal.name} is currently working at ${experience.company} (${experience.duration}) with focus on ${experience.highlights.join(' ')}`
  }

  if (
    query.includes('available') ||
    query.includes('availability') ||
    query.includes('full-time') ||
    query.includes('job')
  ) {
    return `She is open to ${chatbotMeta.workPreference} opportunities and currently has a ${chatbotMeta.availability}. Target roles: ${chatbotMeta.targetRoles.join(' and ')}.`
  }

  if (query.includes('achievement') || query.includes('hackathon') || query.includes('award')) {
    return `Notable achievement: ${chatbotMeta.achievements.join(', ')}.`
  }

  if (query.includes('education') || query.includes('college') || query.includes('cgpa')) {
    return `${education.degree} from ${education.college} with CGPA ${education.cgpa}.`
  }

  if (query.includes('certification') || query.includes('certified')) {
    return `Certifications include ${certifications.join(', ')}.`
  }

  if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('linkedin')) {
    return `You can contact her at ${personal.email} or ${personal.phone}. Profiles: GitHub ${personal.github} and LinkedIn ${personal.linkedin}.`
  }

  return `I can help with Komal's profile, skills, projects, experience, availability, education, certifications, and contact details. Please ask anything specific, and I will respond in a ${chatbotMeta.tone.toLowerCase()} way.`
}

export default function ChatbotWidget({ portfolio }) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isScrollingDown, setIsScrollingDown] = useState(false)
  const [showBackToTopOffset, setShowBackToTopOffset] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Hello, I am Komal's assistant. Ask me about her projects, experience, skills, or hiring availability.`,
    },
  ])

  const canSend = input.trim().length > 0

  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const currentY = window.scrollY
      const goingDown = currentY > lastY && currentY - lastY > 5
      const goingUp = currentY < lastY && lastY - currentY > 5

      if (goingDown) setIsScrollingDown(true)
      if (goingUp) setIsScrollingDown(false)
      if (currentY < 60) setIsScrollingDown(false)

      setShowBackToTopOffset(currentY > 600)
      lastY = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const panelVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 16, scale: 0.96 },
      visible: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: 14, scale: 0.96 },
    }),
    []
  )

  const submitQuestion = (rawText) => {
    const text = rawText.trim()
    if (!text) return

    const reply = buildReply(text, portfolio)
    setMessages((prev) => [...prev, { role: 'user', text }, { role: 'bot', text: reply }])
    setInput('')
  }

  return (
    <>
      <motion.button
        animate={{
          y: isScrollingDown && !isOpen ? 80 : 0,
          opacity: isScrollingDown && !isOpen ? 0.35 : 1,
          bottom: showBackToTopOffset ? 96 : 32,
        }}
        transition={{ type: 'spring', stiffness: 210, damping: 22 }}
        whileHover={{ scale: 1.08, opacity: 1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((value) => !value)}
        className="fixed left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-red-300/30 bg-black/80 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-glow backdrop-blur-xl sm:left-auto sm:right-5 sm:translate-x-0 md:right-6"
        aria-label="Open chatbot"
      >
        <FaRobot className="text-ember" />
        Ask with AI
      </motion.button>

      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.25 }}
            style={{ bottom: showBackToTopOffset ? 168 : 96 }}
            className="fixed left-1/2 z-50 flex h-[34rem] w-[min(92vw,24rem)] -translate-x-1/2 flex-col overflow-hidden rounded-3xl border border-white/15 bg-black/85 shadow-[0_0_40px_rgba(229,9,20,0.22)] backdrop-blur-2xl sm:left-auto sm:right-5 sm:translate-x-0 md:right-6"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-red-300">Komal AI Assistant</p>
                <p className="text-[11px] text-zinc-400">Formal + friendly profile guide</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-300 transition hover:text-white"
                aria-label="Close chatbot"
              >
                <FaTimes />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              <div className="mb-1 flex flex-wrap gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => submitQuestion(prompt)}
                    className="rounded-full border border-red-300/20 bg-red-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-zinc-100 transition hover:bg-red-500/20"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {messages.map((message, index) => (
                <motion.div
                  key={`${message.role}-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'ml-auto border border-red-300/30 bg-red-500/20 text-white'
                      : 'mr-auto border border-white/10 bg-white/[0.05] text-zinc-200'
                  }`}
                >
                  {message.text}
                </motion.div>
              ))}
            </div>

            <form
              className="flex items-center gap-2 border-t border-white/10 p-3"
              onSubmit={(event) => {
                event.preventDefault()
                submitQuestion(input)
              }}
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, skills, or availability..."
                className="w-full rounded-full border border-white/10 bg-black/45 px-4 py-2 text-sm text-white outline-none focus:border-red-300/40"
              />
              <button
                type="submit"
                disabled={!canSend}
                className="rounded-full border border-red-300/30 bg-red-500/20 p-3 text-ember transition enabled:hover:bg-red-500/35 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                <FaPaperPlane />
              </button>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  )
}
