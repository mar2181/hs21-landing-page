import { motion } from "framer-motion";
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from "../lib/constants";

export default function Testimonials() {
  return (
    <section id="results" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-cyan-600/4 rounded-full blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(148 163 184) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            <span className="text-xs font-mono tracking-[0.2em] text-blue-400/60 uppercase">Testimonials</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              RGV Businesses
            </span>
          </h2>
          <p className="mt-6 text-lg text-zinc-500 text-center max-w-2xl mx-auto font-light">
            Real results from real business owners across the Valley.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col rounded-[2rem] bg-zinc-900/40 border border-white/[0.06] backdrop-blur-sm overflow-hidden transition-all duration-700"
            >
              {/* Hover glow */}
              <motion.div
                className="absolute -inset-px rounded-[2rem] z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.08), transparent)",
                  filter: "blur(6px)",
                }}
              />

              <div className="relative z-10 p-8 flex-1 flex flex-col">
                {/* Stars + Quote */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-blue-500/10 group-hover:text-blue-500/20 transition-colors duration-500" />
                </div>

                {/* Testimonial text */}
                <p className="text-zinc-300 leading-relaxed flex-1 text-[15px] font-light italic mb-6">
                  "{item.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/[0.04]">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/20">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{item.name}</div>
                    <div className="text-zinc-500 text-xs">{item.role} — {item.city}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
