import { FiGithub, FiLinkedin } from "react-icons/fi"
import { SiLeetcode } from "react-icons/si"

export default function Footer() {
  return (
    <footer className="border-t border-dark-500 px-6 md:px-12 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-mono text-[10px] tracking-[1px] text-white">
        2025 Prashast Rawat — Built with React + Tailwind + Framer Motion
      </p>
      <div className="flex items-center gap-6">
        <a href="https://github.com/prashastrawat" target="_blank" rel="noreferrer"
           className="font-mono text-[10px] tracking-[2px] uppercase text-white hover:text-accent transition-colors flex items-center gap-2">
          <FiGithub size={13} /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/prashast-rawat-7283a1308/" target="_blank" rel="noreferrer"
           className="font-mono text-[10px] tracking-[2px] uppercase text-white hover:text-accent transition-colors flex items-center gap-2">
          <FiLinkedin size={13} /> LinkedIn
        </a>
        <a href="https://leetcode.com/u/prashastrawat/" target="_blank" rel="noreferrer"
           className="font-mono text-[10px] tracking-[2px] uppercase text-white hover:text-accent transition-colors flex items-center gap-2">
          <SiLeetcode size={13} /> LeetCode
        </a>
      </div>
    </footer>
  )
}
