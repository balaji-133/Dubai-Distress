import { Button } from "./ui/button";
import { MessageCircle, ShieldCheck, Users, LineChart, Building } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2670&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-navy-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 text-center md:text-left flex flex-col md:w-3/4 lg:w-2/3">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-amber-500/20 border border-amber-500/50 text-amber-400 rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide mb-6">
            🔥 Limited Time Opportunity — Dubai Market Correction 2026
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6"
        >
          Dubai Real Estate is on <span className="text-gold">SALE.</span> <br className="hidden md:block"/> Smart Indian Investors Are Buying Now.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto md:mx-0 mb-8 leading-relaxed"
        >
          Access exclusive distress deals — properties priced <span className="text-white font-semibold">15–30% below market value.</span> Zero tax. Freehold ownership. 6–10% rental returns.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-12"
        >
          <a href="#deals">
            <Button className="w-full sm:w-auto bg-gold hover:bg-gold-hover text-navy-900 text-lg py-6 px-8 rounded-full font-bold shadow-lg shadow-gold/20 transition-all">
              See Today's Distress Deals
            </Button>
          </a>
          <Button variant="outline" className="w-full sm:w-auto border-green-500 text-green-400 hover:bg-green-500 hover:text-white bg-transparent py-6 px-8 rounded-full text-lg font-bold gap-2">
            <MessageCircle className="w-5 h-5" />
            Instant WhatsApp Alerts
          </Button>
        </motion.div>

        {/* Trust Strip */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:flex md:flex-wrap items-center justify-center md:justify-start gap-6 md:gap-10 border-t border-white/10 pt-8 mt-auto"
        >
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <ShieldCheck className="w-5 h-5 text-gold" />
            <span>RERA Approved</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <Users className="w-5 h-5 text-gold" />
            <span>500+ Indian Investors</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <LineChart className="w-5 h-5 text-gold" />
            <span>AED 2Bn+ Closed</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <Building className="w-5 h-5 text-gold" />
            <span>100% Transparent</span>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-xs text-gray-400 italic mt-6"
        >
          Distress deals are limited and sell fast. Act before they're gone.
        </motion.p>
      </div>
    </section>
  );
}
