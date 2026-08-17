"use client";

import React from "react";
import { Truck, Globe, ShieldCheck, Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  const announcements = [
    { icon: Truck, text: "Free Shipping on Indian Bulk Orders Above ₹2000" },
    { icon: Globe, text: "Worldwide Delivery to 50+ Countries (USA, UK, UAE, Canada, Australia)" },
    { icon: ShieldCheck, text: "Cash On Delivery (COD) Available Across 25,000+ Indian Pincodes" },
    { icon: Sparkles, text: "Direct Surat & Jaipur Manufacturer Wholesale Prices — Minimum Order Quantity (MOQ) Applies" },
  ];

  return (
    <div className="bg-maroon text-amber-100 text-xs md:text-sm font-medium py-2 overflow-hidden border-b border-amber-600/30">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...announcements, ...announcements].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center space-x-2 mx-6 text-cream">
              <Icon className="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span>{item.text}</span>
              <span className="text-gold opacity-60 ml-6">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
