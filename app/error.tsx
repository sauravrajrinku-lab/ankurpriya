"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6 bg-cream/50">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border-2 border-amber-300 shadow-xl text-center space-y-4">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto border border-red-200">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h2 className="font-serif text-2xl font-bold text-maroon">Something Went Wrong</h2>
        <p className="text-xs text-charcoal-muted">
          We encountered an unexpected error while rendering this page. Please try refreshing or return to the homepage.
        </p>

        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-maroon text-gold font-bold text-xs rounded-full hover:bg-gold hover:text-maroon transition-all flex items-center space-x-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="px-5 py-2.5 bg-cream border border-amber-300 text-maroon font-bold text-xs rounded-full hover:bg-amber-100 transition-all flex items-center space-x-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
