import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Kitne din mein results milne shuru hote hain?",
    answer:
      "Paid ads (Google/Meta) mein typically 2–4 weeks mein results aane lagte hain jab campaign optimize ho jaata hai. SEO ke liye 3–6 mahine lagते hain. Hum pehle week se hi data share karte hain.",
  },
  {
    question: "Minimum budget kitna chahiye?",
    answer:
      "Hamari minimum engagement ₹15,000/month se shuru hoti hai (service fee). Ad spend alag hota hai — typically ₹20,000 se ₹50,000/month recommend karte hain beginners ke liye. Budget aapke goals pe depend karta hai.",
  },
  {
    question: "Kya aap guarantee dete ho results ki?",
    answer:
      "Hum specific numbers guarantee nahi kar sakte (koi bhi nahi kar sakta — yeh dishonest hoga), lekin hum data-driven approach follow karte hain aur har 2 weeks mein transparent reporting dete hain. Agar campaign underperform kare, hum strategy adjust karte hain.",
  },
  {
    question: "Contract kab tak ka hota hai?",
    answer:
      "Hum 3-month minimum engagement prefer karte hain kyunki digital marketing mein results time leta hai. Lekin iske baad month-to-month chalte hain. Koi hidden fees ya long lock-ins nahi hain.",
  },
  {
    question: "Aap kaun se industries mein kaam karte ho?",
    answer:
      "D2C brands, EdTech, Real Estate, Healthcare, Restaurants, E-commerce, SaaS — hum 20+ industries mein kaam kar chuke hain. Free strategy call mein aapki specific industry discuss karte hain.",
  },
  {
    question: "Reporting kaise hoti hai?",
    answer:
      "Weekly WhatsApp updates + monthly detailed PDF report. Custom dashboard bhi setup karte hain jahan aap real-time data dekh sako. Complete transparency hamari policy hai.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#0D0D14]">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] mb-4"
          >
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Aapke Saare{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">
              Sawaal
            </span>
          </motion.h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-white/8 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-6 text-left bg-white/4 hover:bg-white/6 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-white font-semibold text-base">{faq.question}</span>
                <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                  openIndex === i
                    ? "bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]"
                    : "bg-white/10"
                }`}>
                  {openIndex === i
                    ? <Minus className="w-3.5 h-3.5 text-white" />
                    : <Plus className="w-3.5 h-3.5 text-white" />
                  }
                </span>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 bg-white/2 border-t border-white/5">
                  <p className="text-white/60 leading-relaxed pt-4 text-sm">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}