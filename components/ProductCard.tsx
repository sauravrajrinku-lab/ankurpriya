"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Star, CheckCircle2, MessageCircle } from "lucide-react";
import { Product, BUSINESS_DETAILS } from "@/lib/data";
import { useCartStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.minQty);
  };

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case "NEW":
        return "bg-emerald-700 text-white";
      case "PREMIUM":
        return "bg-maroon text-gold border border-gold/50";
      case "SALE":
        return "bg-amber-600 text-white";
      case "SAME DAY SHIP":
        return "bg-blue-700 text-white";
      default:
        return "hidden";
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-amber-900/10 overflow-hidden shadow-warm hover:shadow-warm-hover transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
          <Link href={`/products/${product.slug}`} className="block w-full h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </Link>

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm z-10 ${getBadgeStyle(
                product.badge
              )}`}
            >
              {product.badge}
            </span>
          )}

          {/* Minimum Order Quantity (MOQ) Tag */}
          <div className="absolute bottom-2.5 left-2.5 bg-maroon/90 backdrop-blur-sm text-gold text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-md border border-gold/40 shadow-md">
            Min {product.minQty} Pcs / Set
          </div>

          {/* COD Badge */}
          {product.codAvailable && (
            <div className="absolute top-2.5 right-2.5 bg-white/90 text-emerald-800 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center shadow-sm">
              <CheckCircle2 className="w-3 h-3 mr-0.5 text-emerald-600" /> COD
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="p-3.5 md:p-4">
          <div className="flex items-center justify-between text-xs text-charcoal-muted mb-1">
            <span className="font-semibold text-amber-900 bg-cream px-2 py-0.5 rounded border border-amber-200/60 truncate max-w-[70%]">
              {product.fabric}
            </span>
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="ml-1 font-bold text-xs text-charcoal">{product.rating}</span>
            </div>
          </div>

          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif font-bold text-charcoal text-sm md:text-base line-clamp-2 hover:text-maroon transition-colors my-1.5 leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Pricing */}
          <div className="flex items-baseline space-x-2 my-2">
            <span className="text-base md:text-lg font-bold text-maroon">
              ₹{product.price}
            </span>
            <span className="text-xs text-gray-400 line-through">
              ₹{product.originalPrice || Math.round(product.price * 1.35)}
            </span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              Wholesale Rate
            </span>
          </div>

          {/* Total Lot Price */}
          <p className="text-[11px] text-gray-500 font-sans">
            Set of {product.minQty} Pcs: <strong className="text-charcoal">₹{product.price * product.minQty}</strong>
          </p>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="px-3.5 pb-3.5 pt-1 flex items-center gap-2">
        <button
          onClick={handleQuickAdd}
          className="flex-1 bg-maroon text-cream hover:bg-gold hover:text-maroon text-xs md:text-sm font-bold py-2.5 px-3 rounded-xl transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-sm active:scale-95"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add To Cart</span>
        </button>

        <a
          href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hi Ankur Priya Textile, I want to inquire about ${product.name} (Price: ₹${product.price}/pc, MOQ: ${product.minQty} Pcs)`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white p-2.5 rounded-xl transition-colors border border-emerald-200"
          title="Inquire on WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
