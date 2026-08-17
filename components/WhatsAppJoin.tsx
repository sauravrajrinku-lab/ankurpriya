"use client";

import React, { useState } from "react";
import { MessageSquare, Bell, CheckCircle2 } from "lucide-react";
import { BUSINESS_DETAILS } from "@/lib/data";

const COUNTRIES = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "+1", flag: "🇺🇸", name: "USA / Canada" },
  { code: "+44", flag: "🇬🇧", name: "United Kingdom" },
  { code: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "+65", flag: "🇸🇬", name: "Singapore" },
];

export default function WhatsAppJoin() {
  const [countryCode, setCountryCode] = useState("+91");
  const [mobileNumber, setMobileNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileNumber.trim().length >= 8) {
      setSubmitted(true);
      const text = encodeURIComponent(
        `Hi Ankur Priya Textile! Please add my number (${countryCode} ${mobileNumber}) to your Wholesale Catalog WhatsApp Group for daily new arrivals.`
      );
      window.open(`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${text}`, "_blank");
    }
  };

  return (
    <section className="py-12 bg-maroon-gradient-bg text-cream relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="w-14 h-14 bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
          <MessageSquare className="w-7 h-7" />
        </div>

        <h2 className="font-serif text-2xl md:text-4xl font-bold mb-2">
          Join 50,000+ Wholesale Buyers on WhatsApp
        </h2>
        <p className="text-gold text-sm md:text-base max-w-xl mx-auto mb-6">
          Get daily updates on new Surat saree catalogs, ready-stock Kurti sets, discount offers, and video catalogs before anyone else!
        </p>

        {submitted ? (
          <div className="bg-emerald-900/80 border border-emerald-400/50 p-4 rounded-2xl max-w-md mx-auto text-emerald-200 flex items-center justify-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span className="text-sm font-semibold">Opening WhatsApp! You will receive catalog broadcasts.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-2">
            {/* Country Selector */}
            <div className="w-full sm:w-auto">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-full px-3 py-3 rounded-xl bg-white text-charcoal text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold border-2 border-gold"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} ({c.name})
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Number Input */}
            <div className="w-full flex-1">
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ""))}
                required
                className="w-full px-4 py-3 rounded-xl bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-gold font-medium border-2 border-gold placeholder:text-gray-400"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-gold hover:bg-gold-light text-maroon font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center space-x-2 whitespace-nowrap active:scale-95"
            >
              <Bell className="w-4 h-4" />
              <span>Join Group</span>
            </button>
          </form>
        )}

        <p className="text-xs text-cream/70 mt-4">
          🔒 100% Privacy Guaranteed. No spamming, only daily wholesale catalogs & broadcast offers.
        </p>
      </div>
    </section>
  );
}
