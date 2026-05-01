import { ArrowUpRight, Zap } from 'lucide-react';
import { COMPANY, NAV_LINKS, RGV_CITIES, SERVICES } from "../lib/constants";

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {COMPANY.name}
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              The Rio Grande Valley's most advanced AI-powered marketing agency.
              We build growth machines, not just campaigns.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium hover:bg-blue-500/20 transition-all group"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm tracking-wider mb-6">
              <span className="text-blue-400 mr-2">//</span>SERVICES
            </h4>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-zinc-500 hover:text-cyan-400 text-sm transition-colors duration-300"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-sm tracking-wider mb-6">
              <span className="text-blue-400 mr-2">//</span>AREAS
            </h4>
            <ul className="space-y-3">
              {RGV_CITIES.map((city) => (
                <li key={city}>
                  <span className="text-zinc-500 text-sm">{city}, TX</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm tracking-wider mb-6">
              <span className="text-blue-400 mr-2">//</span>COMPANY
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-500 hover:text-cyan-400 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-zinc-600 text-xs">
            <span className="text-blue-500/40 font-mono">&copy;</span>
            <span>{new Date().getFullYear()} {COMPANY.name} Marketing. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-zinc-600">
            <span className="text-zinc-600">Proudly serving the Rio Grande Valley, Texas</span>
            <span className="h-3 w-px bg-white/10" />
            <span className="font-mono text-blue-500/40 tracking-wider">HS-21</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
