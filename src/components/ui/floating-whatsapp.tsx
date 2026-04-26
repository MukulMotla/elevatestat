import { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {isOpen && (
        <div className="corporate-card bg-white rounded-lg shadow-xl w-72 md:w-80 overflow-hidden mb-2 animate-in slide-in-from-bottom-2 fade-in duration-200">
          <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-xs">
                N
              </div>
              <div>
                <h4 className="text-slate-900 font-semibold text-sm">Nexus Support</h4>
                <p className="text-slate-500 text-xs">Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-white h-48 overflow-y-auto">
            <div className="bg-slate-100 text-slate-700 p-3 rounded-lg rounded-tl-none max-w-[90%] text-sm self-start inline-block">
              Good day. How may our consulting team assist you today?
            </div>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100">
            <a 
              href="https://wa.me/1234567890?text=Hello, I would like to inquire about Nexus Digital services."
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white">
                Open in WhatsApp
              </Button>
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus:outline-none"
        aria-label="Open Support Chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
