import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiX, FiZoomIn } from "react-icons/fi"
import { designs } from "../data/design"

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
})

const symbols = ["✦", "◈", "⬡", "◉", "⟡", "▲"]

export default function Design() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="design" className="border-t border-dark-500">
      <div className="section-wrap">

        <motion.div {...reveal(0.1)} className="section-label">Creative work</motion.div>
        <motion.h2  {...reveal(0.2)} className="section-title">
          GRAPHIC<br />DESIGN.
        </motion.h2>

        <br />

        <br />

        <motion.div
          {...reveal(0.35)}
          className="grid grid-cols-2 md:grid-cols-3 border border-dark-500 gap-px bg-dark-500"
        >
          {designs.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08 }}
              onClick={() => setSelected(item)}
              className={"group relative bg-dark-800 cursor-pointer overflow-hidden " + (i === 0 ? "md:col-span-2" : "")}
              style={{ aspectRatio: i === 0 ? "16/7" : "4/3" }}
            >
              {item.src ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-dark-800 group-hover:bg-dark-700 transition-colors duration-300">
                  <span className="text-[32px] text-dark-500 group-hover:text-accent/20 transition-colors duration-300 select-none">
                    {symbols[i % symbols.length]}
                  </span>
                  <span className="font-mono text-[9px] tracking-[3px] uppercase text-dark-500 group-hover:text-white transition-colors duration-300">
                    {item.title}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 font-mono text-[10px] tracking-[3px] uppercase text-accent">
                  <FiZoomIn size={14} />
                  View
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                <span className="font-mono text-[9px] tracking-[2px] uppercase text-[#F0EDE8]">
                  {item.title}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
              className="relative bg-dark-800 border border-dark-500 max-w-3xl w-full overflow-hidden"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 text-white hover:text-accent transition-colors"
              >
                <FiX size={20} />
              </button>

              <div className="aspect-video w-full bg-dark-900 flex items-center justify-center">
                {selected.src ? (
                  <img src={selected.src} alt={selected.title} className="w-full h-full object-contain" />
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <span className="text-[64px] text-dark-600 select-none">
                      {symbols[designs.findIndex(d => d.id === selected.id) % symbols.length]}
                    </span>
                    <span className="font-mono text-[10px] tracking-[3px] uppercase text-white">
                      Add image to see preview
                    </span>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 flex items-center justify-between border-t border-dark-500">
                <span className="font-display text-[18px] tracking-[2px] text-[#F0EDE8]">
                  {selected.title.toUpperCase()}
                </span>
                <span className="font-mono text-[9px] tracking-[2px] uppercase text-white">
                  Click outside to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
