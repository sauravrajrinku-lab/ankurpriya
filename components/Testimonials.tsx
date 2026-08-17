"use client";

import React from "react";
import { Star, CheckCircle, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Priya Sharma",
      business: "Priya Ethnic Boutique",
      location: "Jaipur, Rajasthan",
      rating: 5,
      date: "2 days ago",
      text: "I have been buying wholesale sarees and kurti sets from Ankur Priya Textile for over 2 years now. Excellent fabric quality, exact colors as shown in photos, and delivery is super fast. Highly recommended for boutique owners!",
    },
    {
      name: "Ramesh Patel",
      business: "Shreeji Wholesale Store",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      date: "1 week ago",
      text: "Direct manufacturer prices! Their Chinon silk sarees and Muslin suits sell out in my shop within days. The minimum order quantity is very reasonable for small retailers.",
    },
    {
      name: "Farida Al-Mansoor",
      business: "Royal Heritage Fashion LLC",
      location: "Dubai, UAE",
      rating: 5,
      date: "3 weeks ago",
      text: "Outstanding international courier service! My bulk shipment of Salwar Kameez arrived in Dubai in just 4 business days. Packaging and finish were top notch.",
    },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1 bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <span className="text-gold">★★★★★</span>
            <span>4.9 / 5 Rated on Google Wholesale Reviews</span>
          </div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-maroon">
            Trusted by 10,000+ Retailers & Resellers
          </h2>
          <p className="text-charcoal-muted text-sm mt-2">
            Here is what boutique owners, fashion exporters, and online resellers say about ordering from us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-cream/60 rounded-2xl p-6 border border-amber-200/60 shadow-warm relative flex flex-col justify-between"
            >
              <Quote className="w-8 h-8 text-gold/30 absolute top-4 right-4" />
              <div>
                <div className="flex items-center space-x-1 text-gold mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-xs text-gray-500 ml-2">{review.date}</span>
                </div>

                <p className="text-charcoal text-sm leading-relaxed italic mb-6">
                  &quot;{review.text}&quot;
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-amber-200/50">
                <div className="w-10 h-10 rounded-full bg-maroon text-gold font-serif font-bold flex items-center justify-center text-base border border-gold">
                  {review.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-xs text-charcoal flex items-center">
                    {review.name}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 ml-1" />
                  </h3>
                  <p className="text-[11px] text-maroon font-medium">{review.business}</p>
                  <p className="text-[10px] text-gray-500">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
