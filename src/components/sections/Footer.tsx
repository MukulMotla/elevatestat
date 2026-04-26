import { TrendingUp, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const links = {
    Services: ["Performance Marketing", "Web Development", "SEO & Content", "AI Automation", "Email Marketing"],
    Company: ["About Us", "Case Studies", "Blog", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Refund Policy"],
  };

  return (
    <footer className="bg-[#050508] border-t border-white/6 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF3CAC] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white">
                Elevate<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FF3CAC]">Stat</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              India ke top digital marketing agency — jo sirf numbers pe nahi, real business growth pe focus karte hain.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-white/6 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/40 text-sm hover:text-white/80 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            © 2025 ElevateStat Digital Marketing. All rights reserved.
          </p>
          <p className="text-white/25 text-sm">
            Made with ❤️ in India
          </p>
        </div>
      </div>
    </footer>
  );
}