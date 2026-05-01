import { motion } from "framer-motion";
import { Zap, MapPin, Eye, CheckCircle } from 'lucide-react';
import { WHY_US_FEATURES } from "../lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Zap, MapPin, Eye, CheckCircle,
};

const accentColors = [
  "from-blue-500 to-blue-600 shadow-blue-500/20",
  "from-cyan-500 to-cyan-600 shadow-cyan-500/20",
  "from-blue-400 to-cyan-500 shadow-blue-400/20",
  "from-cyan-400 to-blue-500 shadow-cyan-400/20",
];

export default function WhyUs() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/4 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-600/4 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(148 163 184) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            <span className="text-xs font-mono tracking-[0.2em] text-blue-400/60 uppercase">Why HS-21</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center">
            Built Different.{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              Built for the RGV.
            </span>
          </h2>
          <p className="mt-6 text-lg text-zinc-500 text-center max-w-2xl mx-auto font-light">
            We don't just run ads — we build intelligent growth systems engineered
            for the modern South Texas economy.
          </p>
        </motion.div>

        {/* Feature Cards — alternating bento-style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto">
          {WHY_US_FEATURES.map((feature, idx) => {
            const Icon = iconMap[feature.icon];
            const isLarge = idx === 0 || idx === 3;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col rounded-[2rem] bg-zinc-900/40 border border-white/[0.06] backdrop-blur-sm overflow-hidden transition-all duration-700 ${
                  isLarge ? "md:col-span-1 md:row-span-1" : ""
                }`}
              >
                {/* Hover glow */}
                <motion.div
                  animate={{ opacity: 1 }}
                  className="absolute -inset-px rounded-[2rem] z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.1), transparent)`,
                    filter: "blur(6px)",
                  }}
                />

                <div className="relative z-10 p-8 flex-1 flex flex-col">
                  {/* Icon with glow */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accentColors[idx]} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    {Icon && <Icon className="w-7 h-7 text-white" />}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-500 font-light leading-relaxed flex-1 text-[15px]">
                    {feature.description}
                  </p>

                  {/* Bottom accent */}
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-[2px] w-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:w-full transition-all duration-500" />
                    <span className="text-xs font-mono tracking-wider text-blue-400/40 group-hover:text-blue-400/70 transition-colors">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
