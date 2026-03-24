import { motion } from "framer-motion"
import { skills } from "../data/skills"

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
})

export default function About() {
  return (
    <section id="about" className="border-t border-dark-500">
      <div className="section-wrap grid grid-cols-1 md:grid-cols-[180px_1fr] gap-16 md:gap-24 items-start">

        <motion.div
          {...reveal(0)}
          className="font-display text-[96px] leading-none text-accent/[0.06] md:sticky md:top-32 select-none"
        >
          01
        </motion.div>

        <div>
          <motion.div {...reveal(0.1)} className="section-label">About me</motion.div>
          <motion.h2 {...reveal(0.2)} className="section-title">
            WHO<br />I AM.
          </motion.h2>

          <motion.p {...reveal(0.3)} className="text-[15px] leading-[1.9] text-white max-w-[560px] mb-12">
            I am a{" "}
            <span className="text-[#F0EDE8] font-medium">Software Developer</span> and{" "}
            <span className="text-[#F0EDE8] font-medium">Graphic Designer</span> — fresh graduate
            passionate about building things that matter. I specialize in{" "}
            <span className="text-[#F0EDE8] font-medium">React</span>,{" "}
            <span className="text-[#F0EDE8] font-medium">Python</span>, and{" "}
            <span className="text-[#F0EDE8] font-medium">Machine Learning</span>, with a sharp eye
            for design that makes technology feel human. Currently exploring the frontier of{" "}
            <span className="text-[#F0EDE8] font-medium">AI integration</span> and intelligent systems.
          </motion.p>

          <motion.div
            {...reveal(0.4)}
            className="grid grid-cols-2 md:grid-cols-3 border border-dark-500 divide-y divide-dark-500"
          >
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.07 }}
                className="group p-5 bg-dark-800 hover:bg-dark-700 transition-colors duration-200 border-r border-dark-500 cursor-default"
              >
                <div className="text-xl mb-3">{skill.icon}</div>
                <div className="font-mono text-[11px] tracking-[1px] text-[#F0EDE8] font-medium mb-1">
                  {skill.name}
                </div>
                <div className="font-mono text-[9px] tracking-[1px] text-accent uppercase">
                  {skill.level}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
