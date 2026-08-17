"use client";

import React from "react";
import { Tag, Sparkles, ShieldCheck, Globe, Award, Headphones } from "lucide-react";

export default function TrustBadges() {
  const points = [
    {
      icon: Tag,
      title: "Lowest Wholesale Price",
      description: "Direct Surat & Jaipur factory rates without middlemen margins.",
    },
    {
      icon: Sparkles,
      title: "5000+ Wide Collection",
      description: "New catalogs updated daily in Sarees, Kurtis, and Suits.",
    },
    {
      icon: ShieldCheck,
      title: "Cash On Delivery (COD)",
      description: "Available across 25,000+ pincodes across India.",
    },
    {
      icon: Globe,
      title: "Worldwide Express Shipping",
      description: "Fast door delivery to USA, UK, UAE, Canada & Australia.",
    },
    {
      icon: Award,
      title: "100% Genuine Fabrics",
      description: "Strict quality check before dispatch for every catalog.",
    },
    {
      icon: Headphones,
      title: "Dedicated Reseller Support",
      description: "Instant WhatsApp & phone support for boutiques & resellers.",
    },
  ];

  return (
    <section className="py-12 bg-cream/70 border-y border-amber-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-gold font-bold text-xs uppercase tracking-widest block mb-1">
            WHY ANKUR PRIYA TEXTILE
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-maroon">
            India&apos;s Preferred Wholesale Destination
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {points.map((point, idx) => {
            const Icon = point.icon;
            return (
              <div
                key={idx}
                className="bg-white p-4 rounded-2xl border border-amber-900/10 shadow-warm hover:shadow-warm-hover text-center transition-all duration-300 flex flex-col items-center justify-center group"
              >
                <div className="w-12 h-12 rounded-full bg-maroon/10 text-maroon group-hover:bg-maroon group-hover:text-gold flex items-center justify-center mb-3 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-charcoal text-xs md:text-sm mb-1 line-clamp-1">
                  {point.title}
                </h3>
                <p className="text-[11px] text-charcoal-muted leading-tight line-clamp-2">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
