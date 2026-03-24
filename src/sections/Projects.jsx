import { motion } from "framer-motion"
import { FiGithub, FiExternalLink } from "react-icons/fi"
import { projects } from "../data/projects"

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
})

export default function Projects() {
  return (
    <section id="projects" className="border-t border-dark-500">
      <div className="section-wrap">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <motion.div {...reveal(0.1)} className="section-label">Selected work</motion.div>
            <motion.h2 {...reveal(0.2)} className="section-title">PROJECTS.</motion.h2>
          </div>
          <motion.span
            {...reveal(0)}
            className="font-display text-[80px] leading-none text-accent/[0.06] select-none hidden md:block"
          >
            04
          </motion.span>
        </div>

        <motion.div
          {...reveal(0.3)}
          className="grid grid-cols-1 md:grid-cols-2 border border-dark-500"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="group relative p-8 md:p-10 bg-dark-800 hover:bg-dark-700 transition-colors duration-300 overflow-hidden border-b border-r border-dark-500"
            >
              <span className="absolute top-0 left-0 w-[2px] h-0 bg-accent group-hover:h-full transition-all duration-500" />

              <div className="font-display text-[44px] leading-none text-accent/[0.12] mb-3 group-hover:text-accent/20 transition-colors">
                {project.id}
              </div>

              <h3 className="font-display text-[22px] tracking-[1px] text-[#F0EDE8] mb-3 leading-tight">
                {project.title.toUpperCase()}
              </h3>

              <p className="text-[13px] leading-[1.75] text-white mb-5">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="font-mono text-[9px] tracking-[1px] uppercase px-2 py-1 border border-dark-500 text-white group-hover:border-accent/30 group-hover:text-accent/70 transition-all duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 font-mono text-[10px] tracking-[2px] uppercase text-white hover:text-accent transition-colors duration-200"
                  >
                    <FiGithub size={13} /> GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 font-mono text-[10px] tracking-[2px] uppercase text-white hover:text-accent transition-colors duration-200"
                  >
                    <FiExternalLink size={13} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
