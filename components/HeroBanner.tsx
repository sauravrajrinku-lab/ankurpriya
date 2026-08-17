"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck } from "lucide-react";
import { BUSINESS_DETAILS } from "@/lib/data";

const SLIDES = [
  {
    id: 1,
    title: "Surat Premium Silk & Zari Sarees",
    subtitle: "Direct Factory Wholesale Price • Min Order: 4 Pcs",
    description: "Discover Chinon Silk, Banarasi Jamawar, Organza & Bandhani sarees with heavy zari work designed for boutiques & exporters.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1600",
    categoryUrl: "/category/sarees",
    tag: "FESTIVE & BRIDAL CATALOG",
  },
  {
    id: 2,
    title: "Designer Kurti Sets & Anarkali Suits",
    subtitle: "Pure Jaipuri Cotton, Muslin & Chanderi Fabrics",
    description: "Trending 3-piece Kurti Pant Dupatta sets, foil printed Anarkalis & embroidered tops starting at ₹395.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1600",
    categoryUrl: "/category/kurtis",
    tag: "NEW SEASON COLLECTIONS",
  },
  {
    id: 3,
    title: "Heavy Pakistani & Sharara Salwar Suits",
    subtitle: "Ready Stock • Worldwide Courier • Cash On Delivery",
    description: "Elevate your inventory with digital printed Viscose Muslin, Sharara suit sets & unstitched dress materials.",
    image: "https://images.unsplash.com/photo-1583391733975-ac4736f88296?auto=format&fit=crop&q=80&w=1600",
    categoryUrl: "/category/salwar-kameez",
    tag: "BOUTIQUE RESELLER FAVOURITE",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative w-full h-[520px] md:h-[600px] overflow-hidden bg-charcoal">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image with Dark Gradient Overlay */}
          <div className="relative w-full h-full">
            <Image
              src={SLIDES[currentSlide].image}
              alt={SLIDES[currentSlide].title}
              fill
              priority
              className="object-cover object-center transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-maroon/95 via-maroon/75 to-transparent" />
          </div>

          {/* Slide Text Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="max-w-2xl text-white space-y-4"
              >
                <div className="inline-flex items-center space-x-2 bg-gold/20 border border-gold text-gold px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  <span>{SLIDES[currentSlide].tag}</span>
                </div>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-cream leading-tight drop-shadow-md">
                  {SLIDES[currentSlide].title}
                </h1>

                <p className="text-gold font-medium text-base md:text-xl">
                  {SLIDES[currentSlide].subtitle}
                </p>

                <p className="text-gray-200 text-sm md:text-base leading-relaxed line-clamp-2">
                  {SLIDES[currentSlide].description}
                </p>

                {/* Call to Actions */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href={SLIDES[currentSlide].categoryUrl}
                    className="px-6 py-3.5 bg-gold hover:bg-gold-light text-maroon font-bold rounded-full text-sm shadow-xl flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Browse Wholesale Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hi Ankur Priya Textile, I am interested in wholesale pricing for ${SLIDES[currentSlide].title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-full text-sm shadow-md transition-all flex items-center space-x-2"
                  >
                    <span>Instant WhatsApp Order</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Manual Slide Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-gold hover:text-maroon flex items-center justify-center backdrop-blur-md transition-colors z-10"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-gold hover:text-maroon flex items-center justify-center backdrop-blur-md transition-colors z-10"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-10">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all ${
              currentSlide === idx ? "w-8 bg-gold" : "w-2.5 bg-white/50 hover:bg-white"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
