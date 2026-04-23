import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { MessageCircle, Send, CheckCircle2 } from "lucide-react";

export function LeadCapture() {
  const [waStep, setWaStep] = useState(0); // 0 = default form, 1 = quiz running, 2 = success link
  const [formData, setFormData] = useState({ name: "", phone: "", budget: "", goal: "" });

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Quiz submitted to webhook:", formData);
    setWaStep(2);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted");
    alert("Thanks! Our consultant will call you within 24 hours.");
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* WhatsApp Group Box */}
          <div className="bg-navy-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-green-500 rounded-full blur-[100px] opacity-20"></div>
            
            <AnimatePresence mode="wait">
              {waStep === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  key="step0"
                >
                  <h3 className="text-3xl font-serif font-bold mb-4">
                    Get Distress Deal Alerts Before They Go Public
                  </h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Our WhatsApp group members get first access to off-market deals — many sell within 24–48 hours of being listed. Join 500+ serious Indian investors. No spam, only deals.
                  </p>
                  <Button 
                    onClick={() => setWaStep(1)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-6 text-lg rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-green-500/20"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Join Exclusive WhatsApp Group
                  </Button>
                </motion.div>
              )}

              {waStep === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  key="step1"
                >
                  <h4 className="text-xl font-bold mb-2">Quick Pre-Qualification</h4>
                  <p className="text-sm text-gray-400 mb-6">Takes 30 seconds. Helps us match you with the right deals.</p>
                  
                  <form onSubmit={handleQuizSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold mb-1 block">Your Name</label>
                      <Input required placeholder="Ex: Rajesh Kumar" className="bg-navy-800 border-navy-700 h-12" onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-xs font-semibold mb-1 block">WhatsApp Number</label>
                      <Input required type="tel" placeholder="+91 98765 43210" className="bg-navy-800 border-navy-700 h-12" onChange={e => setFormData({...formData, phone: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-xs font-semibold mb-1 block">Investment Budget</label>
                      <select required className="w-full bg-navy-800 border border-navy-700 rounded-md h-12 px-3 text-sm" onChange={e => setFormData({...formData, budget: e.target.value})}>
                        <option value="">Select budget range...</option>
                        <option value="Under 1M">Under AED 1M</option>
                        <option value="1M-3M">AED 1M – 3M</option>
                        <option value="3M-10M">AED 3M – 10M</option>
                        <option value="10M+">AED 10M+</option>
                      </select>
                    </div>
                    
                    <div className="pt-4 flex gap-3">
                      <Button type="button" variant="ghost" onClick={() => setWaStep(0)} className="text-gray-400 hover:text-white">Back</Button>
                      <Button type="submit" className="flex-1 bg-gold hover:bg-gold-hover text-navy-900 font-bold h-12">Submit & Get Link</Button>
                    </div>
                  </form>
                </motion.div>
              )}

              {waStep === 2 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  key="step2" className="text-center py-8"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h4 className="text-2xl font-bold mb-2">You're Approved!</h4>
                  <p className="text-gray-300 mb-8">Click below to join the private group.</p>
                  <a href="#">
                    <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-6 text-lg rounded-xl flex items-center gap-2">
                       <MessageCircle className="w-6 h-6" /> Open WhatsApp
                    </Button>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Form */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-4">
                Get a Free Dubai Investment Consultation
              </h2>
              <p className="text-gray-600">
                Our Dubai-based experts will identify the best distress deals for your budget and goals within 24 hours. No obligation.
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700">Full Name</label>
                  <Input required placeholder="Enter your full name" className="h-12 border-gray-300" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700">WhatsApp Number</label>
                  <Input required type="tel" defaultValue="+91 " className="h-12 border-gray-300" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  <Input required type="email" placeholder="you@example.com" className="h-12 border-gray-300" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700">City (India)</label>
                  <Input placeholder="E.g. Mumbai, Delhi" className="h-12 border-gray-300" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Message (Optional)</label>
                <Textarea placeholder="Any specific requirements?" className="border-gray-300 resize-none h-24" />
              </div>

              <div className="flex items-start space-x-2 pt-2">
                <Checkbox id="terms" required className="mt-1" />
                <label htmlFor="terms" className="text-sm text-gray-600 leading-tight">
                  I agree to be contacted regarding Dubai property investment opportunities. Your data is stored securely.
                </label>
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full bg-navy-900 hover:bg-navy-800 text-white py-6 text-lg rounded-xl shadow-xl flex items-center gap-2">
                   Book Free Consultation <Send className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
