"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import HeroBanner from "@/components/HeroBanner";
import CategoryTabs from "@/components/CategoryTabs";
import ProductGrid from "@/components/ProductGrid";
import TrustBadges from "@/components/TrustBadges";
import Testimonials from "@/components/Testimonials";
import WhatsAppJoin from "@/components/WhatsAppJoin";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { ArrowRight, Sparkles, CheckCircle, BadgeCheck, Quote } from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeTab === "ALL") return true;
    return product.badge === activeTab;
  });

  return (
    <div className="space-y-12 pb-8">
      {/* 1. Hero Banner Slider */}
      <HeroBanner />

      {/* 2. Top Category Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-gold font-bold text-xs uppercase tracking-widest block mb-1">
              SURAT & JAIPUR WHOLESALE CATALOGS
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-maroon">
              Explore By Category
            </h2>
          </div>
          <Link
            href="/products"
            className="mt-2 md:mt-0 text-sm font-bold text-maroon hover:text-gold flex items-center transition-colors"
          >
            <span>View All Catalogs ({PRODUCTS.length})</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-warm border border-amber-900/10 hover:border-gold transition-all duration-300 transform hover:-translate-y-1"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent flex flex-col justify-end p-3 text-white">
                <h3 className="font-serif font-bold text-sm md:text-base text-cream group-hover:text-gold transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[10px] text-amber-200">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Wholesale Catalog Section with Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center space-x-1.5 bg-cream border border-gold/40 px-3.5 py-1 rounded-full text-xs text-maroon font-semibold mb-2">
            <Sparkles className="w-4 h-4 text-gold" />
            <span>Ready Stock Wholesale Lots</span>
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-maroon">
            Featured Wholesale Collections
          </h2>
          <p className="text-charcoal-muted text-xs md:text-sm mt-1">
            Minimum Order Quantities apply. Click any product to order set lots or request WhatsApp video catalog.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <CategoryTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Responsive Product Grid */}
        <div className="mt-8">
          <ProductGrid products={filteredProducts} />
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-maroon text-gold font-bold text-sm rounded-full shadow-lg hover:bg-gold hover:text-maroon transition-all transform hover:scale-105 border-2 border-gold"
          >
            <span>Browse Full 2026 Wholesale Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. Founder & CEO Spotlight Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-cream via-white to-amber-50 rounded-3xl p-6 md:p-10 border-2 border-amber-300 shadow-warm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Owner Image with Frame */}
            <div className="lg:col-span-4 relative flex justify-center">
              <div className="relative w-64 h-80 rounded-3xl overflow-hidden border-4 border-maroon shadow-2xl group">
                <Image
                  src="/owner.jpg"
                  alt="Ankur Priya - Founder & CEO"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon via-maroon/80 to-transparent p-3 text-center text-white">
                  <span className="font-serif font-bold text-gold text-base block">Mrs. Ankur Priya</span>
                  <span className="text-[10px] text-cream uppercase tracking-wider block font-sans">Founder & Managing Director</span>
                </div>
              </div>
              <div className="absolute -bottom-2 bg-gold text-maroon font-bold text-[11px] px-3 py-1 rounded-full border-2 border-white shadow flex items-center space-x-1">
                <BadgeCheck className="w-3.5 h-3.5" />
                <span>Business Owner</span>
              </div>
            </div>

            {/* Message & Bio */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center space-x-1.5 bg-maroon text-gold px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Quote className="w-3.5 h-3.5" />
                <span>MEET OUR FOUNDER</span>
              </div>

              <h3 className="font-serif text-2xl md:text-4xl font-bold text-maroon leading-tight">
                Welcome To Ankur Priya Textile!
              </h3>

              <p className="text-charcoal text-xs md:text-sm leading-relaxed">
                &quot;I personally welcome you to India&apos;s most trusted wholesale destination. Whether you are running a retail saree boutique, selling online, or exporting Indian ethnic wear worldwide, we guarantee authentic Surat quality, direct factory prices, and fast dispatch on every order.&quot;
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-bold text-maroon">
                <span className="flex items-center bg-white px-3 py-1.5 rounded-lg border border-amber-200"><CheckCircle className="w-4 h-4 text-emerald-600 mr-1.5" /> Direct Surat Loom Owner</span>
                <span className="flex items-center bg-white px-3 py-1.5 rounded-lg border border-amber-200"><CheckCircle className="w-4 h-4 text-emerald-600 mr-1.5" /> 10,000+ Resellers Served</span>
                <span className="flex items-center bg-white px-3 py-1.5 rounded-lg border border-amber-200"><CheckCircle className="w-4 h-4 text-emerald-600 mr-1.5" /> Verified Wholesale Hub</span>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-maroon text-gold hover:bg-gold hover:text-maroon font-bold text-xs rounded-full transition-all shadow"
                >
                  <span>Read Founder&apos;s Story & Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Banner Promotion Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream border-2 border-amber-300 rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-warm">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <span className="bg-maroon text-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Surat Wholesale Special
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-maroon">
              Are You A Boutique Owner or Reseller?
            </h3>
            <p className="text-charcoal-muted text-xs md:text-sm">
              Get exclusive bulk discounts up to 15% extra off on orders above 20 sets. Custom catalog branding available for export orders.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs text-charcoal font-semibold">
              <span className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-600 mr-1" /> Video Call Selection</span>
              <span className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-600 mr-1" /> Custom Tagging</span>
              <span className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-600 mr-1" /> Express Export</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="px-6 py-3.5 bg-maroon text-cream hover:bg-gold hover:text-maroon font-bold text-xs md:text-sm rounded-xl transition-all shadow text-center"
            >
              Request Bulk Quote
            </Link>
            <Link
              href="/check-cod"
              className="px-6 py-3.5 bg-white border border-maroon text-maroon hover:bg-cream font-bold text-xs md:text-sm rounded-xl transition-all text-center"
            >
              Check Pincode COD
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us (Trust Badges) */}
      <TrustBadges />

      {/* 7. Customer Testimonials */}
      <Testimonials />

      {/* 8. WhatsApp Group Subscription */}
      <WhatsAppJoin />
    </div>
  );
}
