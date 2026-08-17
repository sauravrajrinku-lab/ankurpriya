"use client";

import React from "react";
import Link from "next/link";
import { Truck, Globe, ShieldCheck, Clock, Package } from "lucide-react";

export default function ShippingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="bg-cream/80 p-8 rounded-3xl border border-amber-200 text-center max-w-3xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-1.5 bg-maroon text-gold px-3.5 py-1 rounded-full text-xs font-semibold">
          <Truck className="w-4 h-4" />
          <span>FAST WORLDWIDE & DOMESTIC LOGISTICS</span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-maroon">
          Shipping & Delivery Policy
        </h1>
        <p className="text-charcoal-muted text-xs md:text-sm">
          We ship wholesale ethnic wear orders across India and 50+ countries worldwide with leading express courier partners.
        </p>
      </div>

      {/* Domestic India Shipping Matrix Table */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-amber-900/10 shadow-warm space-y-4">
        <div className="flex items-center justify-between border-b border-amber-200 pb-3">
          <h2 className="font-serif text-xl font-bold text-maroon flex items-center">
            <Truck className="w-5 h-5 text-gold mr-2" /> India Domestic Shipping Rates
          </h2>
          <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
            FREE Shipping on Orders &gt; ₹2000
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-charcoal divide-y divide-gray-200">
            <thead className="bg-cream text-amber-900 font-bold">
              <tr>
                <th className="p-3">Order Type</th>
                <th className="p-3">Shipping Charge</th>
                <th className="p-3">Delivery ETA</th>
                <th className="p-3">Courier Partners</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              <tr>
                <td className="p-3 font-semibold text-maroon">Orders Above ₹2000</td>
                <td className="p-3 font-bold text-emerald-700">FREE SHIPPING</td>
                <td className="p-3">3 to 5 Business Days</td>
                <td className="p-3">BlueDart, Delhivery, DTDC, Express Cargo</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Orders Below ₹2000</td>
                <td className="p-3 font-bold text-charcoal">₹150 Flat Shipping</td>
                <td className="p-3">4 to 6 Business Days</td>
                <td className="p-3">Delhivery, India Post SpeedPost</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-maroon">Cash On Delivery (COD)</td>
                <td className="p-3 font-bold text-charcoal">₹100 COD Verification Fee</td>
                <td className="p-3">4 to 7 Business Days</td>
                <td className="p-3">Delhivery COD, Xpressbees</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* International Courier Matrix */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-amber-900/10 shadow-warm space-y-4">
        <div className="border-b border-amber-200 pb-3">
          <h2 className="font-serif text-xl font-bold text-maroon flex items-center">
            <Globe className="w-5 h-5 text-gold mr-2" /> Worldwide Express Courier Rates
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-charcoal divide-y divide-gray-200">
            <thead className="bg-cream text-amber-900 font-bold">
              <tr>
                <th className="p-3">Country / Region</th>
                <th className="p-3">First 1 KG Rate</th>
                <th className="p-3">Add. KG Rate</th>
                <th className="p-3">Delivery ETA</th>
                <th className="p-3">Courier Partner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              <tr>
                <td className="p-3 font-bold">USA & Canada</td>
                <td className="p-3">₹2,200 (~$26)</td>
                <td className="p-3">₹650 (~$8)</td>
                <td className="p-3">4 to 6 Days</td>
                <td className="p-3">DHL Express, FedEx</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">United Kingdom & Europe</td>
                <td className="p-3">₹1,950 (~£19)</td>
                <td className="p-3">₹580 (~£6)</td>
                <td className="p-3">4 to 6 Days</td>
                <td className="p-3">DHL, Aramex</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">UAE & Middle East</td>
                <td className="p-3">₹1,450 (~65 AED)</td>
                <td className="p-3">₹450 (~20 AED)</td>
                <td className="p-3">3 to 5 Days</td>
                <td className="p-3">Aramex, Skynet</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">Australia & New Zealand</td>
                <td className="p-3">₹2,400 (~$43 AUD)</td>
                <td className="p-3">₹700 (~$12 AUD)</td>
                <td className="p-3">5 to 7 Days</td>
                <td className="p-3">DHL Express</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Packaging & COD Rules Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-cream/60 p-6 rounded-2xl border border-amber-200 space-y-2">
          <Package className="w-8 h-8 text-maroon" />
          <h3 className="font-serif font-bold text-base text-maroon">Heavy Waterproof Packaging</h3>
          <p className="text-xs text-charcoal-muted">
            All bulk saree catalog boxes and kurti sets are wrapped in 5-ply corrugated export cartons with waterproof outer poly wrap.
          </p>
        </div>

        <div className="bg-cream/60 p-6 rounded-2xl border border-amber-200 space-y-2">
          <Clock className="w-8 h-8 text-maroon" />
          <h3 className="font-serif font-bold text-base text-maroon">Live WhatsApp Tracking</h3>
          <p className="text-xs text-charcoal-muted">
            Once your wholesale order is handed over to the courier partner, live AWB tracking links are sent to your registered WhatsApp.
          </p>
        </div>

        <div className="bg-cream/60 p-6 rounded-2xl border border-amber-200 space-y-2">
          <ShieldCheck className="w-8 h-8 text-maroon" />
          <h3 className="font-serif font-bold text-base text-maroon">100% Transit Insurance</h3>
          <p className="text-xs text-charcoal-muted">
            Every shipment is insured against transit loss or damage. Complete peace of mind for boutique owners and exporters.
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/check-cod"
          className="inline-flex items-center space-x-2 px-8 py-3.5 bg-maroon text-gold font-bold text-xs rounded-full hover:bg-gold hover:text-maroon transition-all"
        >
          <span>Check Your Pincode COD Eligibility Now →</span>
        </Link>
      </div>
    </div>
  );
}
