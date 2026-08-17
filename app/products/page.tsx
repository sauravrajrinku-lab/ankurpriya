"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { Filter, Search, RotateCcw, SlidersHorizontal, Check } from "lucide-react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedFabric, setSelectedFabric] = useState<string>("ALL");
  const [codOnly, setCodOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [sortBy, setSortBy] = useState<string>("NEWEST");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Extract unique fabrics
  const fabrics = useMemo(() => {
    const set = new Set(PRODUCTS.map((p) => p.fabric));
    return Array.from(set);
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesFabric = p.fabric.toLowerCase().includes(q);
        const matchesCategory = p.category.toLowerCase().includes(q);
        if (!matchesName && !matchesFabric && !matchesCategory) return false;
      }

      // Category
      if (selectedCategory !== "ALL" && p.category !== selectedCategory) {
        return false;
      }

      // Fabric
      if (selectedFabric !== "ALL" && p.fabric !== selectedFabric) {
        return false;
      }

      // Price
      if (p.price > maxPrice) return false;

      // COD
      if (codOnly && !p.codAvailable) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "PRICE_LOW_HIGH") return a.price - b.price;
      if (sortBy === "PRICE_HIGH_LOW") return b.price - a.price;
      if (sortBy === "RATING") return b.rating - a.rating;
      return b.id.localeCompare(a.id); // Default newest
    });
  }, [searchQuery, selectedCategory, selectedFabric, maxPrice, codOnly, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
    setSelectedFabric("ALL");
    setCodOnly(false);
    setMaxPrice(3000);
    setSortBy("NEWEST");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Title & Search Header */}
      <div className="bg-cream/80 p-6 rounded-3xl border border-amber-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-gold font-bold text-xs uppercase tracking-widest block">
            2026 SURAT & JAIPUR CATALOGS
          </span>
          <h1 className="font-serif text-2xl md:text-4xl font-bold text-maroon">
            All Wholesale Products
          </h1>
          <p className="text-xs text-charcoal-muted mt-1">
            Showing {filteredProducts.length} wholesale ethnic wear designs
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-72">
            <input
              type="text"
              placeholder="Search catalog or fabric..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs md:text-sm bg-white border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          </div>

          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden p-2.5 bg-maroon text-gold rounded-xl flex items-center space-x-1 font-bold text-xs"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters (Desktop & Mobile) */}
        <aside
          className={`md:w-64 flex-shrink-0 space-y-6 bg-white p-5 rounded-2xl border border-amber-900/10 shadow-warm h-fit ${
            mobileFilterOpen ? "block" : "hidden md:block"
          }`}
        >
          <div className="flex items-center justify-between border-b border-amber-100 pb-3">
            <div className="flex items-center space-x-2 font-serif font-bold text-base text-maroon">
              <Filter className="w-4 h-4 text-gold" />
              <span>Catalog Filters</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-[11px] text-maroon hover:text-gold flex items-center font-semibold"
            >
              <RotateCcw className="w-3 h-3 mr-1" /> Reset
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal block">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full p-2.5 bg-cream text-xs font-semibold rounded-xl border border-amber-200 text-charcoal focus:outline-none focus:ring-2 focus:ring-maroon"
            >
              <option value="NEWEST">Newest Catalog First</option>
              <option value="PRICE_LOW_HIGH">Price: Low to High</option>
              <option value="PRICE_HIGH_LOW">Price: High to Low</option>
              <option value="RATING">Highest Customer Rating</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal block">Category</label>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory("ALL")}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                  selectedCategory === "ALL"
                    ? "bg-maroon text-cream font-bold"
                    : "hover:bg-cream text-charcoal"
                }`}
              >
                <span>All Categories</span>
                {selectedCategory === "ALL" && <Check className="w-3.5 h-3.5 text-gold" />}
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                    selectedCategory === cat.slug
                      ? "bg-maroon text-cream font-bold"
                      : "hover:bg-cream text-charcoal"
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.slug && <Check className="w-3.5 h-3.5 text-gold" />}
                </button>
              ))}
            </div>
          </div>

          {/* Fabric Type Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal block">Fabric Material</label>
            <select
              value={selectedFabric}
              onChange={(e) => setSelectedFabric(e.target.value)}
              className="w-full p-2.5 bg-cream text-xs font-medium rounded-xl border border-amber-200 text-charcoal focus:outline-none focus:ring-2 focus:ring-maroon"
            >
              <option value="ALL">All Fabrics</option>
              {fabrics.map((fab) => (
                <option key={fab} value={fab}>
                  {fab}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-charcoal">
              <span>Max Unit Price:</span>
              <span className="text-maroon">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="300"
              max="3000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-maroon"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>₹300</span>
              <span>₹3000</span>
            </div>
          </div>

          {/* COD Toggle Filter */}
          <div className="pt-2 border-t border-amber-100">
            <label className="flex items-center space-x-2.5 cursor-pointer text-xs font-semibold text-charcoal">
              <input
                type="checkbox"
                checked={codOnly}
                onChange={(e) => setCodOnly(e.target.checked)}
                className="w-4 h-4 text-maroon accent-maroon rounded"
              />
              <span>COD Available Only</span>
            </label>
          </div>
        </aside>

        {/* Product Grid Listing */}
        <main className="flex-1">
          <ProductGrid products={filteredProducts} />
        </main>
      </div>
    </div>
  );
}

export default function AllProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-maroon font-bold">Loading Wholesale Catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
