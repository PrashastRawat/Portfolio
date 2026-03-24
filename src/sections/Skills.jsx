import { motion } from "framer-motion"
import { skills } from "../data/skills"

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
})

export default function Skills() {
  return (
    <section id="skills" className="border-t border-dark-500">
      <div className="section-wrap">
        <motion.div {...reveal(0.1)} className="section-label">Tech stack</motion.div>
        <motion.h2  {...reveal(0.2)} className="section-title">SKILLS.</motion.h2>

        <motion.div
          {...reveal(0.3)}
          className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 border border-dark-500 divide-x divide-dark-500 mt-12"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="group flex flex-col items-center gap-3 py-8 px-3 bg-dark-800 hover:bg-dark-700 transition-colors duration-200 cursor-default"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="font-mono text-[9px] tracking-[2px] uppercase text-white group-hover:text-accent transition-colors duration-200 text-center">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
