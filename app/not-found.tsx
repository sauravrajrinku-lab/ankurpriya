"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-cream/40">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border-2 border-amber-300 shadow-xl text-center space-y-4">
        <div className="w-20 h-20 bg-cream text-maroon rounded-full flex items-center justify-center mx-auto border-2 border-gold font-serif text-3xl font-bold">
          404
        </div>

        <h1 className="font-serif text-2xl font-bold text-maroon">Page Not Found</h1>
        <p className="text-xs text-charcoal-muted">
          The wholesale page or catalog item you are looking for does not exist or has been moved.
        </p>

        <div className="pt-2 flex flex-col gap-2">
          <Link
            href="/products"
            className="w-full py-3 bg-maroon text-gold font-bold text-xs rounded-xl hover:bg-gold hover:text-maroon transition-all flex items-center justify-center space-x-2 shadow"
          >
            <Search className="w-4 h-4" />
            <span>Browse All Wholesale Catalogs</span>
          </Link>

          <Link
            href="/"
            className="w-full py-2.5 bg-cream border border-amber-300 text-maroon font-bold text-xs rounded-xl hover:bg-amber-100 transition-all flex items-center justify-center space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
