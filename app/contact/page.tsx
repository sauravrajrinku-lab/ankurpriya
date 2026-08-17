"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2, Clock } from "lucide-react";
import { BUSINESS_DETAILS } from "@/lib/data";

interface ContactFormData {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log("Contact Form Submitted:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-gold font-bold text-xs uppercase tracking-widest block">
          FACTORY & SHOWROOM DESK
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-maroon">
          Get In Touch With Us
        </h1>
        <p className="text-charcoal-muted text-xs md:text-sm">
          Have questions about bulk wholesale pricing, export shipments, or custom catalog designs? Our team is ready to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Column: Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-amber-900/10 shadow-warm space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-maroon">Send Wholesale Inquiry</h2>
            <p className="text-xs text-gray-500 mt-1">Fill in the details below and our wholesale sales executive will call you back within 2 hours.</p>
          </div>

          {submitted && (
            <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-2xl text-emerald-800 text-xs font-semibold flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>Thank you! Your wholesale inquiry has been submitted. Our executive will reach out shortly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-charcoal block mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  {...register("name", { required: "Name is required" })}
                  className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-amber-200 text-xs focus:outline-none focus:ring-2 focus:ring-maroon"
                />
                {errors.name && <span className="text-[10px] text-red-600">{errors.name.message}</span>}
              </div>

              <div>
                <label className="text-xs font-bold text-charcoal block mb-1">Mobile / WhatsApp No. *</label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  {...register("mobile", { required: "Mobile number is required" })}
                  className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-amber-200 text-xs focus:outline-none focus:ring-2 focus:ring-maroon"
                />
                {errors.mobile && <span className="text-[10px] text-red-600">{errors.mobile.message}</span>}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-charcoal block mb-1">Email Address *</label>
              <input
                type="email"
                placeholder="e.g. rahul@boutique.com"
                {...register("email", { required: "Email is required" })}
                className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-amber-200 text-xs focus:outline-none focus:ring-2 focus:ring-maroon"
              />
              {errors.email && <span className="text-[10px] text-red-600">{errors.email.message}</span>}
            </div>

            <div>
              <label className="text-xs font-bold text-charcoal block mb-1">Inquiry / Catalog Requirements *</label>
              <textarea
                rows={4}
                placeholder="Specify requirements e.g. Sarees, Kurti sets, Minimum lot sizes, Country for shipping..."
                {...register("message", { required: "Please provide a message" })}
                className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-amber-200 text-xs focus:outline-none focus:ring-2 focus:ring-maroon"
              />
              {errors.message && <span className="text-[10px] text-red-600">{errors.message.message}</span>}
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-maroon hover:bg-gold hover:text-maroon text-cream font-bold text-sm rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Wholesale Request</span>
            </button>
          </form>
        </div>

        {/* Right Column: Address, Direct Contact & Map (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-cream p-6 rounded-3xl border border-amber-200 space-y-5">
            <h3 className="font-serif font-bold text-lg text-maroon">Wholesale Headquarters</h3>

            <div className="space-y-4 text-xs text-charcoal">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-maroon font-serif text-sm mb-0.5">Surat Wholesale Complex</strong>
                  <p className="leading-relaxed text-gray-600">{BUSINESS_DETAILS.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <span className="text-gray-400 block text-[10px]">Call Counter</span>
                  <a href={`tel:${BUSINESS_DETAILS.phone}`} className="font-bold text-maroon hover:underline">
                    {BUSINESS_DETAILS.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <span className="text-gray-400 block text-[10px]">Email Desk</span>
                  <a href={`mailto:${BUSINESS_DETAILS.email}`} className="font-bold text-maroon hover:underline">
                    {BUSINESS_DETAILS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 pt-1">
                <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <span className="text-gray-400 block text-[10px]">Wholesale Hours</span>
                  <span className="font-semibold text-charcoal">Monday – Saturday: 10:00 AM – 8:00 PM IST</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-amber-200">
              <a
                href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hi Ankur Priya Textile! I am reaching out through your Contact page.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-all shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Wholesale Chat</span>
              </a>
            </div>
          </div>

          {/* Google Map Embed Placeholder */}
          <div className="bg-gray-100 rounded-3xl overflow-hidden border border-amber-200 h-60 relative shadow-inner">
            <iframe
              title="Ankur Priya Textile Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41709419163!2d72.7842602!3d21.1702401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1629888888888!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              className="grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
