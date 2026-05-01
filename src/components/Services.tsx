import { useState } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "../lib/constants";

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Tech grid background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/3 rounded-full blur-[120px]" />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(148 163 184) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            <span className="text-xs font-mono tracking-[0.2em] text-blue-400/60 uppercase">What We Do</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center">
            Full-Spectrum{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              Digital Services
            </span>
          </h2>
          <p className="mt-6 text-lg text-zinc-500 text-center max-w-2xl mx-auto font-light">
            Everything your RGV business needs to dominate the digital landscape,
            powered by cutting-edge AI.
          </p>
        </motion.div>

        {/* 3-Column Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof SERVICES[number]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative flex flex-col rounded-[2rem] bg-zinc-900/50 border border-white/[0.07] overflow-hidden transition-all duration-700"
    >
      {/* Animated border glow on hover */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute -inset-px rounded-[2rem] z-0 opacity-0"
        style={{
          background: "linear-gradient(135deg, rgba(59,130,246,0.25), rgba(6,182,212,0.15), rgba(59,130,246,0.05))",
          filter: "blur(8px)",
        }}
      />

      {/* Card content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Image Section — taller for impact */}
        <div className="relative h-56 overflow-hidden">
          {/* Blurred background */}
          <motion.div
            animate={{ scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="absolute inset-0 opacity-25 z-0"
          >
            <img
              src={service.image}
              alt=""
              className="w-full h-full object-cover blur-lg scale-150"
              loading="lazy"
            />
          </motion.div>

          {/* Sharp foreground */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "easeInOut", duration: 0.5 }}
            className="relative z-10 h-full p-4"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              loading="lazy"
            />
          </motion.div>

          {/* Tech number badge */}
          <div className="absolute top-4 left-4 z-20">
            <div className="flex items-center gap-2">
              <span className="font-mono text-3xl font-bold text-white/80 tracking-tighter tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <motion.div
                animate={{ width: isHovered ? 32 : 16 }}
                transition={{ duration: 0.4 }}
                className="h-px bg-gradient-to-r from-blue-400 to-cyan-400"
              />
            </div>
          </div>

          {/* Hover corner glow */}
          <motion.div
            animate={{ opacity: isHovered ? 0.6 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/20 rounded-tl-full blur-2xl z-0"
          />
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 flex flex-col gap-3">
          <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors duration-500">
            {service.title}
          </h3>
          <p className="text-sm text-zinc-500 font-light leading-relaxed flex-1">
            {service.description}
          </p>

          {/* Bottom accent bar */}
          <div className="flex items-center gap-3 mt-3">
            <motion.div
              animate={{
                width: isHovered ? "100%" : "2rem",
                opacity: isHovered ? 1 : 0.3,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
            />
            <motion.span
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-xs font-mono tracking-wider text-blue-400/60 whitespace-nowrap"
            >
              LEARN MORE
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
