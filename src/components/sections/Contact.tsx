import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", business: "", budget: "", message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0A0A0F] relative overflow-hidden">
      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6B35]/8 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-r from-[#FF6B35] via-[#FF3CAC] to-[#784BA0] p-px mb-16"
        >
          <div className="rounded-3xl bg-[#0A0A0F]/95 p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              Ready to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">
                10x Your Growth?
              </span>
            </h2>
            <p className="text-white/50 text-lg mb-2">Free strategy call mein discuss karte hain — koi commitment nahi.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-black text-white mb-3">Baat Karte Hain</h3>
              <p className="text-white/50 leading-relaxed">
                Ek free 30-minute strategy call se humein samajhne mein madad milegi ki hum aapke liye kaise best results la sakte hain.
              </p>
            </div>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "Call/WhatsApp", value: "+91 98765 43210", href: "tel:+919876543210" },
                { icon: Mail, label: "Email", value: "hello@elevatestat.in", href: "mailto:hello@elevatestat.in" },
                { icon: MapPin, label: "Location", value: "New Delhi, India", href: "#" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <a key={i} href={item.href} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF3CAC] flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
                      <Icon className="w-4.5 h-4.5 text-white w-[18px] h-[18px]" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-medium uppercase tracking-wider">{item.label}</p>
                      <p className="text-white font-semibold text-sm mt-0.5 group-hover:text-[#FF6B35] transition-colors">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] font-bold hover:bg-[#25D366]/15 transition-all"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Right form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white/4 border border-white/8 p-7 md:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FF3CAC] flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white text-2xl font-black mb-2">Form Submit Ho Gaya! 🎉</h3>
                  <p className="text-white/50">Hum 24 ghante mein aapse contact karenge.</p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-xl font-black text-white mb-6">Free Strategy Call Book Karo</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { label: "Aapka Naam *", placeholder: "Rahul Sharma", key: "name", type: "text" },
                        { label: "Phone/WhatsApp *", placeholder: "+91 98765 43210", key: "phone", type: "tel" },
                        { label: "Email *", placeholder: "rahul@company.com", key: "email", type: "email" },
                        { label: "Business Name *", placeholder: "My Business", key: "business", type: "text" },
                      ].map((f) => (
                        <div key={f.key}>
                          <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">{f.label}</label>
                          <input
                            required
                            type={f.type}
                            placeholder={f.placeholder}
                            value={form[f.key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#FF6B35]/50 focus:bg-white/8 transition-all"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">Monthly Budget</label>
                      <select
                        value={form.budget}
                        onChange={e => setForm({ ...form, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white text-sm focus:outline-none focus:border-[#FF6B35]/50 transition-all"
                        style={{ colorScheme: "dark" }}
                      >
                        <option value="" className="bg-[#0A0A0F]">Select Budget Range</option>
                        <option value="15k-30k" className="bg-[#0A0A0F]">₹15,000 – ₹30,000</option>
                        <option value="30k-75k" className="bg-[#0A0A0F]">₹30,000 – ₹75,000</option>
                        <option value="75k-2L" className="bg-[#0A0A0F]">₹75,000 – ₹2,00,000</option>
                        <option value="2L+" className="bg-[#0A0A0F]">₹2,00,000+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">Aapka Goal / Message</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Batao aapko kya chahiye — leads, sales, brand awareness..."
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder-white/25 text-sm resize-none focus:outline-none focus:border-[#FF6B35]/50 focus:bg-white/8 transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC] text-white font-bold text-base shadow-xl shadow-orange-500/20 hover:shadow-orange-500/35 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Free Call Book Karo
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}