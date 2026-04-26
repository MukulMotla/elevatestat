import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Founder, FashionFirst",
    avatar: "RS",
    color: "from-[#FF6B35] to-[#FF3CAC]",
    stars: 5,
    content:
      "ElevateStat ne humari D2C brand ko 3 mahine mein profitable banaya. Pehle hamare Meta ads waste ho rahe the, ab 12x ROAS aa raha hai. Best investment tha.",
  },
  {
    name: "Priya Mehta",
    role: "Co-founder, LearnQuick EdTech",
    avatar: "PM",
    color: "from-[#2575FC] to-[#6A11CB]",
    stars: 5,
    content:
      "Humari website pe sirf 500 visitors the per month. 6 mahine baad 3 lakh ho gaye. SEO strategy ekdum solid thi. Team bahut responsive aur professional hai.",
  },
  {
    name: "Arjun Kapoor",
    role: "Director, PropertyPro",
    avatar: "AK",
    color: "from-[#11998E] to-[#38EF7D]",
    stars: 5,
    content:
      "Real estate mein lead cost bahut zyada hoti hai. ElevateStat ne 90% reduce kar diya. Ab qualified leads aa rahe hain jo actually convert hote hain.",
  },
  {
    name: "Neha Agarwal",
    role: "Owner, Spice Garden Restaurants",
    avatar: "NA",
    color: "from-[#F7971E] to-[#FFD200]",
    stars: 5,
    content:
      "Hamare 3 restaurants ke liye inhoone alag alag hyperlocal campaigns banaye. Google pe top position aaya aur footfall 3x ho gaya. Highly recommend!",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#0A0A0F]">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] mb-4"
          >
            Client Reviews
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Hamare Clients{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">
              Khush Hain
            </span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl bg-white/4 border border-white/8 p-7 hover:bg-white/6 hover:border-white/14 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-[#FF6B35] text-[#FF6B35]" />
                ))}
              </div>

              <p className="text-white/70 text-base leading-relaxed mb-6">
                "{t.content}"
              </p>

              <div className="flex items-center gap-3 border-t border-white/8 pt-5">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google rating bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 text-center"
        >
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#FF6B35] text-[#FF6B35]" />
            ))}
          </div>
          <p className="text-white/50 text-sm">
            <span className="text-white font-bold text-lg">4.9/5</span> — 200+ Google Reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}