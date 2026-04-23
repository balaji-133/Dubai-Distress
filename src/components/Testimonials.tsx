import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh K.",
    city: "Bangalore",
    type: "First-Time Dubai Investor",
    text: "I was sceptical at first but the team found me a ready apartment in JVC at AED 1.1M when the market value was AED 1.45M. 24% discount on a ready property — in my life I've never seen anything like this in Indian real estate.",
    deal: "Bought: JVC 2BR — Saved AED 350,000"
  },
  {
    name: "Priya & Anand S.",
    city: "Pune",
    type: "Golden Visa Investor",
    text: "We wanted a Golden Visa investment and a rental income property. They matched us with a Palm Jumeirah studio that achieves 8.3% yield. The team handled RERA registration, tenant placement — everything.",
    deal: "Bought: Palm Jumeirah Studio"
  },
  {
    name: "Vikram D.",
    city: "NRI (London)",
    type: "Portfolio Investor",
    text: "As an NRI I was always nervous about buying remotely. Their process gave me total confidence. Video walkthroughs, legal verification, and they escorted me through the DLD process online. Seamless.",
    deal: "Bought: Dubai Marina 2BR"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-navy-900 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-bold text-white mb-6"
          >
            Indian Investors. <span className="text-gold">Real Results.</span> Real Deals.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
             <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 relative flex flex-col h-full"
             >
               <div className="flex gap-1 mb-6 text-gold">
                 {[1, 2, 3, 4, 5].map((s) => (
                   <Star key={s} className="w-5 h-5 fill-current" />
                 ))}
               </div>
               
               <p className="text-gray-700 italic flex-grow mb-8 leading-relaxed">
                 "{t.text}"
               </p>

               <div className="border-t border-gray-100 pt-6 mt-auto">
                 <h4 className="font-bold text-navy-900">{t.name}</h4>
                 <p className="text-sm text-gray-500 mb-3">{t.city} • {t.type}</p>
                 <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded border border-green-200">
                    {t.deal}
                 </div>
               </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
