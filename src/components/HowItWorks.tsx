import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Join Our WhatsApp Group",
    desc: "Fill out a quick 60-second questionnaire. We use it to match you with the right deals. Once approved, you'll receive instant alerts for new distress properties.",
  },
  {
    num: "02",
    title: "Receive Curated Deals",
    desc: "Every week (and sometimes daily during active phases), you'll receive exclusive off-market listings with full details — price, discount, yield estimate, and photos.",
  },
  {
    num: "03",
    title: "Book a Free Strategy Call",
    desc: "Our Dubai-based investment consultants will walk you through any deal, answer your questions, and help you structure your investment.",
  },
  {
    num: "04",
    title: "Close & Earn",
    desc: "Complete your purchase with full RERA documentation. We assist with NOC, DLD registration, property management, and rental management.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6"
          >
            How to Buy a Dubai Distress Deal From India in <span className="text-gold">4 Simple Steps</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-gold/30 hover:bg-white hover:shadow-xl transition-all"
            >
              <div className="text-6xl font-black text-gray-200 mb-6 group-hover:text-gold/20 transition-colors font-serif">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
