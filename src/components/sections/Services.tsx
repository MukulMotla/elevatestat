import { motion } from "framer-motion";
import { Megaphone, MonitorSmartphone, Search, Bot, BarChart3, Mail } from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Performance Marketing",
    description: "Google Ads, Meta Ads, aur YouTube — har rupee ka maximum ROAS. Data-driven targeting se exact customer tak pahunchen.",
    tag: "Most Popular",
    gradient: "from-[#FF6B35] to-[#FF8C35]",
  },
  {
    icon: MonitorSmartphone,
    title: "Website Development",
    description: "High-converting landing pages aur full websites jo 24/7 aapke liye kaam kare. Speed, design, aur conversion ek saath.",
    tag: null,
    gradient: "from-[#FF3CAC] to-[#784BA0]",
  },
  {
    icon: Search,
    title: "SEO & Content",
    description: "Google pe #1 rank karo — organic traffic badhao aur long-term brand authority banao bina ad spend ke.",
    tag: null,
    gradient: "from-[#2575FC] to-[#6A11CB]",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description: "WhatsApp bots, lead nurturing, aur workflow automation — manual kaam kam karo aur business scale karo.",
    tag: "New",
    gradient: "from-[#11998E] to-[#38EF7D]",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Real-time dashboards se har campaign ka performance track karo. Data dekho, decisions lo.",
    tag: null,
    gradient: "from-[#F7971E] to-[#FFD200]",
  },
  {
    icon: Mail,
    title: "Email & WhatsApp",
    description: "Targeted email campaigns aur WhatsApp marketing se repeat customers banao aur LTV badhao.",
    tag: null,
    gradient: "from-[#E96C5A] to-[#BE3A88]",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] mb-4"
          >
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Services Jo Sirf{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">
              Results
            </span>{" "}
            Dete Hain
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-white/50 text-lg"
          >
            Har service mein ek goal — aapka revenue grow karna.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group relative rounded-2xl bg-white/4 border border-white/8 p-6 hover:bg-white/7 hover:border-white/15 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Hover glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-br ${service.gradient} rounded-2xl`} />

                {/* Tag */}
                {service.tag && (
                  <span className={`inline-block mb-4 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${service.gradient} text-white`}>
                    {service.tag}
                  </span>
                )}

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>

                <div className="mt-4 flex items-center gap-1.5 text-white/30 group-hover:text-white/60 transition-colors text-sm font-medium">
                  Learn more
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-[#FF6B35]/10 via-[#FF3CAC]/10 to-[#784BA0]/10 border border-white/10 p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "8.4x", label: "Average ROAS" },
              { value: "₹100Cr+", label: "Revenue Generated" },
              { value: "5 Yrs", label: "Industry Experience" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">{stat.value}</div>
                <div className="text-sm text-white/40 font-medium mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}