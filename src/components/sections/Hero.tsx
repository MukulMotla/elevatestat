import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0F] overflow-hidden flex items-center">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF6B35]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#FF3CAC]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-sm text-white/70 font-medium">India's #1 Digital Growth Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight"
            >
              Grow Your{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] via-[#FF6BAA] to-[#FF3CAC]">
                Business 10x
              </span>
              With Data
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/60 max-w-md leading-relaxed"
            >
              Hum aapke brand ko digital world mein dominate karate hain — targeted campaigns, high-converting websites, aur AI automation se.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] text-white font-bold text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all hover:-translate-y-0.5"
              >
                Free Strategy Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#work"
                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm text-white font-semibold text-base hover:bg-white/10 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                </div>
                Our Results
              </a>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-8 border-t border-white/10 grid grid-cols-3 gap-6"
            >
              {[
                { value: "500+", label: "Clients Served" },
                { value: "₹100Cr+", label: "Revenue Generated" },
                { value: "97%", label: "Client Retention" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl md:text-3xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-white/50 font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating dashboard card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            {/* Main card */}
            <div className="relative rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 shadow-2xl overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/50 text-sm font-medium">Campaign Performance</p>
                  <p className="text-white text-xl font-bold mt-0.5">Q1 2025 Results</p>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                  <span className="text-green-400 text-sm font-bold">↑ 284%</span>
                </div>
              </div>

              {/* Fake bar chart */}
              <div className="flex items-end gap-2 h-32 mb-6">
                {[40, 65, 45, 80, 55, 95, 70, 100, 75, 88, 92, 100].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm" style={{
                    height: `${h}%`,
                    background: i >= 8
                      ? "linear-gradient(180deg, #FF6B35, #FF3CAC)"
                      : "rgba(255,255,255,0.1)"
                  }} />
                ))}
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "ROAS", value: "8.4x", up: true },
                  { label: "Leads", value: "3,240", up: true },
                  { label: "CPL", value: "₹89", up: false },
                  { label: "Conv. Rate", value: "12.7%", up: true },
                ].map((m, i) => (
                  <div key={i} className="rounded-xl bg-white/5 border border-white/8 p-3">
                    <p className="text-white/40 text-xs font-medium">{m.label}</p>
                    <p className="text-white text-lg font-bold mt-0.5">{m.value}</p>
                    <p className={`text-xs font-medium mt-0.5 ${m.up ? "text-green-400" : "text-[#FF6B35]"}`}>
                      {m.up ? "▲" : "▼"} vs last quarter
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] shadow-xl"
            >
              <p className="text-white text-xs font-bold">🔥 Live Campaign</p>
              <p className="text-white/80 text-xs">12 ads running</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted by logos bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-20 pt-8 border-t border-white/8"
        >
          <p className="text-white/30 text-sm font-medium text-center mb-6 uppercase tracking-widest">Trusted by Leading Brands</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30">
            {["Shopify", "Zomato", "Meesho", "boAt", "Nykaa", "Ola"].map(b => (
              <span key={b} className="text-white font-bold text-lg tracking-tight">{b}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}