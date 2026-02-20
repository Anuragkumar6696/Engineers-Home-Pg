"use client"

import { Star, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { scrollToElement } from "@/lib/utils"

export default function Header() {
  const handleCallNow = () => {
    window.location.href = "tel:9911320011"
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">EH</span>
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Engineer&apos;s Home PG
              </h1>

              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-gray-700">4.7</span>
                <span className="text-gray-500">Google Reviews</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToElement("about")}
              className="text-gray-700 hover:text-amber-600 transition-colors"
            >
              About
            </button>

            <button
              onClick={() => scrollToElement("amenities")}
              className="text-gray-700 hover:text-amber-600 transition-colors"
            >
              Amenities
            </button>

            <button
              onClick={() => scrollToElement("pricing")}
              className="text-gray-700 hover:text-amber-600 transition-colors"
            >
              Pricing
            </button>

            <button
              onClick={() => scrollToElement("reviews")}
              className="text-gray-700 hover:text-amber-600 transition-colors"
            >
              Reviews
            </button>

            <button
              onClick={() => scrollToElement("contact-section")}
              className="text-gray-700 hover:text-amber-600 transition-colors"
            >
              Contact
            </button>

            <Button
              onClick={handleCallNow}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </div>

        </div>
      </div>
    </header>
  )
}
