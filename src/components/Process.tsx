import { motion } from "framer-motion";
import { BarChart3, Zap, TrendingUp } from 'lucide-react';
import { PROCESS_STEPS } from "../lib/constants";

const iconMap: Record<string, React.ElementType> = {
  BarChart3, Zap, TrendingUp,
};

export default function Process() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/3 rounded-full blur-[150px]" />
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
            <span className="text-xs font-mono tracking-[0.2em] text-blue-400/60 uppercase">How We Work</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center">
            Our Proven{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              3-Step Process
            </span>
          </h2>
          <p className="mt-6 text-lg text-zinc-500 text-center max-w-2xl mx-auto font-light">
            No fluff. Just a systematic, AI-powered approach to scaling your business.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-24 left-[17%] right-[17%] h-px bg-gradient-to-r from-blue-500/20 via-cyan-400/40 to-blue-500/20" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = iconMap[step.icon];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col items-center text-center"
                >
                  {/* Step number ring */}
                  <div className="relative mb-8">
                    <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl group-hover:bg-blue-500/20 transition-colors duration-500" />
                    <div className="relative w-20 h-20 rounded-full bg-zinc-900 border-2 border-blue-500/20 group-hover:border-blue-400/50 flex items-center justify-center transition-all duration-500 shadow-lg shadow-blue-500/5">
                      <span className="font-mono text-2xl font-bold text-blue-400 group-hover:text-cyan-300 transition-colors duration-500">
                        {step.step}
                      </span>
                    </div>
                    {/* Pulse ring on hover */}
                    <div className="absolute inset-0 rounded-full border border-blue-400/0 group-hover:border-blue-400/30 group-hover:scale-125 transition-all duration-700" />
                  </div>

                  {/* Card */}
                  <div className="flex-1 p-8 rounded-[2rem] bg-zinc-900/40 border border-white/[0.06] backdrop-blur-sm w-full group-hover:border-blue-500/20 transition-all duration-500">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-white/5 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-500">
                      {Icon && <Icon className="w-6 h-6 text-blue-400 group-hover:text-cyan-400 transition-colors duration-500" />}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors duration-500">
                      {step.title}
                    </h3>
                    <p className="text-sm text-zinc-500 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
