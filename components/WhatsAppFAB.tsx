"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS_DETAILS } from "@/lib/data";

export default function WhatsAppFAB() {
  const whatsappUrl = `https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hi Ankur Priya Textile! I am looking for wholesale sarees, kurtis, and suits. Please share latest catalogs."
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 md:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center space-x-2 group animate-pulse-glow"
      aria-label="Direct WhatsApp Wholesale Chat"
    >
      <MessageCircle className="w-6 h-6 md:w-7 md:h-7 text-white fill-current" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-xs md:text-sm font-bold pr-1">
        Wholesale Chat
      </span>
      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gold rounded-full border-2 border-white animate-ping" />
    </a>
  );
}
