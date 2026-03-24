import { motion } from "framer-motion"
import { FiGithub, FiLinkedin } from "react-icons/fi"
import { SiLeetcode } from "react-icons/si"
import prashastImg from "../assets/images/prashast.png"

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
})

const socials = [
  { icon: <FiGithub size={15} />,   label: "GitHub",   href: "https://github.com/prashastrawat" },
  { icon: <FiLinkedin size={15} />, label: "LinkedIn", href: "https://www.linkedin.com/in/prashast-rawat-7283a1308/" },
  { icon: <SiLeetcode size={15} />, label: "LeetCode", href: "https://leetcode.com/u/prashastrawat/" },
]

const arcTicks = [
  [152,102,144,93],[193,84,189,73],[230,78,230,66],[267,84,271,73],[308,102,316,93]
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-dark-900 grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-12"
    >
      {/* Giant bg text */}
      <span className="absolute font-display text-[38vw] text-accent/[0.03] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none select-none leading-none tracking-tighter">
        PR
      </span>

      {/* Sweeping scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent pointer-events-none"
        initial={{ top: "-2px", opacity: 0 }}
        animate={{ top: "102%", opacity: [0, 0.5, 0.5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      {/* Corner brackets */}
      {[
        "top-[76px] left-6 md:left-12",
        "top-[76px] right-6 md:right-12 scale-x-[-1]",
        "bottom-6 left-6 md:left-12 scale-y-[-1]",
        "bottom-6 right-6 md:right-12 scale-[-1]",
      ].map((pos, i) => (
        <span key={i} className={"absolute w-7 h-7 pointer-events-none " + pos}>
          <span className="absolute top-0 left-0 w-full h-px bg-accent/30" />
          <span className="absolute top-0 left-0 w-px h-full bg-accent/30" />
        </span>
      ))}

      {/* LEFT — text */}
      <div className="relative z-10 flex flex-col justify-center h-full pt-24 pb-16 md:py-0">
        <motion.div {...fadeUp(0.2)} className="section-label mb-6">
          <span className="w-2 h-2 rounded-full bg-accent animate-[pulseDot_2s_ease_infinite]" />
          Available for work
        </motion.div>

        <motion.h1
          {...fadeUp(0.35)}
          className="font-display text-[clamp(64px,9vw,112px)] leading-[0.88] tracking-[3px] mb-5"
        >
          PRASHAST
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #FF3D00" }}>
            RAWAT
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.5)} className="font-mono text-[11px] tracking-[3px] uppercase text-white mb-5">
          Software Developer <span className="text-accent">/</span> Graphic Designer
        </motion.p>

        <motion.p {...fadeUp(0.6)} className="text-[15px] leading-[1.85] text-white max-w-[400px] mb-9">
          Fresh graduate building intelligent products with{" "}
          <span className="text-[#F0EDE8] font-medium">React</span>,{" "}
          <span className="text-[#F0EDE8] font-medium">Python</span> and{" "}
          <span className="text-[#F0EDE8] font-medium">Machine Learning</span>.
          Based in India — open to global opportunities.
        </motion.p>

        <motion.div {...fadeUp(0.7)} className="flex flex-wrap gap-4 mb-10">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact"  className="btn-outline">Contact Me</a>
        </motion.div>

        <motion.div {...fadeUp(0.85)} className="flex items-center gap-7">
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 font-mono text-[10px] tracking-[2px] uppercase text-white hover:text-accent transition-colors duration-200"
            >
              <span className="w-5 h-px bg-current transition-all duration-200 group-hover:w-8" />
              {s.icon}
              {s.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* RIGHT — photo + cyber HUD */}
      <motion.div
        {...fadeUp(0.4)}
        className="relative hidden md:flex items-end justify-center h-full"
      >
        <div className="group relative w-full max-w-[460px] h-[50%] cursor-crosshair">

          {/* Orange accent block */}
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent z-0 transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-2" />

          {/* Grid overlay on hover */}
          <div
            className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,61,0,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,61,0,0.05) 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Photo */}
          <img
            src={prashastImg}
            alt="Prashast Rawat"
            className="absolute bottom-0 left-0 right-0 w-full h-full object-cover object-[center_20%] z-10 transition-all duration-500 group-hover:brightness-75"
            style={{ mixBlendMode: "lighten" }}
          />

          {/* CYBER HUD */}
          <div className="absolute inset-0 z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">

            {/* Helmet SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 460 560" fill="none">
              <path d="M70 270 Q70 90 230 72 Q390 90 390 270"
                stroke="#FF3D00" strokeWidth="1" strokeDasharray="4 4" opacity="0.6"/>
              <path d="M118 282 Q118 152 230 138 Q342 152 342 282"
                stroke="#FF3D00" strokeWidth="1.5" opacity="0.85"/>
              <path d="M118 300 L98 332 L90 410 Q90 452 230 462 Q370 452 370 410 L362 332 L342 300"
                stroke="#FF3D00" strokeWidth="1" opacity="0.5"/>
              <line x1="108" y1="330" x2="352" y2="330" stroke="#FF3D00" strokeWidth="0.5" opacity="0.2" strokeDasharray="3 6"/>
              <line x1="100" y1="365" x2="360" y2="365" stroke="#FF3D00" strokeWidth="0.5" opacity="0.2" strokeDasharray="3 6"/>
              <line x1="93"  y1="398" x2="367" y2="398" stroke="#FF3D00" strokeWidth="0.5" opacity="0.15" strokeDasharray="3 6"/>
              <path d="M148 238 Q230 222 312 238"
                stroke="#FF3D00" strokeWidth="2.5" opacity="0.9" strokeLinecap="round"/>
              <path d="M155 250 Q230 236 305 250"
                stroke="#FF6B35" strokeWidth="1" opacity="0.45" strokeLinecap="round"/>
              <path d="M70 270 L50 250 L40 305 L56 354 L70 330"
                stroke="#FF3D00" strokeWidth="1" opacity="0.6"/>
              <path d="M390 270 L410 250 L420 305 L404 354 L390 330"
                stroke="#FF3D00" strokeWidth="1" opacity="0.6"/>
              <line x1="230" y1="72" x2="230" y2="44" stroke="#FF3D00" strokeWidth="1" opacity="0.5"/>
              <circle cx="230" cy="40" r="3" fill="#FF3D00" opacity="0.9"/>
              <circle cx="230" cy="40" r="7" stroke="#FF3D00" strokeWidth="0.5" opacity="0.4"/>
              {arcTicks.map(([x1,y1,x2,y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#FF3D00" strokeWidth="1" opacity="0.6"/>
              ))}
            </svg>

            {/* Scan line */}
            <motion.div
              className="absolute left-[15%] w-[70%] h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              style={{ boxShadow: "0 0 10px #FF3D00" }}
              animate={{ top: ["15%", "78%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
            />

            {/* HUD corner brackets */}
            {[
              "top-[14%] left-[5%]",
              "top-[14%] right-[5%] scale-x-[-1]",
              "bottom-[5%] left-[5%] scale-y-[-1]",
              "bottom-[5%] right-[5%] scale-[-1]",
            ].map((pos, i) => (
              <span key={i} className={"absolute w-5 h-5 " + pos}>
                <span className="absolute top-0 left-0 w-full h-[1.5px] bg-accent shadow-[0_0_6px_#FF3D00]" />
                <span className="absolute top-0 left-0 w-[1.5px] h-full bg-accent shadow-[0_0_6px_#FF3D00]" />
              </span>
            ))}

            {/* Reticle */}
            <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-28 h-28">
              <motion.div
                className="absolute inset-0 rounded-full border border-accent"
                style={{ boxShadow: "0 0 16px rgba(255,61,0,0.3), inset 0 0 16px rgba(255,61,0,0.1)" }}
                animate={{ scale: [1, 1.04, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute -inset-4 rounded-full border border-accent/30"
                animate={{ scale: [1, 1.03, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              />
              <span className="absolute top-1/2 left-0 right-0 h-px bg-accent shadow-[0_0_6px_#FF3D00] -translate-y-1/2" />
              <span className="absolute left-1/2 top-0 bottom-0 w-px bg-accent shadow-[0_0_6px_#FF3D00] -translate-x-1/2" />
            </div>

            {/* Data readouts */}
            <div
              className="absolute top-[18%] left-[7%] font-mono text-[8px] tracking-[2px] uppercase text-accent leading-[1.9]"
              style={{ textShadow: "0 0 10px #FF3D00" }}
            >
              ID: PR-001<br />
              STATUS: ONLINE<br />
              ROLE: DEV<br />
              LEVEL: 98%
            </div>
            <div
              className="absolute top-[18%] right-[7%] font-mono text-[8px] tracking-[2px] uppercase text-accent leading-[1.9] text-right"
              style={{ textShadow: "0 0 10px #FF3D00" }}
            >
              REACT OK<br />
              PYTHON OK<br />
              ML OK<br />
              AI OK
            </div>
            <div
              className="absolute bottom-[7%] left-1/2 -translate-x-1/2 font-mono text-[8px] tracking-[3px] uppercase text-accent whitespace-nowrap"
              style={{ textShadow: "0 0 10px #FF3D00" }}
            >
              TARGETING LOCKED
            </div>
          </div>

          {/* Vertical label */}
          <span className="absolute right-[-18px] top-1/3 font-mono text-[8px] tracking-[4px] uppercase text-accent/30 [writing-mode:vertical-rl] z-40">
            Developer / Designer
          </span>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        {...fadeUp(1.1)}
        className="absolute bottom-7 left-6 md:left-12 flex items-center gap-3 z-10"
      >
        <span className="font-mono text-[9px] tracking-[3px] uppercase text-white">Scroll</span>
        <span className="relative w-10 h-px bg-[#222] overflow-hidden">
          <motion.span
            className="absolute top-0 left-0 h-full w-full bg-accent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  )
}
