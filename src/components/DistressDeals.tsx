import { motion } from "framer-motion";
import { DealCard, type DealProps } from "./DealCard";

const deals: DealProps[] = [
  {
    id: "1",
    type: "1BR Apartment",
    location: "Downtown Dubai — Burj Views",
    marketValue: 1650000,
    dealPrice: 1250000,
    discount: "24% Off",
    image: "https://images.unsplash.com/photo-1546412414-8035e1776c9a?q=80&w=2670&auto=format&fit=crop",
    size: "950 sqft",
    yield: "7.8%",
    completion: "Ready",
    urgency: "3 Buyers Viewing"
  },
  {
    id: "2",
    type: "Studio + Study",
    location: "Business Bay — Canal Tower",
    marketValue: 1100000,
    dealPrice: 850000,
    discount: "23% Off",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2670&auto=format&fit=crop",
    yield: "8.2%",
    completion: "Ready",
    urgency: "Listed 2 Days Ago"
  },
  {
    id: "3",
    type: "2BR Apartment",
    location: "JVC — Binghatti Heights",
    marketValue: 1450000,
    dealPrice: 1100000,
    discount: "24% Off",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2670&auto=format&fit=crop",
    size: "1,250 sqft",
    yield: "8.5%",
    completion: "Ready"
  },
  {
    id: "4",
    type: "2BR Apartment",
    location: "Dubai Marina — Trident Bayside",
    marketValue: 2600000,
    dealPrice: 1950000,
    discount: "25% Off",
    image: "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?q=80&w=2670&auto=format&fit=crop",
    size: "1,550 sqft",
    yield: "7.1%",
    urgency: "Hot Deal"
  },
  {
    id: "5",
    type: "4BR Villa",
    location: "Palm Jumeirah — Garden Homes",
    marketValue: 18000000,
    dealPrice: 13500000,
    discount: "25% Off",
    image: "https://images.unsplash.com/photo-1613490900233-141c5560d75d?q=80&w=2667&auto=format&fit=crop",
    size: "5,000 sqft",
    completion: "Ready",
  },
  {
    id: "6",
    type: "3BR Townhouse",
    location: "DAMAC Hills — Akoya Oxygen",
    marketValue: 2200000,
    dealPrice: 1700000,
    discount: "23% Off",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
    yield: "7.5%",
  }
];

export function DistressDeals() {
  return (
    <section id="deals" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-4"
            >
              This Week's Exclusive <span className="text-gold">Distress Deals</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-600"
            >
              Updated regularly. These deals disappear fast — join our WhatsApp group for instant alerts before they go public.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <DealCard deal={deal} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
