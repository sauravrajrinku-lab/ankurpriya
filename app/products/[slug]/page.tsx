"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ShoppingBag, 
  MessageCircle, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  ChevronRight,
  Package
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, BUSINESS_DETAILS } from "@/lib/data";
import { useCartStore } from "@/lib/store";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizeOptions?.[0] || "Free Size");
  const [quantity, setQuantity] = useState<number>(product.minQty);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize);
    const text = encodeURIComponent(
      `Hi Ankur Priya Textile! I want to BUY NOW:\n- Product: ${product.name}\n- Fabric: ${product.fabric}\n- Lot Qty: ${quantity} Pcs\n- Size/Set: ${selectedSize}\n- Price Total: ₹${quantity * product.price}`
    );
    window.open(`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${text}`, "_blank");
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.type === product.type)
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs text-charcoal-muted">
        <Link href="/" className="hover:text-maroon">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/products" className="hover:text-maroon">Products</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/category/${product.category}`} className="hover:text-maroon capitalize">{product.category}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-maroon font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Column: Image Gallery (5 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden bg-cream border border-amber-200 shadow-warm">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />

            {product.badge && (
              <span className="absolute top-4 left-4 bg-maroon text-gold border border-gold/40 text-xs font-bold px-3 py-1 rounded-full uppercase shadow">
                {product.badge}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`relative w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    activeImage === imgUrl ? "border-maroon shadow-md scale-105" : "border-gray-200 hover:border-amber-400"
                  }`}
                >
                  <Image src={imgUrl} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Specs & Ordering (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center space-x-2 text-xs mb-2">
              <span className="bg-amber-100 text-maroon font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                {product.fabric}
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-emerald-700 font-semibold flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Factory Ready Stock
              </span>
            </div>

            <h1 className="font-serif text-2xl md:text-3xl font-bold text-maroon leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center space-x-3 mt-3">
              <div className="flex items-center text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-current" : "text-gray-300"}`} />
                ))}
                <span className="ml-2 font-bold text-xs text-charcoal">{product.rating} / 5</span>
              </div>
              <span className="text-xs text-gray-400">({product.reviewsCount} Reseller Reviews)</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-cream border border-amber-200 p-5 rounded-2xl space-y-2">
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold text-maroon">₹{product.price}</span>
              <span className="text-sm text-gray-400 line-through">
                ₹{product.originalPrice || Math.round(product.price * 1.35)}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Direct Wholesale Price / Pc
              </span>
            </div>

            <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between text-xs font-medium text-charcoal">
              <span className="flex items-center">
                <Package className="w-4 h-4 text-maroon mr-1.5" />
                Minimum Wholesale Order (MOQ): <strong>{product.minQty} Pcs / Set</strong>
              </span>
              <span className="text-maroon font-bold text-sm">
                Total Set Lot: ₹{product.price * quantity}
              </span>
            </div>
          </div>

          {/* Size / Option Selector */}
          {product.sizeOptions && product.sizeOptions.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal block">Select Size / Assortment:</label>
              <div className="flex flex-wrap gap-2">
                {product.sizeOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedSize(opt)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      selectedSize === opt
                        ? "bg-maroon text-cream border-maroon shadow-md"
                        : "bg-white text-charcoal border-gray-200 hover:border-maroon"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Controls */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal block">
              Quantity (Pcs): <span className="text-gray-500 font-normal">(Increments of Min {product.minQty} Pcs)</span>
            </label>
            <div className="flex items-center space-x-3">
              <div className="flex items-center border-2 border-amber-300 rounded-xl bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(product.minQty, q - product.minQty))}
                  className="px-3 py-2 text-charcoal font-bold hover:bg-cream"
                >
                  -
                </button>
                <span className="px-4 font-bold text-maroon text-sm">{quantity} Pcs</span>
                <button
                  onClick={() => setQuantity((q) => q + product.minQty)}
                  className="px-3 py-2 text-charcoal font-bold hover:bg-cream"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-charcoal-muted font-mono">
                (= {quantity / product.minQty} Catalog Sets)
              </span>
            </div>
          </div>

          {/* Added to Cart Notification Banner */}
          {addedToast && (
            <div className="bg-emerald-800 text-cream p-3 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn">
              <span className="flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2 text-gold" /> Added {quantity} Pcs of {product.name} to Cart!
              </span>
              <Link href="/cart" className="underline font-bold text-gold">Go to Cart →</Link>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className="py-4 bg-maroon hover:bg-gold hover:text-maroon text-cream font-bold rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2 active:scale-95 text-sm"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Add Lot To Cart</span>
            </button>

            <button
              onClick={handleBuyNow}
              className="py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2 active:scale-95 text-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Buy Now on WhatsApp</span>
            </button>
          </div>

          {/* Key Specifications & Guarantees */}
          <div className="border-t border-amber-200 pt-5 space-y-3 text-xs text-charcoal">
            <div className="grid grid-cols-2 gap-3 bg-cream/60 p-4 rounded-2xl border border-amber-200/50">
              <div>
                <span className="text-gray-400 block text-[10px]">Fabric Material</span>
                <strong className="text-maroon">{product.fabric}</strong>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px]">Work Type</span>
                <strong className="text-charcoal">{product.workType}</strong>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px]">Stitch Finish</span>
                <strong className="text-charcoal">{product.stitchType}</strong>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px]">COD Status</span>
                <strong className="text-emerald-700 font-bold">
                  {product.codAvailable ? "COD Available" : "Prepaid Only"}
                </strong>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs text-charcoal-muted pt-2">
              <span className="flex items-center"><Truck className="w-4 h-4 text-maroon mr-1" /> 3-5 Days India Delivery</span>
              <span className="flex items-center"><ShieldCheck className="w-4 h-4 text-gold mr-1" /> 100% Quality Checked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Wholesale Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-10 border-t border-amber-200">
          <div className="flex justify-between items-end mb-6">
            <div>
              <span className="text-gold font-bold text-xs uppercase tracking-widest block">MATCHING CATALOGS</span>
              <h2 className="font-serif text-2xl font-bold text-maroon">Related Wholesale Designs</h2>
            </div>
            <Link href="/products" className="text-xs font-bold text-maroon hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
