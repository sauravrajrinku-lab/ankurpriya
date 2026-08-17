"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Search, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown, 
  PhoneCall, 
  CheckCircle,
  Sparkles
} from "lucide-react";
import { useCartStore } from "@/lib/store";
import { PRODUCTS, CATEGORIES, BUSINESS_DETAILS } from "@/lib/data";

export default function Navbar() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const openCart = useCartStore((state) => state.openCart);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  useEffect(() => {
    setIsMounted(true);
    useCartStore.persist.rehydrate();
  }, []);

  const cartCount = isMounted ? getTotalItems() : 0;

  const searchResults = searchQuery.trim().length > 1
    ? PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchFocused(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-amber-900/10 shadow-sm">
      {/* Top Header Contact Bar */}
      <div className="hidden lg:block bg-cream border-b border-amber-200/50 py-1.5 px-6 text-xs text-charcoal">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-maroon font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-gold mr-1" /> Direct Surat Manufacturer Wholesale Prices
            </span>
            <span className="text-gray-500">|</span>
            <a href={`tel:${BUSINESS_DETAILS.phone}`} className="flex items-center hover:text-maroon transition-colors">
              <PhoneCall className="w-3.5 h-3.5 mr-1 text-gold" /> {BUSINESS_DETAILS.phone}
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/check-cod" className="hover:text-maroon flex items-center font-medium">
              <CheckCircle className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Check COD Availability
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/shipping" className="hover:text-maroon">Shipping Matrix</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-cream hover:text-maroon focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-maroon flex items-center justify-center border-2 border-gold text-gold font-serif font-bold text-xl md:text-2xl shadow-md group-hover:scale-105 transition-transform">
            AP
          </div>
          <div>
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-maroon block leading-none">
              Ankur Priya <span className="text-gold font-normal">Textile</span>
            </span>
            <span className="text-[10px] md:text-xs text-charcoal-muted uppercase tracking-widest font-sans hidden sm:block">
              Wholesale Ethnic Wear Hub
            </span>
          </div>
        </Link>

        {/* Live Search Bar */}
        <div className="relative flex-1 max-w-md hidden md:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search sarees, kurtis, silk, dress material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              className="w-full pl-10 pr-10 py-2 text-sm bg-cream/70 border border-amber-200 rounded-full focus:outline-none focus:ring-2 focus:ring-maroon/30 focus:border-maroon transition-all"
            />
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-2.5" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Live Search Popup Overlay */}
          {searchFocused && searchResults.length > 0 && (
            <div 
              className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-amber-100 overflow-hidden z-50 divide-y divide-gray-100"
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="p-2 bg-cream text-xs text-amber-900 font-semibold uppercase tracking-wider">
                Matching Wholesale Catalogs
              </div>
              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  onClick={() => setSearchFocused(false)}
                  className="flex items-center space-x-3 p-2.5 hover:bg-cream/50 transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 border">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-charcoal truncate">{item.name}</p>
                    <p className="text-[11px] text-gray-500">{item.fabric} • Min {item.minQty} Pcs</p>
                  </div>
                  <span className="text-xs font-bold text-maroon">₹{item.price}</span>
                </Link>
              ))}
              <Link
                href={`/products?search=${encodeURIComponent(searchQuery)}`}
                onClick={() => setSearchFocused(false)}
                className="block p-2.5 text-center text-xs text-maroon font-bold bg-amber-50/50 hover:bg-amber-100/50"
              >
                View all results for &quot;{searchQuery}&quot; →
              </Link>
            </div>
          )}
        </div>

        {/* Action Buttons: Contact & Cart Drawer Trigger */}
        <div className="flex items-center space-x-3 md:space-x-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs md:text-sm font-semibold text-maroon bg-cream hover:bg-gold/20 border border-gold/40 rounded-full transition-all"
          >
            Bulk Enquiry
          </Link>

          <button
            onClick={openCart}
            className="relative p-2.5 rounded-full bg-maroon text-white hover:bg-gold hover:text-maroon transition-colors shadow-sm group"
            aria-label="Open Cart Drawer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gold text-maroon font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Primary Navigation Bar (Desktop) */}
      <nav className="hidden lg:block bg-maroon text-white border-t border-gold/30">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-sm font-medium">
          <div className="flex items-center space-x-1">
            <Link href="/" className="px-4 py-3 hover:bg-gold hover:text-maroon transition-colors">
              Home
            </Link>

            {/* Categories Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setCategoryDropdownOpen(true)}
              onMouseLeave={() => setCategoryDropdownOpen(false)}
            >
              <button className="px-4 py-3 flex items-center space-x-1 hover:bg-gold hover:text-maroon transition-colors">
                <span>Categories</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {categoryDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white text-charcoal shadow-2xl rounded-b-2xl border-t-2 border-gold py-2 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-cream hover:text-maroon transition-colors"
                    >
                      <span className="font-semibold">{cat.name}</span>
                      <span className="text-xs text-gray-400 font-sans">{cat.count}</span>
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-2 pt-2 px-4 pb-1">
                    <Link
                      href="/products"
                      className="block text-center text-xs font-bold text-maroon bg-cream py-2 rounded-lg hover:bg-gold hover:text-maroon transition-colors"
                    >
                      Browse Full Wholesale Catalog →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/products" className="px-4 py-3 hover:bg-gold hover:text-maroon transition-colors">
              All Products
            </Link>
            <Link href="/check-cod" className="px-4 py-3 hover:bg-gold hover:text-maroon transition-colors">
              COD Checker
            </Link>
            <Link href="/shipping" className="px-4 py-3 hover:bg-gold hover:text-maroon transition-colors">
              Shipping Rates
            </Link>
            <Link href="/about" className="px-4 py-3 hover:bg-gold hover:text-maroon transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="px-4 py-3 hover:bg-gold hover:text-maroon transition-colors">
              Contact
            </Link>
          </div>

          <div className="text-xs text-amber-200 font-sans flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Ready Stock Surat Warehouse</span>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-amber-200 px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search wholesale products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-cream border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
            />
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-2.5" />
          </form>

          <div className="flex flex-col space-y-1 font-medium pt-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-cream hover:text-maroon"
            >
              Home
            </Link>

            <div className="px-3 py-1 font-bold text-xs uppercase tracking-wider text-maroon pt-2">
              Categories
            </div>
            <div className="pl-4 grid grid-cols-2 gap-1 text-xs">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 px-2 rounded hover:bg-cream text-charcoal hover:text-maroon"
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <div className="border-t border-gray-100 my-2 pt-2" />

            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-cream hover:text-maroon"
            >
              All Products Catalog
            </Link>
            <Link
              href="/check-cod"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-cream hover:text-maroon"
            >
              Check COD Availability
            </Link>
            <Link
              href="/shipping"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-cream hover:text-maroon"
            >
              Shipping Policy & Rates
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-cream hover:text-maroon"
            >
              About Ankur Priya
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-cream hover:text-maroon"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
