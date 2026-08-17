"use client";

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { ArrowLeft, Sparkles } from "lucide-react";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const categoryInfo = CATEGORIES.find((c) => c.slug === params.slug);

  if (!categoryInfo) {
    // If slug doesn't match standard categories, try matching product category
    const hasProducts = PRODUCTS.some((p) => p.category === params.slug);
    if (!hasProducts) {
      notFound();
    }
  }

  const categoryName = categoryInfo ? categoryInfo.name : params.slug.replace("-", " ").toUpperCase();
  const categoryProducts = PRODUCTS.filter((p) => p.category === params.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-maroon text-cream rounded-3xl p-8 md:p-12 relative overflow-hidden border-2 border-gold shadow-xl">
        <div className="relative z-10 space-y-3 max-w-2xl">
          <Link
            href="/products"
            className="inline-flex items-center text-xs font-bold text-gold hover:text-white mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to All Wholesale Catalogs
          </Link>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-cream">
            Wholesale {categoryName}
          </h1>
          <p className="text-gold text-xs md:text-sm font-medium">
            Explore Surat & Jaipur factory price {categoryName.toLowerCase()} catalogs. High margin items for boutique resellers.
          </p>
          <div className="pt-2 inline-flex items-center space-x-2 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-amber-200 border border-gold/30">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>{categoryProducts.length} Wholesale Sets Available</span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main>
        <ProductGrid products={categoryProducts} />
      </main>

      {/* Category Bottom Promo */}
      <div className="bg-cream p-6 rounded-2xl border border-amber-200 text-center space-y-2 max-w-3xl mx-auto">
        <h3 className="font-serif font-bold text-lg text-maroon">
          Looking For Bulk Quantities of {categoryName}?
        </h3>
        <p className="text-xs text-charcoal-muted">
          We manufacture custom colors and high-volume orders for export houses, online brands, and chain stores. Contact our wholesale export desk for custom quotes.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-block px-6 py-2.5 bg-maroon text-gold font-bold text-xs rounded-full hover:bg-gold hover:text-maroon transition-all"
          >
            Contact Factory Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
