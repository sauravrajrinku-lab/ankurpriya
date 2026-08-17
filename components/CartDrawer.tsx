"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { BUSINESS_DETAILS } from "@/lib/data";

export default function CartDrawer() {
  const [isMounted, setIsMounted] = useState(false);

  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || !isCartOpen) return null;

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 2000;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const generateWhatsAppOrderText = () => {
    let text = `*NEW WHOLESALE ORDER - ANKUR PRIYA TEXTILE*\n\n`;
    items.forEach((item, i) => {
      text += `${i + 1}. ${item.product.name}\n`;
      text += `   - Quantity: ${item.quantity} Pcs\n`;
      text += `   - Price per Pc: ₹${item.product.price}\n`;
      text += `   - Total: ₹${item.quantity * item.product.price}\n\n`;
    });
    text += `*TOTAL ORDER AMOUNT: ₹${subtotal}*\n`;
    text += `Please confirm stock availability and shipping charges for my delivery address.`;
    return encodeURIComponent(text);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 bg-maroon text-white flex items-center justify-between border-b border-gold/30">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-gold" />
              <h2 className="font-serif font-bold text-lg text-cream">Wholesale Cart</h2>
              <span className="bg-gold text-maroon text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems} Items
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1 rounded-lg text-cream hover:bg-gold hover:text-maroon transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-cream p-3 border-b border-amber-200 text-xs">
            {amountNeededForFreeShipping > 0 ? (
              <div className="space-y-1.5">
                <div className="flex justify-between text-charcoal font-medium">
                  <span className="flex items-center">
                    <Truck className="w-4 h-4 text-maroon mr-1" /> Add <strong>₹{amountNeededForFreeShipping}</strong> more for FREE Shipping!
                  </span>
                  <span className="font-bold text-maroon">{Math.round(shippingProgress)}%</span>
                </div>
                <div className="w-full h-2 bg-amber-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-maroon transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center text-emerald-800 font-bold">
                <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-600" />
                <span>🎉 Congratulations! You unlocked FREE India Domestic Shipping!</span>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-gray-100">
            {items.length === 0 ? (
              <div className="text-center py-20 text-gray-500 space-y-3">
                <ShoppingBag className="w-16 h-16 text-amber-200 mx-auto" />
                <p className="font-serif text-lg font-bold text-maroon">Your wholesale cart is empty</p>
                <p className="text-xs max-w-xs mx-auto">
                  Browse our sarees, kurtis, and salwar suits catalog to start building your wholesale order.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-4 px-6 py-2.5 bg-maroon text-gold font-bold text-xs rounded-full hover:bg-gold hover:text-maroon transition-all"
                >
                  Explore Catalog Now
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={`${item.product.id}-${idx}`} className="pt-4 first:pt-0 flex gap-3">
                  <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-cream flex-shrink-0 border border-amber-100">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-xs text-charcoal line-clamp-2 pr-2">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                          className="text-gray-400 hover:text-red-600 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-gray-500 font-sans mt-0.5">
                        {item.product.fabric} • Min {item.product.minQty} Pcs
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              Math.max(1, item.quantity - 1),
                              item.selectedSize
                            )
                          }
                          className="p-1 text-gray-600 hover:text-maroon hover:bg-amber-100 rounded-l-lg"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1,
                              item.selectedSize
                            )
                          }
                          className="p-1 text-gray-600 hover:text-maroon hover:bg-amber-100 rounded-r-lg"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-gray-400 block text-[10px]">
                          ₹{item.product.price} / pc
                        </span>
                        <span className="text-sm font-bold text-maroon">
                          ₹{item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-4 bg-cream/80 border-t border-amber-200 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-charcoal">
                  <span>Items Subtotal</span>
                  <span className="font-bold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Shipping (India / Int.)</span>
                  <span>{amountNeededForFreeShipping === 0 ? "FREE" : "Calculated at Checkout"}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-maroon border-t border-amber-200 pt-2">
                  <span>Estimated Total</span>
                  <span>₹{subtotal}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="w-full py-3 bg-white border-2 border-maroon text-maroon hover:bg-maroon hover:text-white font-bold text-xs rounded-xl text-center transition-all flex items-center justify-center space-x-1"
                >
                  <span>View Full Cart</span>
                </Link>

                <a
                  href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${generateWhatsAppOrderText()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl text-center transition-all shadow-md flex items-center justify-center space-x-1"
                >
                  <span>WhatsApp Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
