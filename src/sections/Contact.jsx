import { useState } from "react"
import { motion } from "framer-motion"
import emailjs from "@emailjs/browser"

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
})

const EMAILJS_SERVICE  = "service_v8hs2rz"
const EMAILJS_TEMPLATE = "template_tprpg1m"
const EMAILJS_KEY      = "jMN2qKJonOzwmUqL5"

const fields = [
  { name: "name",  label: "Your name",     type: "text",  placeholder: "John Doe" },
  { name: "email", label: "Email address", type: "email", placeholder: "john@example.com" },
]

const bullets = [
  "Available for freelance work",
  "Open to full-time roles",
  "Based in India — remote friendly",
]

export default function Contact() {
  const [form,   setForm]   = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState("idle")

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus("sending")
    try {
      await emailjs.send(
        EMAILJS_SERVICE, EMAILJS_TEMPLATE,
        { from_name: form.name, from_email: form.email, message: form.message },
        EMAILJS_KEY
      )
      setStatus("success")
      setForm({ name: "", email: "", message: "" })
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="border-t border-dark-500">
      <div className="section-wrap grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">

        <div>
          <motion.div {...reveal(0.1)} className="section-label">Get in touch</motion.div>
          <motion.h2 {...reveal(0.2)} className="section-title">
            LET'S
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px rgb(255, 0, 0)" }}>
              TALK.
            </span>
          </motion.h2>

          <motion.p {...reveal(0.3)} className="text-[15px] leading-[1.85] text-white max-w-[340px] mb-10">
            Have a project in mind or want to collaborate? I am always open to interesting opportunities.
          </motion.p>

          <motion.div {...reveal(0.4)} className="flex flex-col gap-4">
            {bullets.map(item => (
              <div key={item} className="flex items-center gap-4 font-mono text-[16px] tracking-[1px] text-white">
                <span className="w-5 h-px bg-accent flex-shrink-0" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.form {...reveal(0.3)} onSubmit={handleSubmit} className="flex flex-col gap-0">
          {fields.map(field => (
            <div key={field.name} className="border-b border-dark-500 py-5">
              <label className="font-mono text-[9px] tracking-[3px] uppercase text-accent block mb-2">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                required
                className="w-full bg-transparent border-none outline-none text-[#F0EDE8] text-[15px] font-sans placeholder:text-[#666]"
              />
            </div>
          ))}

          <div className="border-b border-dark-500 py-5">
            <label className="font-mono text-[9px] tracking-[3px] uppercase text-accent block mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              required
              rows={4}
              className="w-full bg-transparent border-none outline-none text-[#F0EDE8] text-[15px] font-sans placeholder:text-[#666] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary self-start mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="font-mono text-[10px] tracking-[2px] uppercase text-accent mt-4">
              Message sent successfully!
            </p>
          )}
          {status === "error" && (
            <p className="font-mono text-[10px] tracking-[2px] uppercase text-red-500 mt-4">
              Something went wrong. Try again.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
