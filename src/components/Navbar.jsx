import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiGithub, FiLinkedin, FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi"

const links = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Design",   href: "#design"   },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
]

export default function Navbar({ dark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map(l => l.href.replace("#", ""))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300 ${
          scrolled
            ? "bg-dark-900/90 backdrop-blur-md border-b border-dark-500"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <a
          href="#hero"
          onClick={() => handleNavClick("#hero")}
          className="font-display text-2xl tracking-[3px] text-[#F0EDE8] hover:text-accent transition-colors duration-200"
        >
          PR<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className={`font-mono text-[10px] tracking-[2px] uppercase transition-colors duration-200 relative ${
                  activeSection === link.href.replace("#", "")
                    ? "text-accent"
                    : "text-white hover:text-[#F0EDE8]"
                }`}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://github.com/prashastrawat"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-accent transition-colors duration-200"
          >
            <FiGithub size={17} />
          </a>
          <a
            href="https://linkedin.com/in/prashastrawat"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-accent transition-colors duration-200"
          >
            <FiLinkedin size={17} />
          </a>
          <button
            onClick={toggleDark}
            className="text-white hover:text-accent transition-colors duration-200"
            aria-label="Toggle dark mode"
          >
            {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>
        </div>

        <button
          className="md:hidden text-[#F0EDE8] hover:text-accent transition-colors"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[68px] left-0 right-0 z-40 bg-dark-900/95 backdrop-blur-md border-b border-dark-500 md:hidden"
          >
            <ul className="flex flex-col px-6 py-6 gap-6">
              {links.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`font-mono text-[11px] tracking-[3px] uppercase w-full text-left transition-colors duration-200 ${
                      activeSection === link.href.replace("#", "")
                        ? "text-accent"
                        : "text-[#888] hover:text-[#F0EDE8]"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="flex items-center gap-5 pt-2 border-t border-dark-500">
                <a href="https://github.com/prashastrawat" target="_blank" rel="noreferrer"
                   className="text-white hover:text-accent transition-colors">
                  <FiGithub size={17} />
                </a>
                <a href="https://www.linkedin.com/in/prashast-rawat-7283a1308/" target="_blank" rel="noreferrer"
                   className="text-white hover:text-accent transition-colors">
                  <FiLinkedin size={17} />
                </a>
                <button onClick={toggleDark} className="text-white hover:text-accent transition-colors">
                  {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
