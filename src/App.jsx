import { useEffect, useState } from "react"
import Navbar   from "./components/Navbar"
import Footer   from "./components/Footer"
import Hero     from "./sections/Hero"
import About    from "./sections/About"
import Projects from "./sections/Projects"
import Design   from "./sections/Design"
import Skills   from "./sections/Skills"
import Contact  from "./sections/Contact"

export default function App() {
  // Default: dark mode always on (matches our design)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    localStorage.setItem("theme", dark ? "dark" : "light")
  }, [dark])

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar dark={dark} toggleDark={() => setDark(d => !d)} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Design />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}