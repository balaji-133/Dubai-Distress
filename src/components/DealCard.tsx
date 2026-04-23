import { MapPin, Maximize, Calendar } from "lucide-react";
import { Button } from "./ui/button";

export interface DealProps {
  id: string;
  type: string;
  location: string;
  developer?: string;
  marketValue: number;
  dealPrice: number;
  discount: string;
  image: string;
  size?: string;
  completion?: string;
  yield?: string;
  urgency?: string;
}

const formatAED = (value: number) => {
  return new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(value);
};

export function DealCard({ deal }: { deal: DealProps }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        {/* Discount Badge */}
        <div className="absolute top-4 left-4 z-10 bg-red-600 text-white font-bold px-3 py-1 rounded-full text-sm shadow-md flex items-center">
          <span className="mr-1">🔥</span> {deal.discount}
        </div>
        
        {/* Urgency Badge */}
        {deal.urgency && (
          <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20">
            {deal.urgency}
          </div>
        )}

        <img 
          src={deal.image} 
          alt={deal.location} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        
        {/* Gradient Overlay for bottom text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
        
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-gold font-semibold text-sm mb-1">{deal.type}</p>
          <h3 className="text-white font-bold tracking-wide flex items-center">
            <MapPin className="w-4 h-4 mr-1 opacity-80" /> {deal.location}
          </h3>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-4">
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-wider mb-1 font-semibold">Market Value</p>
            <p className="text-gray-400 line-through text-sm">{formatAED(deal.marketValue)}</p>
          </div>
          <div className="text-right">
            <p className="text-navy-900 text-xs uppercase tracking-wider mb-1 font-bold">Deal Price</p>
            <p className="text-gold text-2xl font-serif font-bold">{formatAED(deal.dealPrice)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 mt-auto">
          {deal.size && (
            <div className="flex items-center text-gray-600 text-sm">
              <Maximize className="w-4 h-4 mr-2 text-gold opacity-70" />
              <span>{deal.size}</span>
            </div>
          )}
          {deal.yield && (
            <div className="flex items-center text-gray-600 text-sm">
              <span className="font-bold text-green-600 mr-2 bg-green-100 px-1.5 rounded">ROI</span>
              <span>{deal.yield} Yield</span>
            </div>
          )}
          {deal.completion && (
            <div className="flex items-center text-gray-600 text-sm">
              <Calendar className="w-4 h-4 mr-2 text-gold opacity-70" />
              <span>{deal.completion}</span>
            </div>
          )}
        </div>

        <Button className="w-full bg-navy-900 hover:bg-navy-800 text-white font-medium py-6 rounded-xl mt-auto transition-all">
          Enquire About This Deal
        </Button>
      </div>
    </div>
  );
}
