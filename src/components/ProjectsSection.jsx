import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

export default function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="section-wrapper">
      <SectionHeading
        eyebrow="Projects"
        title="Featured Builds"
        subtitle="Netflix-inspired horizontal cards with immersive overlays and premium hover interactions."
      />
      <div className="-mx-4 overflow-x-auto px-4 pb-3">
        <div className="flex min-w-max gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="group relative h-[22rem] w-[19rem] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900 to-black p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/85" />
              <div className="relative z-10 flex h-full flex-col justify-end">
                <p className="text-[11px] uppercase tracking-[0.2em] text-red-300">{project.subtitle}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 text-sm text-zinc-300 opacity-90">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={`${project.title}-${tag}`}
                      className="rounded-full border border-red-300/20 bg-red-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-zinc-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="mt-5 w-fit rounded-full border border-red-300/30 bg-red-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition group-hover:bg-red-500/30"
                >
                  View Project
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
