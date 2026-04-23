import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    q: "Can Indians buy property in Dubai?",
    a: "Yes. Dubai offers full freehold ownership to Indian nationals in designated zones. No restrictions on ownership, renting, selling, or passing to heirs.",
  },
  {
    q: "What is a distress deal and why is it discounted?",
    a: "A distress deal occurs when a property owner needs to sell urgently — due to liquidity constraints, overleveraged investment positions, or personal reasons. We source these directly, giving you below-market pricing.",
  },
  {
    q: "How do I buy from India without visiting Dubai?",
    a: "It's fully possible. Power of Attorney can be granted to our representative. Documentation, DLD registration, and payment can all be handled remotely. Many of our Indian clients have never visited Dubai.",
  },
  {
    q: "What is the minimum investment?",
    a: "Studios start from AED 400,000 (~INR 95 Lakhs). 1BR apartments from AED 800,000. Distress deals can significantly reduce these entry points.",
  },
  {
    q: "How do I transfer money from India to Dubai for property purchase?",
    a: "RBI's Liberalised Remittance Scheme (LRS) allows up to USD 250,000 per financial year per individual. Joint purchases between spouses allow up to USD 500,000/year. We assist with the complete remittance process.",
  },
  {
    q: "Are distress deal listings genuine? How do I verify?",
    a: "All our listings are RERA-verified and title-deed checked before being shared with our group. We provide full documentation and third-party legal verification support on request.",
  },
  {
    q: "What is the Golden Visa and do I qualify?",
    a: "The UAE Golden Visa is a 10-year residency visa for property investors. You qualify by purchasing AED 2M+ of property. Your spouse, children, and parents can be sponsored.",
  },
  {
    q: "How quickly do distress deals sell?",
    a: "Fast. Premium distress deals typically receive 3–5 serious enquiries within 24 hours of listing. Our WhatsApp group members get first access, which is why early sign-up is strongly recommended.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-6"
          >
            Everything Indian Investors Ask Before Their First Dubai Deal
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-gray-100"
        >
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-gray-100">
                <AccordionTrigger className="text-left font-bold text-navy-900 hover:text-gold transition-colors text-base md:text-lg">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
