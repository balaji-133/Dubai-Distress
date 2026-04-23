import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

const stats = [
  {
    id: 1,
    value: 20,
    prefix: "",
    suffix: "%",
    title: "Price Drop",
    desc: "Correction in select secondary market pockets — creating below-market entry points",
  },
  {
    id: 2,
    value: 10,
    prefix: "",
    suffix: "%",
    title: "Rental Yield",
    desc: "Among the highest in the world — tax-free and in USD-pegged AED currency",
  },
  {
    id: 3,
    value: 917,
    prefix: "AED ",
    suffix: "Bn",
    title: "Total Transactions",
    desc: "Record-breaking demand depth in Dubai real estate during 2025",
  },
  {
    id: 4,
    value: 22,
    prefix: "",
    suffix: "%",
    title: "Indian Buyers",
    desc: "Share of Dubai's foreign purchases by Indian buyers in 2025",
  },
  {
    id: 5,
    value: 2,
    prefix: "AED ",
    suffix: "M+",
    title: "Golden Visa",
    desc: "Invest this much and qualify for the UAE 10-Year Golden Visa",
  },
  {
    id: 6,
    value: 0,
    prefix: "",
    suffix: "%",
    title: "Property Tax",
    desc: "No income tax, no capital gains tax, no inheritance tax on Dubai property",
  },
];

export function MarketOpportunity() {
  return (
    <section id="why-now" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6 leading-tight"
          >
            The Biggest Buying Window Since 2020 — And Indians Are Leading the Charge
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 leading-relaxed"
          >
            Dubai's market corrected. Distress appeared. Smart capital is moving in. Indian investors are the #1 foreign buyer group in Dubai. After a historic boom, the market is experiencing a short-term sentiment correction — driven by geopolitical noise, not fundamentals. Analysts describe it as a temporary pause, not a structural collapse. For investors with ready capital, this is the window to enter below peak pricing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 border border-gray-100 p-8 rounded-2xl hover:shadow-xl transition-shadow relative overflow-hidden group"
            >
              {/* Highlight bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold transition-all duration-300 md:-translate-x-full group-hover:translate-x-0"></div>
              
              <div className="text-4xl md:text-5xl font-extrabold text-navy-900 mb-2 font-serif flex items-baseline">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                {stat.value === 20 && stat.suffix === "%" && <span className="text-4xl md:text-5xl font-extrabold font-serif ml-0"></span>} {/* Tweak for range if needed */}
              </div>
              <h3 className="text-xl font-bold text-gold mb-3">{stat.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
