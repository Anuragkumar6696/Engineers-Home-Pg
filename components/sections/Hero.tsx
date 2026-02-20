"use client"

import { Phone, Star, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=2070&auto=format&fit=crop"
          alt="Premium PG Room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 text-orange-300 px-5 py-2 rounded-full mb-6 backdrop-blur-md">
          <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
          Open 24 Hours • Since 2011
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-orange-400 via-yellow-300 to-orange-500 bg-clip-text text-transparent">
          It's Your Second Home
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-gray-200 text-lg md:text-xl mb-8">
          Comfortable rooms, hygienic home-cooked food, and a safe family-like
          environment in Rohini, Delhi.
        </p>

        {/* Rating */}
        <div className="flex justify-center items-center gap-2 mb-8 text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={22} fill="currentColor" />
          ))}
          <span className="text-gray-300 text-sm ml-2">
            4.7 Google Reviews
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            href="#contact"
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Phone size={18} />
            Book a Visit
          </Link>

          <Link
            href="tel:9911320011"
            className="flex items-center justify-center gap-2 bg-white/10 border border-white/40 hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 backdrop-blur-md hover:scale-105"
          >
            Call Now
          </Link>

        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <Link
        href="https://wa.me/919911320011"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50"
      >
        <MessageCircle size={28} className="text-white" />
      </Link>

    </section>
  )
}
