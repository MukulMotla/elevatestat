import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    client: "D2C Fashion Brand",
    category: "Performance Marketing",
    title: "₹0 se ₹50L Monthly Revenue in 90 Days",
    result: "12x ROAS",
    detail: "Meta + Google ka combination use karke ek new brand ko 3 mahine mein profitable banaya.",
    color: "from-[#FF6B35] to-[#FF3CAC]",
    bg: "from-[#FF6B35]/20 to-[#FF3CAC]/5",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2000&auto=format&fit=crop",
  },
  {
    client: "EdTech Startup",
    category: "SEO + Content",
    title: "500% Organic Traffic Growth in 6 Months",
    result: "3L+ Monthly Visitors",
    detail: "Strategic content aur technical SEO se Google pe 200+ keywords rank karaye.",
    color: "from-[#2575FC] to-[#6A11CB]",
    bg: "from-[#2575FC]/20 to-[#6A11CB]/5",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop",
  },
  {
    client: "Real Estate Developer",
    category: "Lead Generation",
    title: "CPL ₹8000 se ₹800 pe Laya — 90% Reduction",
    result: "340 Qualified Leads/Month",
    detail: "Precise targeting aur landing page optimization se lead cost drastically kam ki.",
    color: "from-[#11998E] to-[#38EF7D]",
    bg: "from-[#11998E]/20 to-[#38EF7D]/5",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2000&auto=format&fit=crop",
  },
  {
    client: "Restaurant Chain",
    category: "Social Media + Ads",
    title: "6 Mahine Mein 3 New Outlets — Growth Marketing",
    result: "280% Revenue Increase",
    detail: "Hyperlocal campaigns aur Google Maps optimization se footfall 3x kiya.",
    color: "from-[#F7971E] to-[#FFD200]",
    bg: "from-[#F7971E]/20 to-[#FFD200]/5",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000&auto=format&fit=crop",
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="py-24 md:py-32 bg-[#0D0D14] relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] mb-3"
            >
              Our Results
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white"
            >
              Real Numbers,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">
                Real Clients
              </span>
            </motion.h2>
          </div>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all text-sm font-semibold"
          >
            View All Cases <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-white/8 cursor-pointer hover:border-white/20 transition-all duration-400"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={cs.img}
                  alt={cs.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/50 to-transparent" />
                {/* Category badge */}
                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${cs.color} text-white shadow-lg`}>
                  {cs.category}
                </span>
              </div>

              {/* Content */}
              <div className={`bg-gradient-to-br ${cs.bg} bg-[#0D0D14] p-6 border-t border-white/5`}>
                <p className="text-white/40 text-sm font-medium mb-2">{cs.client}</p>
                <h3 className="text-white font-bold text-lg leading-tight mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-all">
                  {cs.title}
                </h3>
                <p className="text-white/50 text-sm mb-4">{cs.detail}</p>
                <div className="flex items-center justify-between border-t border-white/8 pt-4">
                  <span className={`text-xl font-black text-transparent bg-clip-text bg-gradient-to-r ${cs.color}`}>
                    {cs.result}
                  </span>
                  <span className="text-white/30 group-hover:text-white/60 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}