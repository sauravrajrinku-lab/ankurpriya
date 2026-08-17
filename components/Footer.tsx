"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { BUSINESS_DETAILS, CATEGORIES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream pt-16 pb-8 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          {/* Column 1: Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-maroon flex items-center justify-center border-2 border-gold text-gold font-serif font-bold text-xl">
                AP
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Ankur Priya <span className="text-gold">Textile</span>
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              India&apos;s leading wholesale manufacturer & exporter of designer Sarees, Kurti sets, Salwar Kameez, and Mens wear. Delivering direct Surat factory prices worldwide.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-gold">
              <a
                href={BUSINESS_DETAILS.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-gold/30 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                📷
              </a>
              <a
                href={BUSINESS_DETAILS.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-gold/30 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                📘
              </a>
              <a
                href={BUSINESS_DETAILS.social.pinterest}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-gold/30 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
                aria-label="Pinterest"
              >
                📌
              </a>
              <a
                href={BUSINESS_DETAILS.social.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-gold/30 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                🐦
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links & Support */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-gold border-b border-gold/30 pb-2 inline-block">
              Support & Logistics
            </h3>
            <ul className="space-y-2 text-xs text-gray-300 font-medium">
              <li>
                <Link href="/check-cod" className="hover:text-gold transition-colors flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-gold" /> Check COD Eligibility
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-gold transition-colors">
                  Worldwide Shipping Rates
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-gold transition-colors">
                  View Wholesale Order Cart
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Wholesale Manufacturing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Bulk Enquiry & Factory Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Wholesale Categories */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-gold border-b border-gold/30 pb-2 inline-block">
              Wholesale Catalogs
            </h3>
            <ul className="space-y-2 text-xs text-gray-300 font-medium">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-gold transition-colors flex justify-between pr-4"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-amber-500 font-mono">{cat.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Care & Contact */}
          <div className="space-y-3 text-xs">
            <h3 className="font-serif text-lg font-bold text-gold border-b border-gold/30 pb-2 inline-block">
              Wholesale Contact
            </h3>
            <div className="space-y-2.5 text-gray-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{BUSINESS_DETAILS.address}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`tel:${BUSINESS_DETAILS.phone}`} className="hover:text-gold">
                  {BUSINESS_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`mailto:${BUSINESS_DETAILS.email}`} className="hover:text-gold">
                  {BUSINESS_DETAILS.email}
                </a>
              </div>
              <div className="bg-white/5 p-2.5 rounded-lg border border-gold/20 text-[11px] text-amber-200 mt-2">
                <Sparkles className="w-3.5 h-3.5 text-gold inline mr-1" /> Factory Wholesale Counter Hours: 10:00 AM - 8:00 PM (IST)
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Badges */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Ankur Priya Textile. All Rights Reserved. Surat & Jaipur Wholesale Ethnic Hub.</p>

          <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-lg border border-gray-800 text-[11px]">
            <span>Secured Payments:</span>
            <span className="text-gold font-bold">UPI / GPay</span>
            <span>•</span>
            <span className="text-gold font-bold">COD</span>
            <span>•</span>
            <span className="text-gold font-bold">Cards & NetBanking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
