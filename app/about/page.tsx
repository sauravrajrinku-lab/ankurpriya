"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import TrustBadges from "@/components/TrustBadges";
import { Award, Truck, Sparkles, Building2, CheckCircle2, Quote, BadgeCheck } from "lucide-react";
import { BUSINESS_DETAILS } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Header */}
      <section className="bg-maroon text-cream py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gold relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-gold/20 border border-gold px-3.5 py-1 rounded-full text-xs font-semibold text-gold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>ESTABLISHED SURAT & JAIPUR MANUFACTURER</span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-cream">
            About Ankur Priya Textile
          </h1>
          <p className="text-gold font-medium text-base md:text-xl">
            {BUSINESS_DETAILS.tagline}
          </p>
          <p className="text-gray-200 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Empowering over 10,000 boutique owners, online resellers, and global fashion exporters with authentic Indian ethnic wear at true factory-direct wholesale pricing.
          </p>
        </div>
      </section>

      {/* Meet The Founder & CEO Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream border-2 border-gold rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Owner Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] w-full max-w-sm mx-auto rounded-3xl overflow-hidden border-4 border-maroon shadow-2xl group">
                <Image
                  src="/owner.jpg"
                  alt="Ankur Priya - Founder & CEO of Ankur Priya Textile"
                  fill
                  priority
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-maroon via-maroon/80 to-transparent p-4 text-white text-center">
                  <span className="font-serif text-lg font-bold block text-gold">Mrs. Ankur Priya</span>
                  <span className="text-xs text-cream/90 font-medium uppercase tracking-wider">Founder & Managing Director</span>
                </div>
              </div>
              <div className="absolute -bottom-3 right-4 bg-gold text-maroon font-bold text-xs px-3 py-1 rounded-full border-2 border-white shadow-lg flex items-center space-x-1">
                <BadgeCheck className="w-4 h-4 text-maroon" />
                <span>Verified Business Owner</span>
              </div>
            </div>

            {/* Founder Vision & Bio */}
            <div className="lg:col-span-7 space-y-5 text-charcoal">
              <div className="inline-flex items-center space-x-2 bg-maroon text-gold px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Quote className="w-3.5 h-3.5 text-gold" />
                <span>LEADERSHIP VISION</span>
              </div>

              <h2 className="font-serif text-2xl md:text-4xl font-bold text-maroon leading-snug">
                &quot;Our Mission Is To Democratize High-Fashion Indian Wholesale For Every Boutique & Reseller.&quot;
              </h2>

              <div className="space-y-3 text-xs md:text-sm leading-relaxed text-charcoal-muted">
                <p>
                  <strong>Mrs. Ankur Priya</strong> founded <strong>Ankur Priya Textile</strong> with a clear vision: to revolutionize the traditional ethnic wear supply chain by connecting boutique owners, exporters, and home-resellers directly with Surat and Jaipur&apos;s master artisans and loom manufacturers.
                </p>
                <p>
                  Under her leadership, Ankur Priya Textile has grown from a local Surat weaving unit into a global wholesale power hub servicing over 10,000 active retail partners across India, USA, UK, UAE, Canada, and Australia.
                </p>
                <p className="italic text-maroon font-medium border-l-4 border-gold pl-4 py-1">
                  &quot;Every piece of Saree, Kurti, or Suit that leaves our warehouse carries our personal promise of 100% genuine fabric, flawless embroidery finish, and unbeatable wholesale value.&quot;
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-maroon">
                <div className="bg-white px-4 py-2 rounded-xl border border-amber-300 shadow-sm flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Direct Loom Control</span>
                </div>
                <div className="bg-white px-4 py-2 rounded-xl border border-amber-300 shadow-sm flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Transparent Wholesale Rates</span>
                </div>
                <div className="bg-white px-4 py-2 rounded-xl border border-amber-300 shadow-sm flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Dedicated Reseller Network</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-cream p-6 rounded-3xl border border-amber-200 text-center shadow-warm">
          <div className="space-y-1">
            <span className="font-serif text-3xl md:text-4xl font-bold text-maroon">10+</span>
            <p className="text-xs text-charcoal font-semibold">Years Textile Heritage</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-3xl md:text-4xl font-bold text-maroon">50,000+</span>
            <p className="text-xs text-charcoal font-semibold">Satisfied Resellers</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-3xl md:text-4xl font-bold text-maroon">50+</span>
            <p className="text-xs text-charcoal font-semibold">Countries Delivered</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-3xl md:text-4xl font-bold text-maroon">5,000+</span>
            <p className="text-xs text-charcoal font-semibold">Active Wholesale Catalogs</p>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-gold shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200"
              alt="Ankur Priya Textile Manufacturing"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="text-gold font-bold text-xs uppercase tracking-widest block">OUR JOURNEY</span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-maroon">
              Crafting Excellence In Indian Ethnic Wear
            </h2>
            <p className="text-charcoal text-sm leading-relaxed">
              Founded in the heart of Surat&apos;s world-renowned textile market hub, <strong>Ankur Priya Textile</strong> began with a single vision: to eliminate unnecessary middlemen margins and connect boutique owners directly with primary textile looms and embroidery artisans.
            </p>
            <p className="text-charcoal text-sm leading-relaxed">
              From pure Chinon Silk and Banarasi Jamawar sarees to authentic Sanganeri hand-block printed Jaipuri cotton kurtis, every garment in our catalog undergoes rigorous quality checks before lot packaging and dispatch.
            </p>

            <div className="space-y-2 pt-2 text-xs font-semibold text-charcoal">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>State-of-the-Art Surat & Jaipur Production Unit</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Strict Pre-Shipment Fabric & Thread Count Verification</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Export Packaging for USA, UK, UAE, Canada, & Australia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-maroon">Our Core Wholesale Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-amber-900/10 shadow-warm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-charcoal">Zero Middlemen Margin</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              We pass direct factory pricing to our resellers, enabling them to earn healthy retail profit margins of 40% to 100%.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-900/10 shadow-warm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-charcoal">Same Day Warehouse Dispatch</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Our ready-stock warehouse ensures 95% of catalog orders are dispatched within 24 hours via premier courier partners like BlueDart & Delhivery.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-900/10 shadow-warm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-charcoal">Reseller Growth Support</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              We provide high-resolution unbranded photographs, video previews, and catalog PDFs to help online resellers list products effortlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* CTA Box */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-cream p-8 rounded-3xl border-2 border-gold space-y-4">
          <h3 className="font-serif text-2xl font-bold text-maroon">Ready To Partner With Us?</h3>
          <p className="text-xs text-charcoal-muted max-w-lg mx-auto">
            Visit our wholesale counter in Surat or order catalog samples directly through our website.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/products"
              className="px-6 py-3 bg-maroon text-gold font-bold text-xs rounded-full hover:bg-gold hover:text-maroon transition-all"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 bg-white border border-maroon text-maroon font-bold text-xs rounded-full hover:bg-cream transition-all"
            >
              Contact Factory Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
