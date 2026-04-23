import { motion } from "framer-motion";
import { Building, TrendingUp, ShieldCheck, Award, CircleDollarSign, HardHat } from "lucide-react";

const benefits = [
  {
    icon: <Building className="w-8 h-8 text-gold" />,
    title: "Zero Tax Environment",
    desc: "No property tax. No capital gains tax. No income tax on rentals. Your returns are 100% yours.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-gold" />,
    title: "6–10% Rental Yields",
    desc: "Dubai consistently outperforms global cities including London (3%), New York (3.5%) and Singapore (4%).",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-gold" />,
    title: "Freehold Ownership",
    desc: "Foreigners can fully own, sell, rent or pass on property in designated freehold zones. No restrictions.",
  },
  {
    icon: <Award className="w-8 h-8 text-gold" />,
    title: "Golden Visa Eligibility",
    desc: "Invest AED 2M+ and receive a 10-year UAE residency visa. Sponsor your family. Live, work, study freely.",
  },
  {
    icon: <CircleDollarSign className="w-8 h-8 text-gold" />,
    title: "USD-Pegged Currency",
    desc: "AED is pegged to the US Dollar — protecting your investment from INR depreciation over time.",
  },
  {
    icon: <HardHat className="w-8 h-8 text-gold" />,
    title: "World-Class Developers",
    desc: "Emaar, DAMAC, Sobha, Nakheel — globally recognised names with track records and RERA oversight.",
  },
];

export function WhyInvest() {
  return (
    <section className="py-24 bg-navy-900 text-white relative overflow-hidden">
      {/* Decorative Gold lines */}
      <div className="absolute top-0 right-0 w-1/3 h-px bg-gradient-to-l from-transparent via-gold to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-30"></div>
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-bold text-white mb-6"
          >
            Why Indians Are Choosing Dubai Over London, Singapore & New York
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, i) => (
             <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-navy-800 border border-white/5 p-8 rounded-2xl hover:border-gold/30 transition-colors group"
             >
               <div className="mb-6 bg-navy-900 w-16 h-16 rounded-xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                 {benefit.icon}
               </div>
               <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
               <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
             </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-white text-navy-900 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="p-8 md:p-10 text-center border-b border-gray-100">
            <h3 className="text-2xl font-bold font-serif">Property Price Per Sqft & Yields</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 md:p-6 font-semibold">City</th>
                  <th className="p-4 md:p-6 font-semibold">Avg. Price/Sqft (USD)</th>
                  <th className="p-4 md:p-6 font-semibold">Rental Yield</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { city: "Dubai (Prime Areas)", price: "~$450", yield: "6–10%", highlight: true },
                  { city: "London", price: "~$1,700", yield: "3–3.5%" },
                  { city: "New York", price: "~$1,500", yield: "3–4%" },
                  { city: "Hong Kong", price: "~$2,200", yield: "2–3%" },
                  { city: "Singapore", price: "~$1,400", yield: "3–4%" },
                  { city: "Mumbai (Bandra-Kurla)", price: "~$600", yield: "2.5–3.5%" },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-gray-100 last:border-0 ${row.highlight ? 'bg-gold/10 font-bold' : ''}`}>
                    <td className={`p-4 md:p-6 ${row.highlight ? 'text-navy-900' : 'text-gray-600'}`}>
                      {row.highlight && <span className="mr-2">✨</span>}{row.city}
                    </td>
                    <td className={`p-4 md:p-6 ${row.highlight ? 'text-navy-900' : 'text-gray-600'}`}>{row.price}</td>
                    <td className={`p-4 md:p-6 ${row.highlight ? 'text-green-600' : 'text-gray-600'}`}>{row.yield}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
