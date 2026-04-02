import { motion } from 'framer-motion'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ name }) {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-4 z-30 mx-auto mt-4 w-[95%] max-w-6xl rounded-full border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-xl sm:px-6"
    >
      <nav className="flex items-center justify-between gap-4">
        <a href="#home" className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
          {name}
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-zinc-300 transition hover:text-emberSoft"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
