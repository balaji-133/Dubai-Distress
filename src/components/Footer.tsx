import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <>
      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-3 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden flex gap-3">
        <Button className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold h-12 shadow-md flex items-center justify-center gap-2">
          <MessageCircle className="w-5 h-5" /> Chat
        </Button>
        <a href="#deals" className="flex-1">
          <Button className="w-full bg-gold hover:bg-gold-hover text-navy-900 font-bold h-12 shadow-md">
            See Deals
          </Button>
        </a>
      </div>

      {/* Floating WhatsApp Button for Desktop */}
      <a href="#contact" className="hidden md:flex fixed justify-center items-center bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full shadow-2xl transition-transform hover:scale-110 animate-bounce">
         <MessageCircle className="w-8 h-8" />
      </a>

      {/* Main Footer */}
      <footer className="bg-navy-900 pt-16 pb-24 md:pb-8 border-t border-white/10 text-gray-400">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1 border-r border-white/5 pr-4">
              <span className="text-white font-serif text-2xl font-bold tracking-tight block mb-2">
                Dubai Distress Deals
              </span>
              <p className="text-sm">Exclusive Off-Market Opportunities. Access properties priced below market value.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#deals" className="hover:text-gold transition-colors">Deals</a></li>
                <li><a href="#why-now" className="hover:text-gold transition-colors">Why Dubai</a></li>
                <li><a href="#how-it-works" className="hover:text-gold transition-colors">How It Works</a></li>
                <li><a href="#faq" className="hover:text-gold transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm">
                <li>Email: invest@dubaidistressdeals.com</li>
                <li>WhatsApp: +971 50 123 4567</li>
                <li>Dubai Head Office</li>
              </ul>
            </div>
          </div>
          <div className="text-xs border-t border-white/5 pt-8 text-center md:text-left space-y-4">
            <p>
              Disclaimer: All deals are subject to RERA verification. Past performance does not guarantee future returns. Investment in real estate carries risk. This page is not financial advice. Dubai Distress Deals is a registered real estate agency in Dubai, RERA License No. XXXXXX.
            </p>
            <p>&copy; 2026 Dubai Distress Deals. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
