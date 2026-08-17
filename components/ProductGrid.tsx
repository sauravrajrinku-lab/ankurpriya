"use client";

import React from "react";
import ProductCard from "./ProductCard";
import { Product } from "@/lib/data";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
}

export default function ProductGrid({ products, isLoading = false }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm animate-pulse space-y-3">
            <div className="bg-cream rounded-xl aspect-[3/4] w-full" />
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
            <div className="h-5 bg-amber-100 rounded w-1/3" />
            <div className="h-9 bg-gray-200 rounded-xl w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-cream/50 rounded-3xl border border-dashed border-amber-300">
        <h3 className="font-serif text-xl font-bold text-maroon mb-2">No Matching Products Found</h3>
        <p className="text-charcoal-muted text-sm max-w-md mx-auto">
          We couldn&apos;t find any wholesale items matching your filter criteria. Try resetting your search filters or browse all categories.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
