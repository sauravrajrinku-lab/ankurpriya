"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-amber-50 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl border-2 border-amber-300 shadow-xl text-center space-y-4">
          <h2 className="font-serif text-2xl font-bold text-red-800">Critical Error</h2>
          <p className="text-xs text-gray-600">A global application error occurred.</p>
          <button
            onClick={() => reset()}
            className="px-6 py-2.5 bg-red-800 text-white font-bold text-xs rounded-full hover:bg-red-700"
          >
            Reset Application
          </button>
        </div>
      </body>
    </html>
  );
}
