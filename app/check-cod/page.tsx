"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, Search, ShieldCheck, MapPin, AlertCircle } from "lucide-react";

export default function CheckCODPage() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<{
    searched: boolean;
    available: boolean;
    locationName?: string;
    courier?: string;
    eta?: string;
    maxCodAmount?: string;
  } | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pincode.trim();

    if (cleanPin.length !== 6 || isNaN(Number(cleanPin))) {
      setResult({
        searched: true,
        available: false,
      });
      return;
    }

    // Mock Pincode database simulation
    const isUnserviceable = cleanPin.startsWith("99") || cleanPin.startsWith("00");

    if (!isUnserviceable) {
      const cities: Record<string, string> = {
        "395": "Surat, Gujarat",
        "380": "Ahmedabad, Gujarat",
        "110": "New Delhi, NCR",
        "400": "Mumbai, Maharashtra",
        "700": "Kolkata, West Bengal",
        "600": "Chennai, Tamil Nadu",
        "500": "Hyderabad, Telangana",
        "560": "Bengaluru, Karnataka",
        "302": "Jaipur, Rajasthan",
        "226": "Lucknow, Uttar Pradesh",
      };

      const prefix = cleanPin.substring(0, 3);
      const locationName = cities[prefix] || "Verified Indian Pincode Region";

      setResult({
        searched: true,
        available: true,
        locationName,
        courier: "Delhivery Surface & BlueDart Express COD",
        eta: "3 to 5 Business Days",
        maxCodAmount: "₹50,000 per order",
      });
    } else {
      setResult({
        searched: true,
        available: false,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300 px-3.5 py-1 rounded-full text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>25,000+ INDIAN PINCODES COVERED</span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-maroon">
          Check COD Availability
        </h1>
        <p className="text-charcoal-muted text-xs md:text-sm max-w-lg mx-auto">
          Enter your 6-digit delivery pincode to instantly check if Cash On Delivery (COD) is available for your wholesale order.
        </p>
      </div>

      {/* Pincode Search Box */}
      <div className="bg-cream p-6 md:p-8 rounded-3xl border-2 border-amber-300 shadow-warm max-w-xl mx-auto space-y-6">
        <form onSubmit={handleCheck} className="space-y-4">
          <label className="text-xs font-bold text-charcoal block">Enter 6-Digit Indian Pincode *</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                maxLength={6}
                placeholder="e.g. 395002, 110001, 400001"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                className="w-full pl-10 pr-4 py-3.5 bg-white border-2 border-gold rounded-xl text-sm font-bold text-maroon tracking-wider focus:outline-none focus:ring-2 focus:ring-maroon"
              />
              <MapPin className="w-5 h-5 text-gold absolute left-3 top-3.5" />
            </div>

            <button
              type="submit"
              className="px-6 py-3.5 bg-maroon hover:bg-gold hover:text-maroon text-cream font-bold text-xs md:text-sm rounded-xl transition-all shadow-md flex items-center space-x-1.5"
            >
              <Search className="w-4 h-4" />
              <span>Verify</span>
            </button>
          </div>
        </form>

        {/* Results Feedback */}
        {result && result.searched && (
          <div className="pt-2">
            {result.available ? (
              <div className="bg-emerald-50 border-2 border-emerald-400 p-5 rounded-2xl space-y-3 animate-fadeIn">
                <div className="flex items-center text-emerald-800 font-bold text-sm">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mr-2 flex-shrink-0" />
                  <span>Great News! Cash On Delivery (COD) Is Available</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-charcoal pt-2 border-t border-emerald-200">
                  <div>
                    <span className="text-gray-500 block text-[10px]">Location Hub</span>
                    <strong className="text-maroon">{result.locationName}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">Estimated Delivery</span>
                    <strong className="text-charcoal">{result.eta}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">Courier Partners</span>
                    <strong className="text-charcoal">{result.courier}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">Max Order COD Limit</span>
                    <strong className="text-emerald-700">{result.maxCodAmount}</strong>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/products"
                    className="block text-center w-full py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition-all shadow"
                  >
                    Start Shopping Catalogs Now →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-300 p-5 rounded-2xl space-y-2 animate-fadeIn text-center">
                <div className="flex items-center justify-center text-red-800 font-bold text-sm">
                  <XCircle className="w-6 h-6 text-red-600 mr-2" />
                  <span>Invalid Pincode or Remote Area</span>
                </div>
                <p className="text-xs text-red-700">
                  Cash On Delivery is unavailable for this specific pincode. However, you can place PREPAID orders via Bank Transfer, UPI, or GPay with Express Shipping!
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-block text-xs font-bold text-maroon hover:underline"
                  >
                    Contact Sales Executive For Special Courier Option →
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* COD Terms Note */}
      <div className="bg-white p-6 rounded-2xl border border-amber-200 space-y-3 max-w-xl mx-auto text-xs text-charcoal">
        <h3 className="font-serif font-bold text-sm text-maroon flex items-center">
          <AlertCircle className="w-4 h-4 text-gold mr-1.5" /> Important COD Terms For Wholesale Resellers
        </h3>
        <ul className="list-disc pl-5 space-y-1 text-charcoal-muted">
          <li>A nominal verification deposit of ₹200 or 10% is collected before dispatch to prevent un-accepted parcel returns.</li>
          <li>Balance cash is collected by the BlueDart / Delhivery courier agent at the time of parcel delivery.</li>
          <li>For orders above ₹50,000, bank transfer / NEFT payment is mandatory.</li>
        </ul>
      </div>
    </div>
  );
}
