"use client";

import React from "react";
import { Sparkles, Flame, Tag, Truck, Grid } from "lucide-react";

interface CategoryTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function CategoryTabs({ activeTab, onTabChange }: CategoryTabsProps) {
  const tabs = [
    { id: "ALL", label: "View All Products", icon: Grid },
    { id: "PREMIUM", label: "Premium Wholesale", icon: Sparkles },
    { id: "NEW", label: "New Arrivals", icon: Flame },
    { id: "SALE", label: "Discounted Sale", icon: Tag },
    { id: "SAME DAY SHIP", label: "Same Day Dispatch", icon: Truck },
  ];

  return (
    <div className="flex items-center justify-center overflow-x-auto py-4 px-2 no-scrollbar scroll-smooth">
      <div className="inline-flex bg-cream p-1.5 rounded-full border border-amber-200 shadow-sm space-x-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
                isActive
                  ? "bg-maroon text-cream shadow-md scale-105"
                  : "text-charcoal hover:text-maroon hover:bg-white/60"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-gold" : "text-amber-700"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
