"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { BUSINESS_DETAILS } from "@/lib/data";
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  ArrowLeft,
  MessageCircle
} from "lucide-react";

export default function CartPage() {
  const [isMounted, setIsMounted] = useState(false);

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  useEffect(() => {
    setIsMounted(true);
    useCartStore.persist.rehydrate();
  }, []);

  if (!isMounted) return null;

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 2000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = isFreeShipping ? 0 : 150;
  const grandTotal = subtotal + shippingFee;

  const generateWhatsAppOrderText = () => {
    let text = `*WHOLESALE ORDER SUMMARY - ANKUR PRIYA TEXTILE*\n\n`;
    items.forEach((item, i) => {
      text += `${i + 1}. *${item.product.name}*\n`;
      text += `   - Quantity: ${item.quantity} Pcs\n`;
      text += `   - Price: ₹${item.product.price} / pc\n`;
      text += `   - Lot Subtotal: ₹${item.quantity * item.product.price}\n\n`;
    });
    text += `*SUBTOTAL: ₹${subtotal}*\n`;
    text += `*SHIPPING: ${shippingFee === 0 ? "FREE INDIA DOMESTIC" : `₹${shippingFee}`}*\n`;
    text += `*GRAND TOTAL: ₹${grandTotal}*\n\n`;
    text += `Please confirm availability & bank payment / COD details.`;
    return encodeURIComponent(text);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto text-maroon border border-amber-300">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-maroon">Your Wholesale Cart Is Empty</h1>
        <p className="text-charcoal-muted text-sm max-w-md mx-auto">
          You haven&apos;t added any wholesale saree, kurti, or suit sets to your cart yet. Explore our 2026 catalogs now.
        </p>
        <div>
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-maroon text-gold font-bold text-sm rounded-full shadow-lg hover:bg-gold hover:text-maroon transition-all"
          >
            <span>Explore Wholesale Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between border-b border-amber-200 pb-4">
        <div>
          <Link href="/products" className="text-xs font-bold text-maroon hover:underline flex items-center mb-1">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Continue Shopping
          </Link>
          <h1 className="font-serif text-2xl md:text-4xl font-bold text-maroon">
            Wholesale Order Review ({totalItems} Pcs)
          </h1>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-red-600 hover:text-red-800 font-semibold flex items-center"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Items Table (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {items.map((item, idx) => (
            <div
              key={`${item.product.id}-${idx}`}
              className="bg-white p-4 md:p-5 rounded-2xl border border-amber-900/10 shadow-warm flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-4 w-full sm:w-auto">
                <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-cream flex-shrink-0 border border-amber-100">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <span className="text-[10px] font-bold text-maroon bg-cream px-2 py-0.5 rounded border border-amber-200">
                    {item.product.fabric}
                  </span>
                  <h3 className="font-serif font-bold text-sm text-charcoal mt-1 line-clamp-2">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">
                    ₹{item.product.price} / pc • Min {item.product.minQty} Pcs
                  </p>
                  {item.selectedSize && (
                    <span className="text-[11px] text-amber-800 font-medium">
                      Size: {item.selectedSize}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0">
                {/* Quantity Controls */}
                <div className="flex items-center border border-amber-300 rounded-xl bg-cream/50">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, Math.max(1, item.quantity - 1), item.selectedSize)
                    }
                    className="px-3 py-1.5 text-charcoal font-bold hover:bg-amber-200 rounded-l-xl"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-bold text-maroon text-xs">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedSize)}
                    className="px-3 py-1.5 text-charcoal font-bold hover:bg-amber-200 rounded-r-xl"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right">
                  <span className="text-sm font-bold text-maroon block">
                    ₹{item.product.price * item.quantity}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                    className="text-[11px] text-gray-400 hover:text-red-600 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Order Summary Panel (4 cols) */}
        <div className="lg:col-span-4 bg-cream p-6 rounded-3xl border-2 border-gold shadow-xl space-y-5">
          <h2 className="font-serif font-bold text-xl text-maroon border-b border-amber-300 pb-3">
            Wholesale Order Summary
          </h2>

          <div className="space-y-3 text-xs text-charcoal">
            <div className="flex justify-between">
              <span>Total Pieces</span>
              <span className="font-bold">{totalItems} Pcs</span>
            </div>
            <div className="flex justify-between">
              <span>Lot Subtotal</span>
              <span className="font-bold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Estimated Shipping</span>
              <span className="font-bold text-emerald-700">
                {isFreeShipping ? "FREE (India)" : `₹${shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Cash On Delivery (COD)</span>
              <span className="font-bold text-emerald-700">Available</span>
            </div>

            <div className="border-t border-amber-300 pt-3 flex justify-between text-base font-bold text-maroon">
              <span>Total Estimated Amount</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          <div className="bg-white p-3 rounded-xl border border-amber-200 text-[11px] text-charcoal-muted space-y-1">
            <span className="flex items-center text-maroon font-bold">
              <Truck className="w-3.5 h-3.5 mr-1 text-gold" /> Dispatch Policy
            </span>
            <p>Ready stock orders dispatched within 24 hours. Tracking code sent on WhatsApp.</p>
          </div>

          <a
            href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${generateWhatsAppOrderText()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-2xl text-center transition-all shadow-lg flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Proceed to WhatsApp Checkout</span>
          </a>

          <div className="flex items-center justify-center space-x-2 text-[11px] text-gray-500 font-semibold pt-1">
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>100% Genuine Direct Factory Assurance</span>
          </div>
        </div>
      </div>
    </div>
  );
}
